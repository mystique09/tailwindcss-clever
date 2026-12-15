/* Native C11 CLI host for tailwindcss-clever (Windows / POSIX).
 * CSS parsing, theming, variant/utility compilation, sorting, optimization,
 * and printing run in CleverLang (`tailwindcss.c`).
 * This host provides OS file I/O, local `@import`/`@source` file resolution,
 * recursive directory traversal, multi-threaded parallel file reading +
 * Oxide-style candidate pre-extraction & deduplication, and drop-in
 * Tailwind v4 CLI flag compatibility. */

#ifndef _WIN32
#ifndef _POSIX_C_SOURCE
#define _POSIX_C_SOURCE 200809L
#endif
#endif

#include <ctype.h>
#include <stdbool.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#ifdef _WIN32
#define WIN32_LEAN_AND_MEAN
#include <windows.h>
#define PATH_SEP '\\'
#else
#include <dirent.h>
#include <errno.h>
#include <fcntl.h>
#include <limits.h>
#include <pthread.h>
#include <stdatomic.h>
#include <strings.h>
#include <sys/stat.h>
#include <unistd.h>
#define PATH_SEP '/'
#endif

#include "tailwindcss.h"

#define TW_FLAG_MINIFY       1u
#define TW_FLAG_NO_POLYFILLS 2u
#define TW_FLAG_NO_LICENSE   4u
#define TW_FLAG_OPTIMIZE     8u

typedef struct {
  uint8_t *data;
  size_t len;
  size_t cap;
} ByteVec;

static void bv_init(ByteVec *v) {
  v->data = NULL;
  v->len = 0;
  v->cap = 0;
}

static void bv_free(ByteVec *v) {
  free(v->data);
  v->data = NULL;
  v->len = 0;
  v->cap = 0;
}

static bool bv_reserve(ByteVec *v, size_t extra) {
  if (extra <= v->cap - v->len) return true;
  size_t need = v->len + extra;
  size_t next = v->cap ? v->cap * 2 : 4096;
  while (next < need) next *= 2;
  uint8_t *p = (uint8_t *)realloc(v->data, next);
  if (!p) return false;
  v->data = p;
  v->cap = next;
  return true;
}

static bool bv_append(ByteVec *v, const uint8_t *src, size_t n) {
  if (n == 0) return true;
  if (!bv_reserve(v, n)) return false;
  memcpy(v->data + v->len, src, n);
  v->len += n;
  return true;
}

static bool bv_append_byte(ByteVec *v, uint8_t b) {
  return bv_append(v, &b, 1);
}

static inline void bv_push_fast(ByteVec *v, uint8_t b) {
  if (v->len < v->cap) {
    v->data[v->len++] = b;
  } else {
    bv_append_byte(v, b);
  }
}

static bool bv_append_cstr(ByteVec *v, const char *s) {
  return bv_append(v, (const uint8_t *)s, strlen(s));
}

/* FNV-1a 64-bit hash */
static inline uint64_t fnv1a_64(const uint8_t *data, size_t len) {
  uint64_t h = 14695981039346656037ULL;
  for (size_t i = 0; i < len; i++) {
    h ^= (uint64_t)data[i];
    h *= 1099511628211ULL;
  }
  return h;
}

static uint64_t hash_path_str(const char *s) {
  uint64_t h = 14695981039346656037ULL;
  for (const unsigned char *p = (const unsigned char *)s; *p; p++) {
#ifdef _WIN32
    uint8_t c = (uint8_t)tolower(*p);
#else
    uint8_t c = *p;
#endif
    h ^= (uint64_t)c;
    h *= 1099511628211ULL;
  }
  return h;
}

/* O(1) open-addressed string set for deduplicating scanned files & preventing import cycles */
typedef struct {
  char **items;
  size_t len;
  size_t cap;
  uint32_t *buckets; /* 0 = empty, else index + 1 */
  size_t bucket_cap;
} StrSet;

static void strset_init(StrSet *s) {
  s->items = NULL;
  s->len = 0;
  s->cap = 0;
  s->buckets = NULL;
  s->bucket_cap = 0;
}

static void strset_free(StrSet *s) {
  for (size_t i = 0; i < s->len; i++) free(s->items[i]);
  free(s->items);
  free(s->buckets);
  s->items = NULL;
  s->len = 0;
  s->cap = 0;
  s->buckets = NULL;
  s->bucket_cap = 0;
}

static bool strset_rehash(StrSet *s, size_t new_cap) {
  uint32_t *nb = (uint32_t *)calloc(new_cap, sizeof(uint32_t));
  if (!nb) return false;
  size_t mask = new_cap - 1;
  for (size_t i = 0; i < s->len; i++) {
    size_t slot = (size_t)(hash_path_str(s->items[i]) & (uint64_t)mask);
    while (nb[slot] != 0) slot = (slot + 1) & mask;
    nb[slot] = (uint32_t)(i + 1);
  }
  free(s->buckets);
  s->buckets = nb;
  s->bucket_cap = new_cap;
  return true;
}

static void canonicalize_path(const char *path, char *out, size_t out_sz) {
#ifdef _WIN32
  DWORD n = GetFullPathNameA(path, (DWORD)out_sz, out, NULL);
  if (n == 0 || n >= out_sz) {
    snprintf(out, out_sz, "%s", path);
  }
#else
  char *res = realpath(path, NULL);
  if (res) {
    snprintf(out, out_sz, "%s", res);
    free(res);
  } else {
    snprintf(out, out_sz, "%s", path);
  }
#endif
}

static bool strset_add(StrSet *s, const char *raw_path) {
  char norm[4096];
  canonicalize_path(raw_path, norm, sizeof(norm));
  if (s->bucket_cap == 0) {
    if (!strset_rehash(s, 128)) return false;
  } else if ((s->len + 1) * 2 > s->bucket_cap) {
    if (!strset_rehash(s, s->bucket_cap * 2)) return false;
  }
  size_t mask = s->bucket_cap - 1;
  size_t slot = (size_t)(hash_path_str(norm) & (uint64_t)mask);
  while (s->buckets[slot] != 0) {
    const char *existing = s->items[s->buckets[slot] - 1];
#ifdef _WIN32
    if (_stricmp(existing, norm) == 0) return false;
#else
    if (strcmp(existing, norm) == 0) return false;
#endif
    slot = (slot + 1) & mask;
  }
  if (s->len == s->cap) {
    size_t ncap = s->cap ? s->cap * 2 : 64;
    char **p = (char **)realloc(s->items, ncap * sizeof(char *));
    if (!p) return false;
    s->items = p;
    s->cap = ncap;
  }
  size_t l = strlen(norm);
  char *dup = (char *)malloc(l + 1);
  if (!dup) return false;
  memcpy(dup, norm, l + 1);
  size_t idx = s->len++;
  s->items[idx] = dup;
  s->buckets[slot] = (uint32_t)(idx + 1);
  return true;
}

/* ---- Thread-local open-addressed FNV-1a candidate token set with arena backing ---- */

typedef struct {
  size_t offset;
  uint32_t len;
  uint64_t hash;
} TokEntry;

typedef struct {
  uint32_t *buckets; /* 0 = empty, else (entry_idx + 1) */
  size_t cap;        /* power of 2 */
  TokEntry *entries;
  size_t count;
  size_t entries_cap;
  ByteVec arena;
} TokSet;

static void tokset_init(TokSet *s) {
  s->buckets = NULL;
  s->cap = 0;
  s->entries = NULL;
  s->count = 0;
  s->entries_cap = 0;
  bv_init(&s->arena);
}

static void tokset_free(TokSet *s) {
  free(s->buckets);
  free(s->entries);
  bv_free(&s->arena);
  s->buckets = NULL;
  s->cap = 0;
  s->entries = NULL;
  s->count = 0;
  s->entries_cap = 0;
}

static bool tokset_rehash(TokSet *s, size_t new_cap) {
  uint32_t *nb = (uint32_t *)calloc(new_cap, sizeof(uint32_t));
  if (!nb) return false;
  size_t mask = new_cap - 1;
  for (size_t i = 0; i < s->count; i++) {
    size_t slot = (size_t)(s->entries[i].hash & (uint64_t)mask);
    while (nb[slot] != 0) slot = (slot + 1) & mask;
    nb[slot] = (uint32_t)(i + 1);
  }
  free(s->buckets);
  s->buckets = nb;
  s->cap = new_cap;
  return true;
}

static void tokset_prealloc(TokSet *s, size_t init_buckets) {
  if (init_buckets < 256) init_buckets = 256;
  if (s->cap == 0) {
    tokset_rehash(s, init_buckets);
  }
  if (s->entries_cap == 0) {
    size_t ecap = init_buckets / 2;
    TokEntry *ne = (TokEntry *)malloc(ecap * sizeof(TokEntry));
    if (ne) {
      s->entries = ne;
      s->entries_cap = ecap;
    }
  }
  if (s->arena.cap == 0) {
    bv_reserve(&s->arena, init_buckets * 8);
  }
}

static bool tokset_insert_hashed(TokSet *s, const uint8_t *data, size_t len, uint64_t h) {
  if (len == 0 || len > UINT32_MAX) return false;
  if (s->cap == 0) {
    if (!tokset_rehash(s, 512)) return false;
  } else if ((s->count + 1) * 2 > s->cap) {
    if (!tokset_rehash(s, s->cap * 2)) return false;
  }
  size_t mask = s->cap - 1;
  size_t slot = (size_t)(h & (uint64_t)mask);
  while (s->buckets[slot] != 0) {
    const TokEntry *e = &s->entries[s->buckets[slot] - 1];
    if (e->hash == h && e->len == (uint32_t)len &&
        memcmp(s->arena.data + e->offset, data, len) == 0) {
      return false;
    }
    slot = (slot + 1) & mask;
  }
  if (s->count == s->entries_cap) {
    size_t ncap = s->entries_cap ? s->entries_cap * 2 : 256;
    TokEntry *ne = (TokEntry *)realloc(s->entries, ncap * sizeof(TokEntry));
    if (!ne) return false;
    s->entries = ne;
    s->entries_cap = ncap;
  }
  size_t off = s->arena.len;
  if (!bv_append(&s->arena, data, len)) return false;
  size_t idx = s->count++;
  s->entries[idx].offset = off;
  s->entries[idx].len = (uint32_t)len;
  s->entries[idx].hash = h;
  s->buckets[slot] = (uint32_t)(idx + 1);
  return true;
}

static inline bool tokset_insert(TokSet *s, const uint8_t *data, size_t len) {
  return tokset_insert_hashed(s, data, len, fnv1a_64(data, len));
}

/* ---- 100%-Exact C11 Port of `src/scanner.clvr` Oxide Candidate Extractor ---- */

static const uint8_t TW_OUTER_DELIM[256] = {
  [9] = 1,   /* '\t' */
  [10] = 1,  /* '\n' */
  [12] = 1,  /* '\f' */
  [13] = 1,  /* '\r' */
  [32] = 1,  /* ' '  */
  [34] = 1,  /* '"'  */
  [39] = 1,  /* '\'' */
  [44] = 1,  /* ','  */
  [59] = 1,  /* ';'  */
  [60] = 1,  /* '<'  */
  [62] = 1,  /* '>'  */
  [96] = 1,  /* '`'  */
  [123] = 1, /* '{'  */
  [125] = 1  /* '}'  */
};

/* Outer delimiters + top-level special chars: '=', '\', '[', '(', ')' */
static const uint8_t TW_SCAN_SPECIAL[256] = {
  [9] = 1,   /* '\t' */
  [10] = 1,  /* '\n' */
  [12] = 1,  /* '\f' */
  [13] = 1,  /* '\r' */
  [32] = 1,  /* ' '  */
  [34] = 1,  /* '"'  */
  [39] = 1,  /* '\'' */
  [40] = 1,  /* '('  */
  [41] = 1,  /* ')'  */
  [44] = 1,  /* ','  */
  [59] = 1,  /* ';'  */
  [60] = 1,  /* '<'  */
  [61] = 1,  /* '='  */
  [62] = 1,  /* '>'  */
  [91] = 1,  /* '['  */
  [92] = 1,  /* '\\' */
  [96] = 1,  /* '`'  */
  [123] = 1, /* '{'  */
  [125] = 1  /* '}'  */
};

static inline bool tw_is_ascii_ws(uint8_t c) {
  return c == 32 || c == 9 || c == 10 || c == 13 || c == 12;
}

static inline bool tw_is_ascii_digit(uint8_t c) {
  return c >= 48 && c <= 57;
}

static inline bool tw_is_ascii_lower(uint8_t c) {
  return c >= 97 && c <= 122;
}

static inline bool tw_is_ascii_upper(uint8_t c) {
  return c >= 65 && c <= 90;
}

static inline bool tw_is_ascii_alnum(uint8_t c) {
  return tw_is_ascii_lower(c) || tw_is_ascii_upper(c) || tw_is_ascii_digit(c);
}

static inline bool tw_is_valid_cand_start(uint8_t c) {
  return tw_is_ascii_lower(c) || tw_is_ascii_digit(c) ||
         c == 45 || c == 33 || c == 64 || c == 91 || c == 42;
}

static inline bool tw_is_valid_cand_end(uint8_t c) {
  return tw_is_ascii_alnum(c) ||
         c == 93 || c == 41 || c == 33 || c == 37 || c == 42 || c == 95;
}

static inline void tw_clean_token(
    const uint8_t *b, size_t start, size_t end, size_t *out_lo, size_t *out_hi) {
  size_t lo = start;
  size_t hi = end;
  while (lo < hi && (b[lo] == 40 || b[lo] == 92 || b[lo] == 46 || b[lo] == 58)) {
    lo++;
  }
  while (hi > lo) {
    uint8_t c = b[hi - 1];
    if (c == 46 || c == 58 || c == 92 || c == 63 || c == 61) {
      hi--;
    } else if (c == 41) {
      int64_t depth = 0;
      for (size_t k = lo; k < hi; k++) {
        if (b[k] == 40) depth++;
        else if (b[k] == 41) depth--;
      }
      if (depth < 0) hi--;
      else break;
    } else {
      break;
    }
  }
  *out_lo = lo;
  *out_hi = hi;
}

/* Special bytes checked inside `tw_looks_like_candidate`: '\', '\'', '"', ':', '[', '(', ']', ')' */
static const uint8_t TW_CAND_SPECIAL[256] = {
  [34] = 1,  /* '"'  */
  [39] = 1,  /* '\'' */
  [40] = 1,  /* '('  */
  [41] = 1,  /* ')'  */
  [58] = 1,  /* ':'  */
  [91] = 1,  /* '['  */
  [92] = 1,  /* '\\' */
  [93] = 1   /* ']'  */
};

static bool tw_looks_like_candidate(const uint8_t *b, size_t n, uint8_t *stack) {
  if (n == 0 || n > 4096) return false;
  if (n >= 2 && b[0] == 45 && b[1] == 45) {
    return n >= 3;
  }
  if (!tw_is_valid_cand_start(b[0])) return false;
  if (!tw_is_valid_cand_end(b[n - 1])) return false;

  size_t sp = 0;
  size_t i = 0;
  while (i < n) {
    while (i < n && !TW_CAND_SPECIAL[b[i]]) {
      i++;
    }
    if (i >= n) break;
    uint8_t c = b[i];
    if (c == 92) {
      i = (i + 2 <= n) ? (i + 2) : n;
    } else if (c == 39 || c == 34) {
      uint8_t q = c;
      i++;
      bool closed = false;
      while (i < n) {
        if (b[i] == 92) {
          i = (i + 2 <= n) ? (i + 2) : n;
        } else if (b[i] == q) {
          closed = true;
          i++;
          break;
        } else {
          i++;
        }
      }
      if (!closed) return false;
    } else if (c == 58 && sp == 0 && i + 2 < n && b[i + 1] == 47 && b[i + 2] == 47) {
      return false;
    } else if (c == 91) {
      stack[sp++] = 93;
      i++;
    } else if (c == 40) {
      stack[sp++] = 41;
      i++;
    } else if (c == 93 || c == 41) {
      if (sp == 0) return false;
      if (stack[sp - 1] == c) {
        sp--;
      } else if (c == 93) {
        return false;
      }
      i++;
    } else {
      i++;
    }
  }
  return sp == 0;
}

static void tw_extract_custom_props(const uint8_t *b, size_t n, TokSet *set) {
  size_t i = 1;
  while (i + 2 < n) {
    uint8_t prev = b[i - 1];
    if ((prev == 40 || prev == 58) &&
        b[i] == 45 && b[i + 1] == 45 &&
        (tw_is_ascii_alnum(b[i + 2]) || b[i + 2] == 95)) {
      size_t start = i;
      i += 2;
      while (i < n && (tw_is_ascii_alnum(b[i]) || b[i] == 45 || b[i] == 95)) {
        i++;
      }
      tokset_insert(set, b + start, i - start);
    } else {
      i++;
    }
  }
}

static void tw_scan_candidates_from_bytes(
    const uint8_t *b, size_t n, TokSet *set, ByteVec *bstack, uint8_t *cand_stack) {
  size_t i = 0;
  while (i < n) {
    while (i < n && TW_OUTER_DELIM[b[i]]) {
      i++;
    }
    if (i >= n) break;

    size_t start = i;
    bstack->len = 0;
    bool had_eq_outside = false;

    while (i < n) {
      if (bstack->len == 0) {
        /* Fast skip over ordinary candidate bytes */
        while (i < n && !TW_SCAN_SPECIAL[b[i]]) {
          i++;
        }
        if (i >= n) break;
        uint8_t c = b[i];
        if (TW_OUTER_DELIM[c]) {
          break;
        }
        if (c == 61) { /* '=' */
          had_eq_outside = true;
          i++;
          break;
        }
        if (c == 92 && i + 1 < n &&
            (b[i + 1] == 34 || b[i + 1] == 39 || b[i + 1] == 110 || b[i + 1] == 116)) {
          break;
        }
        if (c == 91) { /* '[' */
          bool is_array_lit = (i == start) &&
            (i + 1 >= n || b[i + 1] == 34 || b[i + 1] == 39 ||
             tw_is_ascii_ws(b[i + 1]) || b[i + 1] == 93);
          if (is_array_lit) {
            i++;
            break;
          }
          bv_push_fast(bstack, 93);
          i++;
        } else if (c == 40) { /* '(' */
          if (i > start && (b[i - 1] == 45 || b[i - 1] == 47 || b[i - 1] == 64)) {
            bv_push_fast(bstack, 41);
            i++;
          } else {
            break;
          }
        } else if (c == 41) { /* ')' */
          break;
        } else {
          i++;
        }
      } else {
        uint8_t c = b[i];
        if (c == 92) {
          i = (i + 2 <= n) ? (i + 2) : n;
        } else if (c == 39 || c == 34) {
          uint8_t q = c;
          i++;
          while (i < n) {
            if (b[i] == 92) {
              i = (i + 2 <= n) ? (i + 2) : n;
            } else if (b[i] == q) {
              i++;
              break;
            } else if (b[i] == 10 || b[i] == 13) {
              break;
            } else {
              i++;
            }
          }
        } else if (c == 91) {
          bv_push_fast(bstack, 93);
          i++;
        } else if (c == 40) {
          bv_push_fast(bstack, 41);
          i++;
        } else if (c == 93 || c == 41) {
          if (bstack->data[bstack->len - 1] == c) {
            bstack->len--;
          }
          i++;
        } else if (tw_is_ascii_ws(c)) {
          break;
        } else {
          i++;
        }
      }
    }

    size_t end_pos = (had_eq_outside && i > start) ? (i - 1) : i;
    if (end_pos > start) {
      size_t lo, hi;
      tw_clean_token(b, start, end_pos, &lo, &hi);
      size_t tok_len = hi - lo;
      if (tw_looks_like_candidate(b + lo, tok_len, cand_stack)) {
        const uint8_t *tok_ptr = b + lo;
        if (tokset_insert(set, tok_ptr, tok_len) && memchr(tok_ptr, 40, tok_len) != NULL) {
          tw_extract_custom_props(tok_ptr, tok_len, set);
        }
      }
    }

    if (i == start && i < n) {
      if (b[i] == 92 && i + 1 < n) {
        i += 2;
      } else {
        i++;
      }
    }
  }
}

/* ---- Path & File I/O Helpers ---- */

static bool is_abs_path(const char *p) {
  if (!p || !p[0]) return false;
  if (p[0] == '/' || p[0] == '\\') return true;
#ifdef _WIN32
  if (isalpha((unsigned char)p[0]) && p[1] == ':') return true;
#endif
  return false;
}

static void join_path(const char *base, const char *rel, char *out, size_t out_sz) {
  if (!base || !base[0] || is_abs_path(rel)) {
    snprintf(out, out_sz, "%s", rel ? rel : "");
    return;
  }
  size_t blen = strlen(base);
  while (blen > 0 && (base[blen - 1] == '/' || base[blen - 1] == '\\')) blen--;
  snprintf(out, out_sz, "%.*s%c%s", (int)blen, base, PATH_SEP, rel);
}

static void dirname_of(const char *path, char *out, size_t out_sz) {
  const char *s1 = strrchr(path, '/');
  const char *s2 = strrchr(path, '\\');
  const char *sep = s1 > s2 ? s1 : s2;
  if (!sep) {
    snprintf(out, out_sz, ".");
    return;
  }
  size_t len = (size_t)(sep - path);
  if (len == 0) {
    snprintf(out, out_sz, "%c", *sep);
    return;
  }
  if (len >= out_sz) len = out_sz - 1;
  memcpy(out, path, len);
  out[len] = '\0';
}

static bool read_file_into(const char *path, ByteVec *out) {
  FILE *f = fopen(path, "rb");
  if (!f) return false;
  uint8_t tmp[16384];
  size_t n;
  while ((n = fread(tmp, 1, sizeof(tmp), f)) > 0) {
    if (!bv_append(out, tmp, n)) {
      fclose(f);
      return false;
    }
  }
  fclose(f);
  return true;
}

/* Lock-free OS file read into a reusable thread-local ByteVec */
static bool read_file_reuse(const char *path, ByteVec *buf) {
  buf->len = 0;
#ifdef _WIN32
  HANDLE h = CreateFileA(
    path,
    GENERIC_READ,
    FILE_SHARE_READ | FILE_SHARE_WRITE | FILE_SHARE_DELETE,
    NULL,
    OPEN_EXISTING,
    FILE_ATTRIBUTE_NORMAL | FILE_FLAG_SEQUENTIAL_SCAN,
    NULL);
  if (h == INVALID_HANDLE_VALUE) return false;
  LARGE_INTEGER fsz;
  if (!GetFileSizeEx(h, &fsz) || fsz.QuadPart < 0) {
    CloseHandle(h);
    return false;
  }
  size_t total = (size_t)fsz.QuadPart;
  if (total == 0) {
    CloseHandle(h);
    return true;
  }
  if (!bv_reserve(buf, total)) {
    CloseHandle(h);
    return false;
  }
  size_t done = 0;
  while (done < total) {
    size_t rem = total - done;
    DWORD chunk = (rem > (size_t)0x40000000u) ? (DWORD)0x40000000u : (DWORD)rem;
    DWORD got = 0;
    if (!ReadFile(h, buf->data + done, chunk, &got, NULL)) {
      CloseHandle(h);
      return false;
    }
    if (got == 0) break;
    done += (size_t)got;
  }
  buf->len = done;
  CloseHandle(h);
  return true;
#else
  int fd = open(path, O_RDONLY);
  if (fd < 0) return false;
  struct stat st;
  if (fstat(fd, &st) != 0) {
    close(fd);
    return false;
  }
  if (st.st_size > 0) {
    size_t total = (size_t)st.st_size;
    if (!bv_reserve(buf, total)) {
      close(fd);
      return false;
    }
    size_t done = 0;
    while (done < total) {
      ssize_t got = read(fd, buf->data + done, total - done);
      if (got < 0) {
        if (errno == EINTR) continue;
        close(fd);
        return false;
      }
      if (got == 0) break;
      done += (size_t)got;
    }
    buf->len = done;
  }
  close(fd);
  return true;
#endif
}

static bool write_file_bytes(const char *path, const uint8_t *data, size_t len) {
  FILE *f = fopen(path, "wb");
  if (!f) return false;
  if (len > 0 && fwrite(data, 1, len, f) != len) {
    fclose(f);
    return false;
  }
  fclose(f);
  return true;
}

static bool ends_with_ci(const char *s, const char *suffix) {
  size_t sl = strlen(s);
  size_t xl = strlen(suffix);
  if (xl > sl) return false;
#ifdef _WIN32
  return _stricmp(s + (sl - xl), suffix) == 0;
#else
  return strcasecmp(s + (sl - xl), suffix) == 0;
#endif
}

static bool has_scannable_ext(const char *name) {
  const char *dot = strrchr(name, '.');
  if (!dot) return false;
  static const char *exts[] = {
    ".html", ".htm", ".jsx", ".tsx", ".js", ".ts", ".mjs", ".cjs",
    ".vue", ".svelte", ".astro", ".md", ".mdx", ".php", ".rs", ".go",
    ".templ", ".py", ".rb", ".erb", ".twig", ".hbs", ".ejs", ".pug",
    ".clvr", ".xml", ".svg", ".txt", ".json", NULL
  };
  for (int i = 0; exts[i]; i++) {
#ifdef _WIN32
    if (_stricmp(dot, exts[i]) == 0) return true;
#else
    if (strcasecmp(dot, exts[i]) == 0) return true;
#endif
  }
  return false;
}

static bool is_ignored_dir(const char *name) {
  return strcmp(name, ".") == 0 || strcmp(name, "..") == 0 ||
         strcmp(name, ".git") == 0 || strcmp(name, "node_modules") == 0 ||
         strcmp(name, "target") == 0 || strcmp(name, "dist") == 0 ||
         strcmp(name, "build") == 0 || strcmp(name, ".next") == 0 ||
         strcmp(name, ".nuxt") == 0 || strcmp(name, ".lake") == 0 ||
         strcmp(name, ".cargo") == 0 || strcmp(name, "vendor") == 0;
}

/* ---- Step 1: Discovery (collect unique scannable file paths into worklist) ---- */

static void collect_path_filtered(
    const char *path, const char *ext_filter, StrSet *files_to_scan, int depth) {
  if (depth > 32) return;
#ifdef _WIN32
  DWORD attr = GetFileAttributesA(path);
  if (attr == INVALID_FILE_ATTRIBUTES) return;
  if (!(attr & FILE_ATTRIBUTE_DIRECTORY)) {
    strset_add(files_to_scan, path);
    return;
  }
  char pattern[4096];
  snprintf(pattern, sizeof(pattern), "%s\\*", path);
  WIN32_FIND_DATAA fd;
  HANDLE h = FindFirstFileA(pattern, &fd);
  if (h == INVALID_HANDLE_VALUE) return;
  do {
    if (fd.dwFileAttributes & FILE_ATTRIBUTE_DIRECTORY) {
      if (!is_ignored_dir(fd.cFileName)) {
        char child[4096];
        snprintf(child, sizeof(child), "%s\\%s", path, fd.cFileName);
        collect_path_filtered(child, ext_filter, files_to_scan, depth + 1);
      }
    } else {
      bool match = ext_filter ? ends_with_ci(fd.cFileName, ext_filter) : has_scannable_ext(fd.cFileName);
      if (match) {
        char child[4096];
        snprintf(child, sizeof(child), "%s\\%s", path, fd.cFileName);
        strset_add(files_to_scan, child);
      }
    }
  } while (FindNextFileA(h, &fd));
  FindClose(h);
#else
  struct stat st;
  if (stat(path, &st) != 0) return;
  if (!S_ISDIR(st.st_mode)) {
    strset_add(files_to_scan, path);
    return;
  }
  DIR *d = opendir(path);
  if (!d) return;
  struct dirent *ent;
  while ((ent = readdir(d)) != NULL) {
    char child[4096];
    snprintf(child, sizeof(child), "%s/%s", path, ent->d_name);
    struct stat cst;
    if (stat(child, &cst) != 0) continue;
    if (S_ISDIR(cst.st_mode)) {
      if (!is_ignored_dir(ent->d_name)) {
        collect_path_filtered(child, ext_filter, files_to_scan, depth + 1);
      }
    } else {
      bool match = ext_filter ? ends_with_ci(ent->d_name, ext_filter) : has_scannable_ext(ent->d_name);
      if (match) {
        strset_add(files_to_scan, child);
      }
    }
  }
  closedir(d);
#endif
}

/* Collect files matching a `@source "<pattern>"` specifier relative to `base_dir` */
static void collect_source_spec(const char *base_dir, const char *spec, StrSet *files_to_scan) {
  if (!spec || !spec[0]) return;
  const char *wild = strpbrk(spec, "*?[");
  if (!wild) {
    char resolved[4096];
    join_path(base_dir, spec, resolved, sizeof(resolved));
    collect_path_filtered(resolved, NULL, files_to_scan, 0);
    return;
  }
  /* Find directory prefix before first wildcard */
  const char *slash = wild;
  while (slash > spec && *slash != '/' && *slash != '\\') slash--;
  char dir_part[4096];
  if (slash > spec) {
    size_t dlen = (size_t)(slash - spec);
    if (dlen >= sizeof(dir_part)) dlen = sizeof(dir_part) - 1;
    memcpy(dir_part, spec, dlen);
    dir_part[dlen] = '\0';
  } else {
    snprintf(dir_part, sizeof(dir_part), ".");
  }
  // Optional simple extension filter like `*.rs` or `**/*.rs`
  const char *ext_filter = NULL;
  const char *last_dot = strrchr(wild, '.');
  if (last_dot && !strpbrk(last_dot, "*?[{/\\")) {
    ext_filter = last_dot;
  }
  char resolved[4096];
  join_path(base_dir, dir_part, resolved, sizeof(resolved));
  collect_path_filtered(resolved, ext_filter, files_to_scan, 0);
}

/* ---- Step 2: Parallel File Reading + Oxide Candidate Extraction & Dedup ---- */

static size_t get_cpu_count(void) {
#ifdef _WIN32
  SYSTEM_INFO si;
  GetSystemInfo(&si);
  return si.dwNumberOfProcessors > 0 ? (size_t)si.dwNumberOfProcessors : 1;
#else
  long n = sysconf(_SC_NPROCESSORS_ONLN);
  return n > 0 ? (size_t)n : 1;
#endif
}

typedef struct {
  char **files;
  size_t file_count;
#ifdef _WIN32
  volatile LONG64 next_idx;
#else
  _Atomic size_t next_idx;
#endif
} ScanShared;

typedef struct {
  ScanShared *shared;
  TokSet set;
  size_t init_buckets;
  uint8_t pad[64]; /* prevent false sharing across worker cache lines */
} ScanWorkerArg;

static void run_scan_worker(ScanWorkerArg *arg) {
  ScanShared *shared = arg->shared;
  ByteVec file_buf;
  bv_init(&file_buf);
  bv_reserve(&file_buf, 65536);

  ByteVec bstack;
  bv_init(&bstack);
  bv_reserve(&bstack, 256);

  uint8_t cand_stack[4096];

  tokset_prealloc(&arg->set, arg->init_buckets);

  for (;;) {
#ifdef _WIN32
    LONG64 idx = InterlockedIncrement64(&shared->next_idx) - 1;
    if (idx < 0 || (size_t)idx >= shared->file_count) break;
    const char *path = shared->files[(size_t)idx];
#else
    size_t idx = atomic_fetch_add_explicit(&shared->next_idx, 1, memory_order_relaxed);
    if (idx >= shared->file_count) break;
    const char *path = shared->files[idx];
#endif
    if (read_file_reuse(path, &file_buf) && file_buf.len > 0) {
      tw_scan_candidates_from_bytes(file_buf.data, file_buf.len, &arg->set, &bstack, cand_stack);
    }
  }

  bv_free(&bstack);
  bv_free(&file_buf);
}

#ifdef _WIN32
static DWORD WINAPI scan_worker_win32(LPVOID param) {
  run_scan_worker((ScanWorkerArg *)param);
  return 0;
}
#else
static void *scan_worker_posix(void *param) {
  run_scan_worker((ScanWorkerArg *)param);
  return NULL;
}
#endif

static void emit_tokset_to_content(const TokSet *set, ByteVec *content) {
  if (set->count == 0) return;
  bv_reserve(content, set->arena.len + set->count * 2);
  for (size_t k = 0; k < set->count; k++) {
    const TokEntry *e = &set->entries[k];
    const uint8_t *p = set->arena.data + e->offset;
    size_t l = (size_t)e->len;
    /* Preserve tokens like `["foo"]` (which originally followed `:` / `.` / `\`)
     * so CleverLang's re-scan doesn't misclassify them as top-level array literals. */
    if (l > 0 && p[0] == 91 &&
        (l == 1 || p[1] == 34 || p[1] == 39 || tw_is_ascii_ws(p[1]) || p[1] == 93)) {
      bv_append_byte(content, 58); /* ':' stripped by cleanExtractedToken */
    }
    bv_append(content, p, l);
    bv_append_byte(content, '\n');
  }
}

static void parallel_scan_files(const StrSet *files_to_scan, int req_threads, ByteVec *content) {
  if (files_to_scan->len == 0) return;

  size_t num_workers = 1;
  if (req_threads > 0) {
    num_workers = (size_t)req_threads;
    if (num_workers > 16) num_workers = 16;
    if (num_workers > files_to_scan->len) num_workers = files_to_scan->len;
  } else if (files_to_scan->len > 4) {
    size_t cores = get_cpu_count();
    if (cores < 1) cores = 1;
    if (cores > 16) cores = 16;
    if (cores > files_to_scan->len) cores = files_to_scan->len;
    num_workers = cores;
  }

  ScanShared shared;
  shared.files = files_to_scan->items;
  shared.file_count = files_to_scan->len;
#ifdef _WIN32
  shared.next_idx = 0;
#else
  atomic_init(&shared.next_idx, 0);
#endif

  ScanWorkerArg workers[16];
  size_t init_buckets = files_to_scan->len <= 4 ? 256 : (num_workers == 1 ? 8192 : 2048);
  for (size_t w = 0; w < num_workers; w++) {
    workers[w].shared = &shared;
    tokset_init(&workers[w].set);
    workers[w].init_buckets = init_buckets;
  }

  if (num_workers == 1) {
    run_scan_worker(&workers[0]);
  } else {
#ifdef _WIN32
    HANDLE handles[16];
    size_t spawned = 0;
    for (size_t w = 1; w < num_workers; w++) {
      HANDLE th = CreateThread(NULL, 0, scan_worker_win32, &workers[w], 0, NULL);
      if (th) {
        handles[spawned++] = th;
      }
    }
    run_scan_worker(&workers[0]);
    if (spawned > 0) {
      WaitForMultipleObjects((DWORD)spawned, handles, TRUE, INFINITE);
      for (size_t k = 0; k < spawned; k++) {
        CloseHandle(handles[k]);
      }
    }
#else
    pthread_t tids[16];
    size_t spawned = 0;
    for (size_t w = 1; w < num_workers; w++) {
      if (pthread_create(&tids[spawned], NULL, scan_worker_posix, &workers[w]) == 0) {
        spawned++;
      }
    }
    run_scan_worker(&workers[0]);
    for (size_t k = 0; k < spawned; k++) {
      pthread_join(tids[k], NULL);
    }
#endif
    /* Merge workers[1..num_workers-1] into workers[0] using precomputed hashes */
    for (size_t w = 1; w < num_workers; w++) {
      TokSet *ws = &workers[w].set;
      for (size_t k = 0; k < ws->count; k++) {
        const TokEntry *e = &ws->entries[k];
        tokset_insert_hashed(
          &workers[0].set, ws->arena.data + e->offset, (size_t)e->len, e->hash);
      }
      tokset_free(ws);
    }
  }

  emit_tokset_to_content(&workers[0].set, content);
  tokset_free(&workers[0].set);
}

/* ---- CSS `@import` / `@reference` / `@source` Loader ---- */

static bool is_virtual_tailwind_import(const char *spec) {
  return strcmp(spec, "tailwindcss") == 0 ||
         strncmp(spec, "tailwindcss/", 12) == 0 ||
         strncmp(spec, "http://", 7) == 0 ||
         strncmp(spec, "https://", 8) == 0;
}

static void trim_slice(const uint8_t *buf, size_t start, size_t end, size_t *out_s, size_t *out_e) {
  while (start < end && isspace(buf[start])) start++;
  while (end > start && isspace(buf[end - 1])) end--;
  *out_s = start;
  *out_e = end;
}

/* Recursively read a CSS file, inlining local relative `@import`/`@reference` files
 * (preserving `layer(...)`, `supports(...)`, and media query wrappers) and collecting
 * local `@source` paths into `files_to_scan`. */
static bool load_css_with_imports(
    const char *file_path,
    ByteVec *out_css,
    StrSet *seen_imports,
    StrSet *files_to_scan,
    bool *has_source_none,
    int depth) {
  if (depth > 16) return true;
  if (!strset_add(seen_imports, file_path)) return true; /* already imported */

  ByteVec raw;
  bv_init(&raw);
  if (!read_file_into(file_path, &raw)) {
    bv_free(&raw);
    return false;
  }

  char base_dir[4096];
  dirname_of(file_path, base_dir, sizeof(base_dir));

  const uint8_t *buf = raw.data;
  size_t n = raw.len;
  size_t i = 0;

  while (i < n) {
    /* Pass through CSS comments verbatim */
    if (i + 1 < n && buf[i] == '/' && buf[i + 1] == '*') {
      size_t start = i;
      i += 2;
      while (i + 1 < n && !(buf[i] == '*' && buf[i + 1] == '/')) i++;
      if (i + 1 < n) i += 2;
      bv_append(out_css, buf + start, i - start);
      continue;
    }
    /* Pass through string literals verbatim */
    if (buf[i] == '"' || buf[i] == '\'') {
      uint8_t q = buf[i];
      size_t start = i++;
      while (i < n) {
        if (buf[i] == '\\' && i + 1 < n) { i += 2; continue; }
        if (buf[i] == q) { i++; break; }
        i++;
      }
      bv_append(out_css, buf + start, i - start);
      continue;
    }
    /* Check `@import`, `@reference`, or `@source` */
    if (buf[i] == '@') {
      bool is_import = (i + 7 < n && memcmp(buf + i, "@import", 7) == 0 && isspace(buf[i + 7]));
      bool is_source = (i + 7 < n && memcmp(buf + i, "@source", 7) == 0 && isspace(buf[i + 7]));
      bool is_reference = (i + 10 < n && memcmp(buf + i, "@reference", 10) == 0 && isspace(buf[i + 10]));
      if (is_import || is_source || is_reference) {
        size_t kw_len = is_reference ? 10 : 7;
        /* Scan to terminating `;` (respecting quotes/parens) */
        size_t stmt_start = i;
        size_t j = i + kw_len;
        int paren = 0;
        while (j < n) {
          if (buf[j] == '"' || buf[j] == '\'') {
            uint8_t q = buf[j++];
            while (j < n) {
              if (buf[j] == '\\' && j + 1 < n) { j += 2; continue; }
              if (buf[j] == q) { j++; break; }
              j++;
            }
            continue;
          }
          if (buf[j] == '(') paren++;
          else if (buf[j] == ')' && paren > 0) paren--;
          else if (buf[j] == ';' && paren == 0) { j++; break; }
          else if (buf[j] == '{' && paren == 0) break;
          j++;
        }
        /* Check first non-ws char after directive name */
        size_t p = i + kw_len;
        while (p < j && isspace(buf[p])) p++;

        if ((is_import || is_reference) && p < j && (buf[p] == '"' || buf[p] == '\'')) {
          uint8_t q = buf[p++];
          size_t sp_start = p;
          while (p < j && buf[p] != q) p++;
          size_t sp_len = p - sp_start;
          char spec[2048];
          if (sp_len >= sizeof(spec)) sp_len = sizeof(spec) - 1;
          memcpy(spec, buf + sp_start, sp_len);
          spec[sp_len] = '\0';
          if (p < j && buf[p] == q) p++; /* advance past closing quote */

          /* Keep virtual tailwind imports/references for CleverLang's virtual resolver */
          if (is_virtual_tailwind_import(spec)) {
            if (is_import) {
              for (size_t k = p; k + 12 <= j; k++) {
                if (memcmp(buf + k, "source(none)", 12) == 0) {
                  *has_source_none = true;
                }
              }
            }
            bv_append(out_css, buf + stmt_start, j - stmt_start);
            i = j;
            continue;
          }

          /* Try to resolve local CSS file relative to base_dir */
          char resolved[4096];
          join_path(base_dir, spec, resolved, sizeof(resolved));
          FILE *probe = fopen(resolved, "rb");
          if (probe) {
            fclose(probe);

            /* Parse optional trailing `layer(...)`, `supports(...)`, and media query modifiers */
            size_t tail_end = (j > p && buf[j - 1] == ';') ? (j - 1) : j;
            size_t t = p;
            bool has_layer = false, has_supports = false, has_media = false, invalid_order = false;
            char layer_name[256] = {0};
            char supports_cond[1024] = {0};
            char media_params[1024] = {0};

            if (!is_reference) {
              while (t < tail_end) {
                while (t < tail_end && isspace(buf[t])) t++;
                if (t >= tail_end) break;
                if (t + 5 <= tail_end && memcmp(buf + t, "layer", 5) == 0 &&
                    (t + 5 == tail_end || isspace(buf[t + 5]) || buf[t + 5] == '(')) {
                  if (has_supports || has_layer) { invalid_order = true; break; }
                  has_layer = true;
                  t += 5;
                  if (t < tail_end && buf[t] == '(') {
                    size_t ls = ++t;
                    int pd = 1;
                    while (t < tail_end && pd > 0) {
                      if (buf[t] == '(') pd++;
                      else if (buf[t] == ')') pd--;
                      if (pd > 0) t++;
                    }
                    size_t ts, te;
                    trim_slice(buf, ls, t, &ts, &te);
                    size_t l = te - ts;
                    if (l >= sizeof(layer_name)) l = sizeof(layer_name) - 1;
                    memcpy(layer_name, buf + ts, l);
                    layer_name[l] = '\0';
                    if (t < tail_end && buf[t] == ')') t++;
                  }
                } else if (t + 9 <= tail_end && memcmp(buf + t, "supports(", 9) == 0) {
                  if (has_supports) { invalid_order = true; break; }
                  has_supports = true;
                  t += 9;
                  size_t ss = t;
                  int pd = 1;
                  while (t < tail_end && pd > 0) {
                    if (buf[t] == '(') pd++;
                    else if (buf[t] == ')') pd--;
                    if (pd > 0) t++;
                  }
                  size_t ts, te;
                  trim_slice(buf, ss, t, &ts, &te);
                  size_t l = te - ts;
                  if (l >= sizeof(supports_cond)) l = sizeof(supports_cond) - 1;
                  memcpy(supports_cond, buf + ts, l);
                  supports_cond[l] = '\0';
                  if (t < tail_end && buf[t] == ')') t++;
                } else {
                  size_t ts, te;
                  trim_slice(buf, t, tail_end, &ts, &te);
                  if (te > ts) {
                    has_media = true;
                    size_t l = te - ts;
                    if (l >= sizeof(media_params)) l = sizeof(media_params) - 1;
                    memcpy(media_params, buf + ts, l);
                    media_params[l] = '\0';
                  }
                  break;
                }
              }
            }

            if (invalid_order) {
              /* Pass through so CleverLang emits the canonical syntax error */
              bv_append(out_css, buf + stmt_start, j - stmt_start);
              i = j;
              continue;
            }

            bv_append_byte(out_css, '\n');
            if (has_supports && supports_cond[0]) {
              bv_append_cstr(out_css, "@supports ");
              if (supports_cond[0] != '(') bv_append_byte(out_css, '(');
              bv_append_cstr(out_css, supports_cond);
              if (supports_cond[0] != '(') bv_append_byte(out_css, ')');
              bv_append_cstr(out_css, " {\n");
            }
            if (is_reference) {
              bv_append_cstr(out_css, "@media reference {\n");
            } else if (has_media && media_params[0]) {
              bv_append_cstr(out_css, "@media ");
              bv_append_cstr(out_css, media_params);
              bv_append_cstr(out_css, " {\n");
            }
            if (has_layer) {
              bv_append_cstr(out_css, "@layer");
              if (layer_name[0]) {
                bv_append_byte(out_css, ' ');
                bv_append_cstr(out_css, layer_name);
              }
              bv_append_cstr(out_css, " {\n");
            }

            load_css_with_imports(resolved, out_css, seen_imports, files_to_scan, has_source_none, depth + 1);

            if (has_layer) bv_append_cstr(out_css, "\n}\n");
            if (is_reference || (has_media && media_params[0])) bv_append_cstr(out_css, "\n}\n");
            if (has_supports && supports_cond[0]) bv_append_cstr(out_css, "\n}\n");
            bv_append_byte(out_css, '\n');
            i = j;
            continue;
          }
        } else if (is_source && p < j && (buf[p] == '"' || buf[p] == '\'')) {
          /* Local `@source "path-or-glob";` (NOT `@source inline(...)` / `@source not(...)`) */
          uint8_t q = buf[p++];
          size_t sp_start = p;
          while (p < j && buf[p] != q) p++;
          size_t sp_len = p - sp_start;
          char spec[2048];
          if (sp_len >= sizeof(spec)) sp_len = sizeof(spec) - 1;
          memcpy(spec, buf + sp_start, sp_len);
          spec[sp_len] = '\0';
          collect_source_spec(base_dir, spec, files_to_scan);
          i = j;
          continue;
        }

        bv_append(out_css, buf + stmt_start, j - stmt_start);
        i = j;
        continue;
      }
    }

    bv_append_byte(out_css, buf[i]);
    i++;
  }

  bv_free(&raw);
  return true;
}

static void print_usage(FILE *stream) {
  fprintf(stream,
    "tailwindcss v4.1.18 (tailwindcss-clever — rewritten in CleverLang)\n\n"
    "Usage:\n"
    "  tailwindcss-clever [options]\n\n"
    "Options:\n"
    "  -i, --input <file>       Input CSS file (default: `@import \"tailwindcss\";`)\n"
    "  -o, --output <file>      Output CSS file (default: stdout)\n"
    "      --cwd <dir>          Working directory for resolving paths & scanning\n"
    "  -c, --content <path>     Content file or directory to scan (repeatable)\n"
    "      --content-str <str>  Inline content string to scan for utility classes\n"
    "      --optimize           Optimize and lower CSS output for browsers\n"
    "      --no-optimize        Disable CSS optimization / browser lowering\n"
    "  -m, --minify             Emit optimized and minified CSS\n"
    "      --no-polyfills       Disable @property and color-mix() fallbacks\n"
    "      --no-license         Omit leading Tailwind license comment\n"
    "      --threads <N>        Scanner worker threads (default: 0 = auto)\n"
    "      --scan-only          Only print extracted candidates from content\n"
    "      --test               Run built-in CleverLang compiler self-tests\n"
    "  -v, --version            Print compiler version\n"
    "  -h, --help               Show this help\n"
  );
}

int main(int argc, char **argv) {
  const char *input_path = NULL;
  const char *output_path = NULL;
  const char *cwd_path = NULL;
  const char *content_paths[256];
  int content_path_count = 0;
  uint32_t flags = 0;
  bool opt_minify = false;
  bool opt_optimize = false;
  bool opt_no_optimize = false;
  int req_threads = 0;
  bool scan_only = false;
  bool run_tests = false;

  ByteVec content;
  bv_init(&content);
  StrSet files_to_scan;
  strset_init(&files_to_scan);
  StrSet seen_imports;
  strset_init(&seen_imports);

  for (int i = 1; i < argc; i++) {
    const char *a = argv[i];
    if ((strcmp(a, "-i") == 0 || strcmp(a, "--input") == 0) && i + 1 < argc) {
      input_path = argv[++i];
    } else if ((strcmp(a, "-o") == 0 || strcmp(a, "--output") == 0) && i + 1 < argc) {
      output_path = argv[++i];
    } else if (strcmp(a, "--cwd") == 0 && i + 1 < argc) {
      cwd_path = argv[++i];
    } else if ((strcmp(a, "-c") == 0 || strcmp(a, "--content") == 0) && i + 1 < argc) {
      if (content_path_count < 256) content_paths[content_path_count++] = argv[++i];
    } else if (strcmp(a, "--content-str") == 0 && i + 1 < argc) {
      const char *s = argv[++i];
      bv_append(&content, (const uint8_t *)s, strlen(s));
      bv_append_byte(&content, '\n');
    } else if (strcmp(a, "--optimize") == 0) {
      opt_optimize = true;
    } else if (strcmp(a, "--no-optimize") == 0) {
      opt_no_optimize = true;
    } else if (strcmp(a, "-m") == 0 || strcmp(a, "--minify") == 0) {
      opt_minify = true;
    } else if (strcmp(a, "--no-polyfills") == 0) {
      flags |= TW_FLAG_NO_POLYFILLS;
    } else if (strcmp(a, "--no-license") == 0) {
      flags |= TW_FLAG_NO_LICENSE;
    } else if (strcmp(a, "--threads") == 0 && i + 1 < argc) {
      int v = atoi(argv[++i]);
      req_threads = v > 0 ? v : 0;
    } else if (strcmp(a, "--scan-only") == 0) {
      scan_only = true;
    } else if (strcmp(a, "--test") == 0) {
      run_tests = true;
    } else if (strcmp(a, "-v") == 0 || strcmp(a, "--version") == 0) {
      clv_block *ver = twVersion();
      fwrite(clv_bytes_data(ver), 1, (size_t)clv_bytes_len(ver), stdout);
      fputc('\n', stdout);
      clv_drop(ver);
      strset_free(&files_to_scan);
      strset_free(&seen_imports);
      bv_free(&content);
      return 0;
    } else if (strcmp(a, "-h") == 0 || strcmp(a, "--help") == 0) {
      print_usage(stdout);
      strset_free(&files_to_scan);
      strset_free(&seen_imports);
      bv_free(&content);
      return 0;
    } else {
      fprintf(stderr, "Unknown option: %s\n", a);
      print_usage(stderr);
      strset_free(&files_to_scan);
      strset_free(&seen_imports);
      bv_free(&content);
      return 2;
    }
  }

  if (opt_minify) {
    flags |= TW_FLAG_MINIFY;
  }
  if ((opt_optimize || opt_minify) && !opt_no_optimize) {
    flags |= TW_FLAG_OPTIMIZE;
  }

  if (run_tests) {
    clv_block *rep = clv_bytes_new(0);
    uint64_t fails = twRunSelfTests(&rep);
    fwrite(clv_bytes_data(rep), 1, (size_t)clv_bytes_len(rep), stdout);
    clv_drop(rep);
    strset_free(&files_to_scan);
    strset_free(&seen_imports);
    bv_free(&content);
    return fails == 0 ? 0 : 1;
  }

  /* Resolve input & output relative to --cwd when provided */
  char resolved_input[4096];
  char resolved_output[4096];
  if (input_path) {
    join_path(cwd_path, input_path, resolved_input, sizeof(resolved_input));
    input_path = resolved_input;
  }
  if (output_path) {
    join_path(cwd_path, output_path, resolved_output, sizeof(resolved_output));
    output_path = resolved_output;
  }

  /* Load CSS (resolving local `@import` and collecting local `@source` paths) */
  ByteVec css;
  bv_init(&css);
  bool has_source_none = false;
  if (input_path) {
    if (!load_css_with_imports(input_path, &css, &seen_imports, &files_to_scan, &has_source_none, 0)) {
      fprintf(stderr, "error: cannot read input CSS file: %s\n", input_path);
      bv_free(&css);
      strset_free(&files_to_scan);
      strset_free(&seen_imports);
      bv_free(&content);
      return 1;
    }
  } else {
    bv_append_cstr(&css, "@import \"tailwindcss\";\n");
  }

  /* Explicit -c/--content paths */
  for (int i = 0; i < content_path_count; i++) {
    char rp[4096];
    join_path(cwd_path, content_paths[i], rp, sizeof(rp));
    collect_path_filtered(rp, NULL, &files_to_scan, 0);
  }

  /* Default Tailwind v4 auto-detection: scan `--cwd` when provided (unless `source(none)` was set) */
  if (cwd_path && !has_source_none && content_path_count == 0) {
    collect_path_filtered(cwd_path, NULL, &files_to_scan, 0);
  }

  /* Parallel file reading + Oxide candidate extraction & deduplication */
  parallel_scan_files(&files_to_scan, req_threads, &content);

  if (scan_only) {
    static const uint8_t empty_byte = 0;
    const uint8_t *cptr = content.len ? content.data : &empty_byte;
    clv_block *res = twScan(cptr, (uint64_t)content.len);
    fwrite(clv_bytes_data(res), 1, (size_t)clv_bytes_len(res), stdout);
    clv_drop(res);
    bv_free(&css);
    strset_free(&files_to_scan);
    strset_free(&seen_imports);
    bv_free(&content);
    return 0;
  }

  static const uint8_t empty_byte = 0;
  const uint8_t *css_ptr = css.len ? css.data : &empty_byte;
  const uint8_t *cnt_ptr = content.len ? content.data : &empty_byte;

  clv_block *err_buf = clv_bytes_new(0);
  clv_block *out_css = twCompile(css_ptr, (uint64_t)css.len, cnt_ptr, (uint64_t)content.len, flags, &err_buf);
  uint64_t err_len = clv_bytes_len(err_buf);
  if (err_len > 0) {
    fprintf(stderr, "CSS compile error: ");
    fwrite(clv_bytes_data(err_buf), 1, (size_t)err_len, stderr);
    fputc('\n', stderr);
    clv_drop(err_buf);
    clv_drop(out_css);
    bv_free(&css);
    strset_free(&files_to_scan);
    strset_free(&seen_imports);
    bv_free(&content);
    return 1;
  }

  const uint8_t *out_data = clv_bytes_data(out_css);
  size_t out_len = (size_t)clv_bytes_len(out_css);
  int rc = 0;
  if (output_path) {
    if (!write_file_bytes(output_path, out_data, out_len)) {
      fprintf(stderr, "error: cannot write output CSS file: %s\n", output_path);
      rc = 1;
    }
  } else {
    if (out_len > 0) fwrite(out_data, 1, out_len, stdout);
  }

  clv_drop(err_buf);
  clv_drop(out_css);
  bv_free(&css);
  strset_free(&files_to_scan);
  strset_free(&seen_imports);
  bv_free(&content);
  return rc;
}
