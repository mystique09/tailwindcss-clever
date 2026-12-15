# tailwindcss-clever

A complete, standalone rewrite of the **Tailwind CSS v4.1.18** CSS-first compiler, Oxide-style parallel content scanner, and LightningCSS-style browser-lowering optimizer in **CleverLang** (100% pure `.clvr` compiler core, zero external dependencies).

## Highlights

- **100% pure CleverLang compiler core (`package tailwindcss`)** — passes `clever check` (type, ownership, and termination verification) across 507 library functions and 719 CLI functions.
- **100% verified parity against official `tailwindcss@4.1.18`:**
  - **7,187 / 7,187 (100.00%)** replicated upstream `tailwindlabs/tailwindcss` v4.1.18 test checks passing with **0 diffs** (`tests/run_upstream_tests.mjs`):
    - `utilities`: **6,109 / 6,109** checks (`184/184` cases)
    - `variants`: **638 / 638** checks (`31/31` cases)
    - `directives`: **189 / 189** cases (`@theme`, `@utility`, `@custom-variant`, `@variant`, `@apply`, `@source`, `@import`, `@reference`, `--theme()`, `--alpha()`, `--spacing()`, `theme()`, prefix, important, polyfills, sorting)
    - `parser`: **251 / 251** checks (`27/27` cases)
  - **97 / 97** exact byte-for-byte class-rule & sort-order parity in `tests/parity_check.mjs`.
  - **20 / 20** LightningCSS-style `--optimize` & `--minify` browser-lowering tests passing in `tests/optimize.test.mjs`.
- **Built-in LightningCSS-style `--optimize` / `--minify` pass (`src/optimize.clvr`):**
  - CSS nesting flattening (`&:hover`, `&::before`, `:where(& > :not(:last-child))`, `group-*`/`peer-*`, nested `@media`/`@supports` bubbling)
  - Media query range lowering (`(width >= 48rem)` → `(min-width: 48rem)`, `(width < 48rem)` → `not all and (min-width: 48rem)`, leaving `@container` intact)
  - WebKit/Gecko vendor prefixing (`user-select`, `backdrop-filter`, `hyphens`, `box-decoration-break`, `clip-path`, `background-clip: text`, `mask-*` with `mask-composite` → `-webkit-mask-composite` value mapping)
  - Adjacent identical `@media`/`@supports`/`@container`/`@starting-style` merging without breaking cascade order
  - Safe minified value folding (`#ffffff` → `#fff`, `0.25rem` → `.25rem`)
- **Fast & tiny:**
  - **1.14 MB** standalone native binary (`build/tailwindcss-clever.exe`) vs **106.01 MB** for official `tailwindcss.exe` (**93x smaller**).
  - Prebuilt **O(1) `StrIndex`** utility dispatch + **multi-threaded C11 parallel file scanner** (Win32 threads / POSIX pthreads, `--threads <N>`).
  - Real-world benchmark (148 files / 3.73 MB source, 1,057 classes, `--minify`): **55.5 ms median** vs **290.0 ms** for official `tailwindcss.exe v4.3.5` (**5.2x faster** wall-clock, **~3.3x faster** than official's internal `Done in` without the Bun wrapper).
- **Machine-checked formal verification** — **110 / 110 formal laws** in `src/laws.clvr` verified `proven (clever kernel)` by `clever prove` (SAT/LRAT `bv`, Farkas `linear`, `ring`, `script` tactics) with **0 vacuous guards** (`clever laws --vacuity`).

## Architecture

| File | Responsibility |
| --- | --- |
| `src/text.clvr` | UTF-8 helpers, `StrBuf`, `segment()`, `cssEscape()`/`cssUnescape()`, upstream `math-operators` spacing, arbitrary value decoding, checked brace expansion, dimension & natural comparators |
| `src/ast.clvr` | Arena-allocated CSS AST & CSS Value AST, single-pass Tailwind v4 CSS parser, pretty-printer, minifier, `@property` / `@at-root` helpers |
| `src/theme.clvr` | `StrIndex` open-addressed FNV-1a hash table, `Theme` engine (`inline`/`reference`/`default`/`static`, prefixing, namespace exclusions), complete v4.1.18 OKLCH default theme (375 tokens), `@keyframes`, and Preflight |
| `src/datatype.clvr` | Full `inferDataType()` across all 17 CSS data types, 30 length units, 148 CSS named colors, and 19 system colors |
| `src/scanner.clvr` | Oxide-style candidate and `--*` CSS custom property extractor from HTML/JSX/TSX/JS/Vue/Svelte/Rust/text |
| `src/candidate.clvr` | Pool-allocated `VariantPool` & `Candidate` parser (static, functional, arbitrary values/properties, `--var` shorthand, modifiers, `!important`) |
| `src/variants.clvr` | Full 82+ Tailwind v4.1.18 variant registry in canonical order, compound variants (`not-*`, `group-*`, `peer-*`, `in-*`, `has-*`), breakpoints, container queries, `@custom-variant` (shorthand & `@slot`) |
| `src/utilities_core.clvr` | O(1) prebuilt `StrIndex` utility lookup tables, opacity/`color-mix()`, shadow alpha replacement, spacing, fraction, and tagged dispatch helpers |
| `src/utilities_layout.clvr` | Accessibility, positioning, inset, z-index, order, grid, flex, table, sizing, spacing, container/`@container`, alignment, overflow |
| `src/utilities_visual.clvr` | Borders, radius, divide, backgrounds, gradients (`linear`/`conic`/`radial` + color interpolation), full mask system, blend modes, SVG, object, typography, text-shadow |
| `src/utilities_effects.clvr` | 2D/3D transforms, perspective, interactivity (36 cursors, touch, select, snap, scroll), unified box-shadow & ring system, outline, opacity, filters/backdrop-filters, transitions, animations |
| `src/sort.clvr` | Exact 337-property Tailwind v4.1.18 sort table (`property-order.ts`), dense variant rank assignment, and deterministic merge sort |
| `src/optimize.clvr` | LightningCSS-style browser lowering: CSS nesting flattening, `@media` range lowering, `-webkit-*` vendor prefixing, adjacent at-rule merging, and safe value minification |
| `src/compile.clvr` | Full pipeline: `@import`/`@reference`, `@theme`, `@source`/`@source inline`/`@source not`, `@utility` (`--value()`/`--modifier()`), `@custom-variant`, `@variant`, `@apply`, `--theme()`/`--alpha()`/`--spacing()`/`theme()`, AST optimizer, transitive theme & `@keyframes` pruning, recursive `color-mix()` & `@property` polyfills |
| `src/laws.clvr` | 110 machine-checked formal laws covering byte/scanner predicates, theme/variant/flag lattices, `StrIndex` probing & FNV-1a algebra, total-order comparators, parser overflow safety, UTF-8 codecs, and browser-lowering invariants |
| `src/api.clvr` | Exported FFI boundary (`twVersion`, `twScan`, `twCompile`, `twRunSelfTests`) |
| `cli/main.clvr` | Pure-CleverLang `main(io: Io)` CLI |
| `host/tw_cli.c` | Cross-platform C11 host driver with multi-threaded parallel file scanner, local `@import`/`@reference`/`@source`, and drop-in Tailwind v4 CLI support |
| `tests/run_upstream_tests.mjs` | Unified runner for all 7,187 replicated upstream Tailwind v4.1.18 checks (`tests/upstream/*.test.mjs`) |
| `tests/optimize.test.mjs` | 20-case LightningCSS-style `--optimize` & `--minify` browser-lowering test suite |
| `tests/parity_check.mjs` | Compact 97-rule byte-for-byte differential parity check against `tailwindcss@4.1.18` |

## Build, Prove & Verify

```powershell
# Type/ownership/termination check, 110 formal proofs, C11 build, and 85+ built-in self-tests
powershell -ExecutionPolicy Bypass -File .\build.ps1

# Vacuity check across all 110 formal laws
clever laws .\src\laws.clvr --vacuity

# Run all 7,187 replicated upstream Tailwind CSS v4.1.18 test checks
node .\tests\run_upstream_tests.mjs

# Run LightningCSS-style --optimize & --minify test suite
node .\tests\optimize.test.mjs

# Run compact 97-rule byte-for-byte parity check
node .\tests\parity_check.mjs
```

## CLI Usage

### Native binary

```powershell
# Compile default `@import "tailwindcss";` scanning a source directory
.\build\tailwindcss-clever.exe -c .\src -o .\dist\output.css

# Drop-in Tailwind v4 CLI usage (with --cwd, local @import/@reference/@source, --optimize, --minify)
.\build\tailwindcss-clever.exe -i globals.css -o .\dist\app.min.css --cwd .\web --minify

# Pretty output with browser lowering (--optimize) or raw minify (--minify --no-optimize)
.\build\tailwindcss-clever.exe -i globals.css -o .\dist\app.css --cwd .\web --optimize
.\build\tailwindcss-clever.exe -i globals.css -o .\dist\app.raw.min.css --cwd .\web --minify --no-optimize

# Control parallel scanner thread count (0 = auto)
.\build\tailwindcss-clever.exe -i globals.css -o .\dist\app.min.css --cwd .\web --minify --threads 8

# Inspect extracted candidates only or run built-in self-tests
.\build\tailwindcss-clever.exe --scan-only -c .\src
.\build\tailwindcss-clever.exe --test
```

### Pure-Clever `Io` CLI

```cmd
clever run cli\main.clvr main -- --test < NUL
clever run cli\main.clvr main -- --no-license --minify --content-str "flex p-4 hover:bg-blue-500" < NUL
```
