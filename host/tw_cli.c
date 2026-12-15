/* Native C11 CLI host for tailwindcss-clever (Windows / POSIX).
 * 100% of CSS parsing, scanning, theming, variant/utility compilation,
 * sorting, optimization, and printing runs in CleverLang (`tailwindcss.c`).
 * This host provides OS file I/O, local `@import`/`@source` file resolution,
 * recursive directory traversal, and drop-in Tailwind v4 CLI flag compatibility. */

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
#include <limits.h>
#include <sys/stat.h>
#define PATH_SEP '/'
#endif

#include "tailwindcss.h"

#define TW_FLAG_MINIFY       1u
#define TW_FLAG_NO_POLYFILLS 2u
#define TW_FLAG_NO_LICENSE   4u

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
  if (v->len + extra <= v->cap) return true;
  size_t next = v->cap ? v->cap * 2 : 4096;
  while (next < v->len + extra) next *= 2;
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

static bool bv_append_cstr(ByteVec *v, const char *s) {
  return bv_append(v, (const uint8_t *)s, strlen(s));
}

/* Simple dynamic string set for deduplicating scanned files & preventing import cycles */
typedef struct {
  char **items;
  size_t len;
  size_t cap;
} StrSet;

static void strset_init(StrSet *s) {
  s->items = NULL;
  s->len = 0;
  s->cap = 0;
}

static void strset_free(StrSet *s) {
  for (size_t i = 0; i < s->len; i++) free(s->items[i]);
  free(s->items);
  s->items = NULL;
  s->len = 0;
  s->cap = 0;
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
  for (size_t i = 0; i < s->len; i++) {
#ifdef _WIN32
    if (_stricmp(s->items[i], norm) == 0) return false;
#else
    if (strcmp(s->items[i], norm) == 0) return false;
#endif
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
  s->items[s->len++] = dup;
  return true;
}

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

static void scan_path_filtered(const char *path, const char *ext_filter, ByteVec *content, StrSet *seen_files, int depth) {
  if (depth > 32) return;
#ifdef _WIN32
  DWORD attr = GetFileAttributesA(path);
  if (attr == INVALID_FILE_ATTRIBUTES) return;
  if (!(attr & FILE_ATTRIBUTE_DIRECTORY)) {
    if (strset_add(seen_files, path)) {
      read_file_into(path, content);
      bv_append_byte(content, '\n');
    }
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
        scan_path_filtered(child, ext_filter, content, seen_files, depth + 1);
      }
    } else {
      bool match = ext_filter ? ends_with_ci(fd.cFileName, ext_filter) : has_scannable_ext(fd.cFileName);
      if (match) {
        char child[4096];
        snprintf(child, sizeof(child), "%s\\%s", path, fd.cFileName);
        if (strset_add(seen_files, child)) {
          read_file_into(child, content);
          bv_append_byte(content, '\n');
        }
      }
    }
  } while (FindNextFileA(h, &fd));
  FindClose(h);
#else
  struct stat st;
  if (stat(path, &st) != 0) return;
  if (!S_ISDIR(st.st_mode)) {
    if (strset_add(seen_files, path)) {
      read_file_into(path, content);
      bv_append_byte(content, '\n');
    }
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
        scan_path_filtered(child, ext_filter, content, seen_files, depth + 1);
      }
    } else {
      bool match = ext_filter ? ends_with_ci(ent->d_name, ext_filter) : has_scannable_ext(ent->d_name);
      if (match && strset_add(seen_files, child)) {
        read_file_into(child, content);
        bv_append_byte(content, '\n');
      }
    }
  }
  closedir(d);
#endif
}

// Scan a `@source "<pattern>"` specifier relative to `base_dir` (handles `./src/**/*.rs`, `./assets/admin.js`, etc.)
static void scan_source_spec(const char *base_dir, const char *spec, ByteVec *content, StrSet *seen_files) {
  if (!spec || !spec[0]) return;
  const char *wild = strpbrk(spec, "*?[");
  if (!wild) {
    char resolved[4096];
    join_path(base_dir, spec, resolved, sizeof(resolved));
    scan_path_filtered(resolved, NULL, content, seen_files, 0);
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
  scan_path_filtered(resolved, ext_filter, content, seen_files, 0);
}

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
 * (preserving `layer(...)`, `supports(...)`, and media query wrappers) and scanning local `@source` paths. */
static bool load_css_with_imports(
    const char *file_path,
    ByteVec *out_css,
    ByteVec *out_content,
    StrSet *seen_imports,
    StrSet *seen_files,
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

            load_css_with_imports(resolved, out_css, out_content, seen_imports, seen_files, has_source_none, depth + 1);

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
          scan_source_spec(base_dir, spec, out_content, seen_files);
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
    "      --optimize           Optimize and deduplicate CSS output\n"
    "  -m, --minify             Emit minified CSS\n"
    "      --no-polyfills       Disable @property and color-mix() fallbacks\n"
    "      --no-license         Omit leading Tailwind license comment\n"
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
  bool scan_only = false;
  bool run_tests = false;

  ByteVec content;
  bv_init(&content);
  StrSet seen_files;
  strset_init(&seen_files);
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
      /* Optimization always runs in the CleverLang compiler pipeline. */
    } else if (strcmp(a, "-m") == 0 || strcmp(a, "--minify") == 0) {
      flags |= TW_FLAG_MINIFY;
    } else if (strcmp(a, "--no-polyfills") == 0) {
      flags |= TW_FLAG_NO_POLYFILLS;
    } else if (strcmp(a, "--no-license") == 0) {
      flags |= TW_FLAG_NO_LICENSE;
    } else if (strcmp(a, "--scan-only") == 0) {
      scan_only = true;
    } else if (strcmp(a, "--test") == 0) {
      run_tests = true;
    } else if (strcmp(a, "-v") == 0 || strcmp(a, "--version") == 0) {
      clv_block *ver = twVersion();
      fwrite(clv_bytes_data(ver), 1, (size_t)clv_bytes_len(ver), stdout);
      fputc('\n', stdout);
      clv_drop(ver);
      strset_free(&seen_files);
      strset_free(&seen_imports);
      bv_free(&content);
      return 0;
    } else if (strcmp(a, "-h") == 0 || strcmp(a, "--help") == 0) {
      print_usage(stdout);
      strset_free(&seen_files);
      strset_free(&seen_imports);
      bv_free(&content);
      return 0;
    } else {
      fprintf(stderr, "Unknown option: %s\n", a);
      print_usage(stderr);
      strset_free(&seen_files);
      strset_free(&seen_imports);
      bv_free(&content);
      return 2;
    }
  }

  if (run_tests) {
    clv_block *rep = clv_bytes_new(0);
    uint64_t fails = twRunSelfTests(&rep);
    fwrite(clv_bytes_data(rep), 1, (size_t)clv_bytes_len(rep), stdout);
    clv_drop(rep);
    strset_free(&seen_files);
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

  /* Load CSS (resolving local `@import` and scanning local `@source` paths) */
  ByteVec css;
  bv_init(&css);
  bool has_source_none = false;
  if (input_path) {
    if (!load_css_with_imports(input_path, &css, &content, &seen_imports, &seen_files, &has_source_none, 0)) {
      fprintf(stderr, "error: cannot read input CSS file: %s\n", input_path);
      bv_free(&css);
      strset_free(&seen_files);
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
    scan_path_filtered(rp, NULL, &content, &seen_files, 0);
  }

  /* Default Tailwind v4 auto-detection: scan `--cwd` when provided (unless `source(none)` was set) */
  if (cwd_path && !has_source_none && content_path_count == 0) {
    scan_path_filtered(cwd_path, NULL, &content, &seen_files, 0);
  }

  if (scan_only) {
    static const uint8_t empty_byte = 0;
    const uint8_t *cptr = content.len ? content.data : &empty_byte;
    clv_block *res = twScan(cptr, (uint64_t)content.len);
    fwrite(clv_bytes_data(res), 1, (size_t)clv_bytes_len(res), stdout);
    clv_drop(res);
    bv_free(&css);
    strset_free(&seen_files);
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
    strset_free(&seen_files);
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
  strset_free(&seen_files);
  strset_free(&seen_imports);
  bv_free(&content);
  return rc;
}
