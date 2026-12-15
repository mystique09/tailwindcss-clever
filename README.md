# tailwindcss-clever

A complete, standalone rewrite of the **Tailwind CSS v4.1.18** CSS-first compiler and Oxide-style content scanner in **CleverLang** (~10,300 LOC of pure `.clvr`, zero external dependencies).

## Highlights

- **100% pure CleverLang compiler core (`package tailwindcss`)** — passes `clever check` (type, ownership, and termination verification) across all 396 library functions and 608 CLI functions.
- **Verified parity against official `tailwindcss@4.1.18`** — **97/97 exact class-rule matches** and **100% identical canonical sort order** across layout, spacing, colors, arbitrary values, variants, gradients, masks, transforms, filters, shadows, animations, and v4 directives (`tests/parity_check.mjs`).
- **Machine-checked formal laws** — 11 `proof by bv` invariants in `src/laws.clvr` verified by CleverLang's SAT/LRAT kernel (`clever prove`).
- **Dual execution targets**:
  - **Native binary** (`build/tailwindcss-clever.exe`, ~920 KB via `clever c` + `clang -O2` + tiny C11 host `host/tw_cli.c`) — runs the entire 65+ assertion compiler self-test suite in ~15 ms and compiles a 1,069-candidate React/TSX codebase in ~46 ms.
  - **Pure-Clever `Io` CLI** (`cli/main.clvr`) — runs directly under `clever run`.

## Architecture

| File | Responsibility |
| --- | --- |
| `src/text.clvr` | UTF-8 helpers, `StrBuf`, `segment()`, `cssEscape()`/`cssUnescape()`, math operator spacing, arbitrary value decoding, brace expansion, dimension & natural comparators |
| `src/ast.clvr` | Arena-allocated CSS AST & CSS Value AST, single-pass Tailwind v4 CSS parser, pretty-printer, minifier, `@property` / `@at-root` helpers |
| `src/theme.clvr` | `StrIndex` open-addressed hash table, `Theme` engine (`inline`/`reference`/`default`/`static`, prefixing, namespace exclusions), complete v4.1.18 OKLCH default theme tokens, `@keyframes`, and Preflight |
| `src/datatype.clvr` | Full `inferDataType()` across all 17 CSS data types, 30 length units, 148 CSS named colors, and 19 system colors |
| `src/scanner.clvr` | Oxide-style candidate and `--*` CSS custom property extractor from HTML/JSX/TSX/JS/Vue/Svelte/text |
| `src/candidate.clvr` | Pool-allocated `VariantPool` & `Candidate` parser (static, functional, arbitrary values/properties, `--var` shorthand, modifiers, `!important`) |
| `src/variants.clvr` | Full 82+ Tailwind v4.1.18 variant registry in canonical order, compound variants (`not-*`, `group-*`, `peer-*`, `in-*`, `has-*`), breakpoints, container queries, and `@custom-variant` |
| `src/utilities_core.clvr` | Shared opacity/`color-mix()`, spacing, fraction, shadow-rewriting helpers, and utility dispatch |
| `src/utilities_layout.clvr` | Accessibility, positioning, inset, z-index, order, grid, flex, table, sizing, spacing, container/`@container`, alignment, overflow |
| `src/utilities_visual.clvr` | Borders, radius, divide, backgrounds, gradients (`linear`/`conic`/`radial` + color interpolation), full mask system, blend modes, SVG, object, typography, text-shadow |
| `src/utilities_effects.clvr` | 2D/3D transforms, perspective, interactivity (36 cursors, touch, select, snap, scroll), unified box-shadow & ring system, outline, opacity, filters/backdrop-filters, transitions, animations |
| `src/sort.clvr` | Exact Tailwind v4.1.18 property sort order, dense variant rank assignment, and deterministic merge sort |
| `src/compile.clvr` | Full pipeline: `@import`/`@reference`, `@theme`, `@source`/`@source inline`, `@utility` (`--value()`/`--modifier()`), `@custom-variant`, `@variant`, `@apply`, `--theme()`/`--alpha()`/`--spacing()`/`theme()`, AST optimizer, transitive theme & `@keyframes` pruning, `color-mix()` & `@property` polyfills |
| `src/laws.clvr` | Formal `proof by bv` compiler invariants verified by `clever prove` |
| `src/api.clvr` | Exported C/WASM/JS boundary (`twVersion`, `twScan`, `twCompile`, `twRunSelfTests`) |
| `cli/main.clvr` | Pure-CleverLang `main(io: Io)` CLI |
| `host/tw_cli.c` | Minimal cross-platform C11 host driver for `build/tailwindcss.c` |
| `tests/parity_check.mjs` | Differential parity harness comparing output & sort order against official `tailwindcss@4.1.18` |

## Build & Verify

```powershell
# Type/ownership/termination check, SAT/LRAT proofs, C11 build, and built-in self-tests
powershell -ExecutionPolicy Bypass -File .\build.ps1
```

This runs:
1. `clever check src/api.clvr`
2. `clever check cli/main.clvr`
3. `clever prove src/laws.clvr -o build/laws.proofs.json`
4. `clever c` + `clever header` -> `build/tailwindcss.c` & `build/tailwindcss.h`
5. `clang -std=c11 -O2` -> `build/tailwindcss-clever.exe`
6. `build/tailwindcss-clever.exe --test` (65+ end-to-end assertions)

## CLI Usage

### Native binary

```powershell
# Compile default `@import "tailwindcss";` scanning a source directory
.\build\tailwindcss-clever.exe -c .\src -o .\dist\output.css

# Compile a custom CSS entry with minification
.\build\tailwindcss-clever.exe -i .\app.css -c .\src -o .\dist\app.min.css --minify

# Inspect extracted candidates only
.\build\tailwindcss-clever.exe --scan-only -c .\src

# Run built-in self-tests
.\build\tailwindcss-clever.exe --test
```

### Pure-Clever `Io` CLI

```cmd
clever run cli\main.clvr main -- --test < NUL
clever run cli\main.clvr main -- --no-license --minify --content-str "flex p-4 text-blue-500" < NUL
```

## Differential Parity Test

```powershell
node .\tests\parity_check.mjs
```

Compares generated utility rules and canonical sort order directly against `tailwindcss@4.1.18` across 5 multi-feature test suites (97/97 exact class-rule matches, 5/5 identical sort order).
