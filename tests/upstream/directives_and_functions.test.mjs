// Replicated from official tailwindlabs/tailwindcss v4.1.18:
// - packages/tailwindcss/src/index.test.ts (@theme, @apply, @utility, @custom-variant, @variant, @source, @reference, polyfills, sorting, arbitrary props/variants)
// - packages/tailwindcss/src/css-functions.test.ts (--alpha, --spacing, --theme, theme())
// - packages/tailwindcss/src/prefix.test.ts
// - packages/tailwindcss/src/important.test.ts
// - packages/tailwindcss/src/at-import.test.ts
// - packages/tailwindcss/src/sort.test.ts
// Verified live against official tailwindcss@4.1.18 compile().build() oracle.
// Total test entries: 189.

export const suite = {
  id: "directives",
  title: "Upstream Tailwind CSS v4.1.18 Directives, Functions, Prefix, Important, @import & Sorting",
  tests: [
  {
    "kind": "full-css",
    "group": "core-compile",
    "name": "index: `@tailwind utilities` is replaced with the generated utility classes",
    "css": "@theme {\n  --color-black: #000;\n  --breakpoint-md: 768px;\n}\n\n@layer utilities {\n  @tailwind utilities;\n}",
    "candidates": [
      "flex",
      "md:grid",
      "hover:underline",
      "dark:bg-black"
    ]
  },
  {
    "kind": "full-css",
    "group": "core-compile",
    "name": "index: `@tailwind utilities` is only processed once",
    "css": "@tailwind utilities;\n@tailwind utilities;",
    "candidates": [
      "flex",
      "grid"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: unescapes underscores to spaces inside arbitrary values except for `url()` and first argument of `var()` and `theme()`",
    "css": "@theme {\n  --spacing-1_5: 1.5rem;\n  --spacing-2_5: 2.5rem;\n}\n@tailwind utilities;",
    "candidates": [
      "bg-[no-repeat_url(./my_file.jpg)]",
      "ml-[var(--spacing-1_5,_var(--spacing-2_5,_1rem))]",
      "ml-[theme(--spacing-1_5,theme(--spacing-2_5,_1rem)))]"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: unescapes theme variables and handles dots as underscore",
    "css": "@theme {\n  --spacing-*: initial;\n  --spacing-1\\.5: 1.5px;\n  --spacing-2_5: 2.5px;\n  --spacing-3\\.5: 3.5px;\n  --spacing-3_5: 3.5px;\n  --spacing-foo\\/bar: 3rem;\n}\n@tailwind utilities;",
    "candidates": [
      "m-1.5",
      "m-2.5",
      "m-2_5",
      "m-3.5",
      "m-foo/bar"
    ]
  },
  {
    "kind": "full-css",
    "group": "core-compile",
    "name": "index: adds vendor prefixes",
    "css": "@tailwind utilities;",
    "candidates": [
      "[text-size-adjust:none]"
    ]
  },
  {
    "kind": "full-css",
    "group": "arbitrary-properties",
    "name": "index: should generate arbitrary properties",
    "css": "@tailwind utilities;",
    "candidates": [
      "[color:red]"
    ]
  },
  {
    "kind": "full-css",
    "group": "arbitrary-properties",
    "name": "index: should generate arbitrary properties with modifiers",
    "css": "@tailwind utilities;",
    "candidates": [
      "[color:red]/50"
    ]
  },
  {
    "kind": "full-css",
    "group": "arbitrary-properties",
    "name": "index: should not generate arbitrary properties with invalid modifiers",
    "css": "@tailwind utilities;",
    "candidates": [
      "[color:red]/not-a-percentage"
    ]
  },
  {
    "kind": "full-css",
    "group": "arbitrary-properties",
    "name": "index: should generate arbitrary properties with variables and with modifiers",
    "css": "@tailwind utilities;",
    "candidates": [
      "[color:var(--my-color)]/50"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-apply",
    "name": "index: should replace @apply with the correct result",
    "css": "@theme {\n  --color-red-200: #fecaca;\n  --color-red-500: #ef4444;\n  --color-blue-500: #3b82f6;\n  --color-green-200: #bbf7d0;\n  --color-green-500: #22c55e;\n  --breakpoint-md: 768px;\n  --animate-spin: spin 1s linear infinite;\n\n  @keyframes spin {\n    to {\n      transform: rotate(360deg);\n    }\n  }\n}\n\n@tailwind utilities;\n\n.foo {\n  @apply underline bg-red-500 hover:bg-blue-500 md:bg-green-500 animate-spin translate-x-full;\n\n  &:hover:focus {\n    @apply bg-red-200 md:bg-green-200;\n  }\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "at-apply",
    "name": "index: should @apply in order the utilities would be sorted in if they were used in HTML",
    "css": "@tailwind utilities;\n\n.foo {\n  @apply content-[\"a\"] content-[\"b\"];\n}\n\n.bar {\n  @apply content-[\"b\"] content-[\"a\"];\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "at-apply",
    "name": "index: @apply does not cache important state",
    "css": ".c1 {\n  @apply leading-none;\n}\n.c2 {\n  @apply leading-none!;\n}\n.c3 {\n  @apply leading-none;\n}",
    "candidates": []
  },
  {
    "kind": "expect-error",
    "group": "at-apply",
    "name": "index: should error when using @apply with a utility that does not exist",
    "css": "@tailwind utilities;\n\n.foo {\n  @apply bg-not-found;\n}",
    "candidates": []
  },
  {
    "kind": "expect-error",
    "group": "at-apply",
    "name": "index: should error when using @apply with a variant that does not exist",
    "css": "@tailwind utilities;\n@theme {\n  --color-red-500: red;\n}\n\n.foo {\n  @apply hocus:hover:pocus:bg-red-500;\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "at-apply",
    "name": "index: should be possible to apply a custom utility",
    "css": "@utility bar {\n  &:before {\n    content: 'bar';\n  }\n}\n\n.foo {\n  /* Baz is defined after this rule, but should work */\n  @apply bar baz;\n}\n\n@utility baz {\n  &:after {\n    content: 'baz';\n  }\n}\n\n@tailwind utilities;",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "at-apply",
    "name": "index: should recursively apply with custom `@utility`, which is used before it is defined",
    "css": "@tailwind utilities;\n\n@layer base {\n  body {\n    @apply a;\n  }\n}\n\n@utility a {\n  @apply b;\n}\n\n@utility b {\n  @apply focus:c;\n}\n\n@utility c {\n  @apply my-flex!;\n}\n\n@utility my-flex {\n  @apply flex;\n}",
    "candidates": [
      "a",
      "b",
      "c",
      "flex",
      "my-flex"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-apply",
    "name": "index: should not swallow @utility declarations when @apply is used in nested rules",
    "css": "@tailwind utilities;\n\n.ignore-me {\n  @apply underline;\n  div {\n    @apply custom-utility;\n  }\n}\n\n@utility custom-utility {\n  @apply flex;\n}",
    "candidates": [
      "custom-utility"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-apply",
    "name": "index: should correctly apply nested usages of @apply when one @utility applies another",
    "css": "@theme {\n  --color-green-500: green;\n  --color-red-500: red;\n  --color-indigo-500: indigo;\n}\n\n@tailwind utilities;\n\n@utility test2 {\n  @apply test;\n}\n\n@utility test {\n  @apply bg-green-500;\n  &:hover {\n    @apply bg-red-500;\n  }\n  &:disabled {\n    @apply bg-indigo-500;\n  }\n}\n\n.foo {\n  @apply test2;\n}",
    "candidates": [
      "foo",
      "test",
      "test2"
    ]
  },
  {
    "kind": "full-css",
    "group": "arbitrary-and-stacking",
    "name": "index: should generate arbitrary variants",
    "css": "@tailwind utilities;",
    "candidates": [
      "[&_p]:flex"
    ]
  },
  {
    "kind": "full-css",
    "group": "core-compile",
    "name": "index: should generate arbitrary at-rule variants",
    "css": "@tailwind utilities;",
    "candidates": [
      "[@media(width>=123px)]:flex"
    ]
  },
  {
    "kind": "full-css",
    "group": "arbitrary-and-stacking",
    "name": "index: discards arbitrary variants using relative selectors",
    "css": "@tailwind utilities;",
    "candidates": [
      "[>img]:flex",
      "[+img]:flex",
      "[~img]:flex"
    ]
  },
  {
    "kind": "full-css",
    "group": "arbitrary-and-stacking",
    "name": "index: should stack simple variants",
    "css": "@tailwind utilities;",
    "candidates": [
      "focus:hover:flex"
    ]
  },
  {
    "kind": "full-css",
    "group": "arbitrary-and-stacking",
    "name": "index: should stack arbitrary variants and simple variants",
    "css": "@tailwind utilities;",
    "candidates": [
      "[&_p]:hover:flex"
    ]
  },
  {
    "kind": "full-css",
    "group": "arbitrary-and-stacking",
    "name": "index: should stack multiple arbitrary variants",
    "css": "@tailwind utilities;",
    "candidates": [
      "[&_p]:[@media(width>=123px)]:flex"
    ]
  },
  {
    "kind": "full-css",
    "group": "arbitrary-and-stacking",
    "name": "index: pseudo element variants are re-ordered",
    "css": "@tailwind utilities;",
    "candidates": [
      "before:hover:flex",
      "hover:before:flex"
    ]
  },
  {
    "kind": "full-css",
    "group": "important",
    "name": "index: should generate an important utility",
    "css": "@tailwind utilities;",
    "candidates": [
      "underline!"
    ]
  },
  {
    "kind": "full-css",
    "group": "important",
    "name": "index: should generate an important utility with legacy syntax",
    "css": "@tailwind utilities;",
    "candidates": [
      "!underline"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: should not mark declarations inside of @keyframes as important",
    "css": "@theme {\n  --animate-spin: spin 1s linear infinite;\n\n  @keyframes spin {\n    to {\n      transform: rotate(360deg);\n    }\n  }\n}\n@tailwind utilities;",
    "candidates": [
      "animate-spin!"
    ]
  },
  {
    "kind": "full-css",
    "group": "arbitrary-properties",
    "name": "index: should generate an important arbitrary property utility",
    "css": "@tailwind utilities;",
    "candidates": [
      "[color:red]!"
    ]
  },
  {
    "kind": "full-css",
    "group": "sorting",
    "name": "index: should sort utilities based on their property order",
    "css": "@theme {\n  --spacing-1: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "pointer-events-none",
      "flex",
      "p-1",
      "px-1",
      "pl-1"
    ]
  },
  {
    "kind": "full-css",
    "group": "sorting",
    "name": "index: should sort based on amount of properties",
    "css": "@tailwind utilities;",
    "candidates": [
      "text-clip",
      "truncate",
      "overflow-scroll"
    ]
  },
  {
    "kind": "full-css",
    "group": "sorting",
    "name": "index: should sort utilities with a custom internal --tw-sort correctly",
    "css": "@theme {\n  --spacing-0: 0px;\n  --spacing-2: 0.5rem;\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "mx-0",
      "gap-4",
      "space-x-2"
    ]
  },
  {
    "kind": "full-css",
    "group": "sorting",
    "name": "index: should sort individual logical properties later than left/right pairs",
    "css": "@theme {\n  --spacing-1: 1px;\n  --spacing-2: 2px;\n  --spacing-3: 3px;\n}\n@tailwind utilities;",
    "candidates": [
      "scroll-ms-1",
      "scroll-me-2",
      "scroll-mx-3",
      "scroll-ps-1",
      "scroll-pe-2",
      "scroll-px-3",
      "ms-1",
      "me-2",
      "mx-3",
      "ps-1",
      "pe-2",
      "px-3"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-utility",
    "name": "index: should not take undefined values into account when sorting",
    "css": "@theme {\n  --text-sm: 0.875rem;\n  --text-sm--line-height: calc(1.25 / 0.875);\n}\n@tailwind utilities;\n@utility fancy-text {\n  font-size: var(--text-4xl);\n  line-height: var(--text-4xl--line-height);\n  font-weight: var(--font-weight-bold);\n}",
    "candidates": [
      "fancy-text",
      "text-sm"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: Can read values from `@theme`",
    "css": "@theme {\n  --color-red-500: #f00;\n}\n@tailwind utilities;",
    "candidates": [
      "accent-red-500"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: Later values from `@theme` override earlier ones",
    "css": "@theme {\n  --color-red-500: #f00;\n  --color-red-500: #f10;\n}\n@tailwind utilities;",
    "candidates": [
      "accent-red-500"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: Multiple `@theme` blocks are merged",
    "css": "@theme {\n  --color-red-500: #f00;\n}\n@theme {\n  --color-blue-500: #00f;\n}\n@tailwind utilities;",
    "candidates": [
      "accent-red-500",
      "accent-blue-500"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: `@theme` values with escaped forward slashes map to unescaped slashes in candidate values",
    "css": "@theme {\n  /* Cursed but we want this to work */\n  --width-1\\/2: 75%;\n  --width-75\\%: 50%;\n}\n@tailwind utilities;",
    "candidates": [
      "w-1/2",
      "w-75%"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: `@keyframes` in `@theme` are hoisted",
    "css": "@theme {\n  --color-red: red;\n  --animate-foo: foo 1s infinite;\n\n  @keyframes foo {\n    to {\n      opacity: 1;\n    }\n  }\n\n  --text-lg: 20px;\n}\n@tailwind utilities;",
    "candidates": [
      "accent-red",
      "text-lg"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: `@keyframes` in `@theme` are generated when name contains a new line",
    "css": "@theme {\n  --animate-very-long-animation-name: very-long-animation-name\n    var(\n      --very-long-animation-name-configuration,\n      2.5s ease-in-out 0s infinite normal none running\n    );\n\n  @keyframes very-long-animation-name {\n    to {\n      opacity: 1;\n    }\n  }\n}\n\n@tailwind utilities;",
    "candidates": [
      "animate-very-long-animation-name"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: `@theme` values can be unset",
    "css": "@theme {\n  --color-red: #f00;\n  --color-blue: #00f;\n  --text-sm: 13px;\n  --text-md: 16px;\n\n  --animate-spin: spin 1s infinite linear;\n\n  @keyframes spin {\n    to {\n      transform: rotate(360deg);\n    }\n  }\n}\n@theme {\n  --color-*: initial;\n  --text-md: initial;\n  --animate-*: initial;\n  --keyframes-*: initial;\n}\n@theme {\n  --color-green: #0f0;\n}\n@tailwind utilities;",
    "candidates": [
      "accent-red",
      "accent-blue",
      "accent-green",
      "text-sm",
      "text-md"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: `@theme` values can be unset (using the escaped syntax)",
    "css": "@theme {\n  --color-red: #f00;\n  --color-blue: #00f;\n  --text-sm: 13px;\n  --text-md: 16px;\n\n  --animate-spin: spin 1s infinite linear;\n\n  @keyframes spin {\n    to {\n      transform: rotate(360deg);\n    }\n  }\n}\n@theme {\n  --color-\\*: initial;\n  --text-md: initial;\n  --animate-\\*: initial;\n  --keyframes-\\*: initial;\n}\n@theme {\n  --color-green: #0f0;\n}\n@tailwind utilities;",
    "candidates": [
      "accent-red",
      "accent-blue",
      "accent-green",
      "text-sm",
      "text-md"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: all `@theme` values can be unset at once",
    "css": "@theme {\n  --color-red: #f00;\n  --color-blue: #00f;\n  --font-size-sm: 13px;\n  --font-size-md: 16px;\n}\n@theme {\n  --*: initial;\n}\n@theme {\n  --color-green: #0f0;\n}\n@tailwind utilities;",
    "candidates": [
      "accent-red",
      "accent-blue",
      "accent-green",
      "text-sm",
      "text-md"
    ]
  },
  {
    "kind": "full-css",
    "group": "core-compile",
    "name": "index: unsetting `--font-*` does not unset `--font-weight-*`",
    "css": "@theme {\n  --font-weight-bold: bold;\n  --font-sans: sans-serif;\n  --font-serif: serif;\n}\n@theme {\n  --font-*: initial;\n  --font-body: Inter;\n}\n@tailwind utilities;",
    "candidates": [
      "font-bold",
      "font-sans",
      "font-serif",
      "font-body"
    ]
  },
  {
    "kind": "full-css",
    "group": "core-compile",
    "name": "index: unsetting `--inset-*` does not unset `--inset-shadow-*`",
    "css": "@theme {\n  --inset-shadow-sm: inset 0 2px 4px rgb(0 0 0 / 0.05);\n  --inset-lg: 100px;\n  --inset-sm: 10px;\n}\n@theme {\n  --inset-*: initial;\n  --inset-md: 50px;\n}\n@tailwind utilities;",
    "candidates": [
      "inset-shadow-sm",
      "inset-ring-thick",
      "inset-lg",
      "inset-sm",
      "inset-md"
    ]
  },
  {
    "kind": "full-css",
    "group": "core-compile",
    "name": "index: unsetting `--text-*` does not unset `--text-color-*`, `--text-underline-offset-*`, `--text-indent-*`, `--text-decoration-thickness-*` or `--text-decoration-color-*`",
    "css": "@theme {\n  --text-color-potato: brown;\n  --text-underline-offset-potato: 4px;\n  --text-indent-potato: 6px;\n  --text-decoration-thickness-potato: 8px;\n  --text-decoration-color-salad: yellow;\n  --text-4xl: 60px;\n}\n@theme {\n  --text-*: initial;\n  --text-lg: 20px;\n}\n@tailwind utilities;",
    "candidates": [
      "text-potato",
      "underline-offset-potato",
      "indent-potato",
      "decoration-potato",
      "decoration-salad",
      "text-lg"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: unused keyframes are removed when an animation is unset",
    "css": "@theme {\n  --animate-foo: foo 1s infinite;\n  --animate-foobar: foobar 1s infinite;\n\n  @keyframes foo {\n    to {\n      opacity: 1;\n    }\n  }\n\n  @keyframes foobar {\n    to {\n      opacity: 0;\n    }\n  }\n}\n@theme {\n  --animate-foo: initial;\n}\n@tailwind utilities;",
    "candidates": [
      "animate-foo",
      "animate-foobar"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: keyframes are generated when used in an animation",
    "css": "@theme {\n  --animate-foo: used 1s infinite;\n  --animate-bar: unused 1s infinite;\n\n  @keyframes used {\n    to {\n      opacity: 1;\n    }\n  }\n\n  @keyframes unused {\n    to {\n      opacity: 0;\n    }\n  }\n}\n\n@tailwind utilities;",
    "candidates": [
      "animate-foo"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: keyframes are generated when used in an animation within a prefixed setup",
    "css": "@theme prefix(tw) {\n  --animate-foo: used 1s infinite;\n  --animate-bar: unused 1s infinite;\n\n  @keyframes used {\n    to {\n      opacity: 1;\n    }\n  }\n\n  @keyframes unused {\n    to {\n      opacity: 0;\n    }\n  }\n}\n\n@tailwind utilities;",
    "candidates": [
      "tw:animate-foo"
    ]
  },
  {
    "kind": "full-css",
    "group": "core-compile",
    "name": "index: custom properties are generated when used from a CSS var with a prefixed setup",
    "css": "@theme prefix(tw) {\n  --color-tomato: #e10c04;\n}\n@tailwind utilities;\n.red {\n  color: var(--tw-color-tomato);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: custom properties in keyframes preserved",
    "css": "@theme {\n  --animate-foo: used 1s infinite;\n\n  @keyframes used {\n    to {\n      --other: var(--angle);\n      --angle: 360deg;\n    }\n  }\n}\n\n@tailwind utilities;",
    "candidates": [
      "animate-foo"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: keyframes are generated when used in an animation using `@theme inline`",
    "css": "@theme inline {\n  --animate-foo: used 1s infinite;\n  --animate-bar: unused 1s infinite;\n\n  @keyframes used {\n    to {\n      opacity: 1;\n    }\n  }\n\n  @keyframes unused {\n    to {\n      opacity: 0;\n    }\n  }\n}\n\n@tailwind utilities;",
    "candidates": [
      "animate-foo"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: keyframes are generated when used in an animation using `@theme static`",
    "css": "@theme static {\n  --animate-foo: used 1s infinite;\n  --animate-bar: unused-but-kept 1s infinite;\n\n  @keyframes used {\n    to {\n      opacity: 1;\n    }\n  }\n\n  @keyframes unused-but-kept {\n    to {\n      opacity: 0;\n    }\n  }\n}\n\n@tailwind utilities;",
    "candidates": [
      "animate-foo"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: keyframes are generated when used in user CSS",
    "css": "@theme {\n  @keyframes used {\n    to {\n      opacity: 1;\n    }\n  }\n\n  @keyframes unused {\n    to {\n      opacity: 0;\n    }\n  }\n}\n\n.foo {\n  animation: used 1s infinite;\n}\n\n@tailwind utilities;",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: extracts keyframe names followed by comma",
    "css": "@theme {\n  --animate-test: 500ms both fade-in, 1000ms linear 500ms spin infinite;\n\n  @keyframes fade-in {\n    from {\n      opacity: 0%;\n    }\n    to {\n      opacity: 100%;\n    }\n  }\n}\n\n@tailwind utilities;",
    "candidates": [
      "animate-test"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: keyframes outside of `@theme are always preserved",
    "css": "@theme {\n  @keyframes used {\n    to {\n      opacity: 1;\n    }\n  }\n}\n\n@keyframes unused {\n  to {\n    opacity: 0;\n  }\n}\n\n.foo {\n  animation: used 1s infinite;\n}\n\n@tailwind utilities;",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: theme values added as reference are not included in the output as variables but emit fallback values",
    "css": "@theme {\n  --color-tomato: #e10c04;\n}\n@theme reference {\n  --color-potato: #ac855b;\n}\n@tailwind utilities;",
    "candidates": [
      "bg-tomato",
      "bg-potato"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: `@keyframes` added in `@theme reference` should not be emitted",
    "css": "@theme reference {\n  --animate-foo: foo 1s infinite;\n\n  @keyframes foo {\n    0%,\n    100% {\n      color: red;\n    }\n    50% {\n      color: blue;\n    }\n  }\n}\n@tailwind utilities;",
    "candidates": [
      "animate-foo"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: `@keyframes` added in `@theme reference` should not be emitted, even if another `@theme` block exists",
    "css": "@theme reference {\n  --animate-foo: foo 1s infinite;\n\n  @keyframes foo {\n    0%,\n    100% {\n      color: red;\n    }\n    50% {\n      color: blue;\n    }\n  }\n}\n\n@theme {\n  --color-pink: pink;\n}\n\n@tailwind utilities;",
    "candidates": [
      "bg-pink",
      "animate-foo"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: theme values added as reference that override existing theme value suppress the output of the original theme value as a variable",
    "css": "@theme {\n  --color-potato: #ac855b;\n}\n@theme reference {\n  --color-potato: #c794aa;\n}\n@tailwind utilities;",
    "candidates": [
      "bg-potato"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: overriding a reference theme value with a non-reference theme value includes it in the output as a variable",
    "css": "@theme reference {\n  --color-potato: #ac855b;\n}\n@theme {\n  --color-potato: #c794aa;\n}\n@tailwind utilities;",
    "candidates": [
      "bg-potato"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: wrapping `@theme` with `@media reference` behaves like `@theme reference` to support `@import` statements",
    "css": "@theme {\n  --color-tomato: #e10c04;\n}\n@media theme(reference) {\n  @theme {\n    --color-potato: #ac855b;\n  }\n  @theme {\n    --color-avocado: #c0cc6d;\n  }\n}\n@tailwind utilities;",
    "candidates": [
      "bg-tomato",
      "bg-potato",
      "bg-avocado"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: theme values added as `inline` are not wrapped in `var(…)` when used as utility values",
    "css": "@theme inline {\n  --color-tomato: #e10c04;\n  --color-potato: #ac855b;\n  --color-primary: var(--primary);\n}\n\n@tailwind utilities;",
    "candidates": [
      "bg-tomato",
      "bg-potato",
      "bg-primary"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: theme values added as `static` will always be generated, regardless of whether they were used or not",
    "css": "@theme static {\n  --color-tomato: #e10c04;\n  --color-potato: #ac855b;\n  --color-primary: var(--primary);\n}\n\n@tailwind utilities;",
    "candidates": [
      "bg-tomato"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: when no theme values are emitted, empty layers can be removed",
    "css": "@layer theme1 {\n  @layer theme2 {\n    @theme {\n      --color-tomato: #e10c04;\n      --color-potato: #ac855b;\n    }\n  }\n}\n\n@tailwind utilities;",
    "candidates": [
      "underline"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: wrapping `@theme` with `@media theme(inline)` behaves like `@theme inline` to support `@import` statements",
    "css": "@media theme(inline) {\n  @theme {\n    --color-tomato: #e10c04;\n    --color-potato: #ac855b;\n    --color-primary: var(--primary);\n  }\n}\n\n@tailwind utilities;",
    "candidates": [
      "bg-tomato",
      "bg-potato",
      "bg-primary"
    ]
  },
  {
    "kind": "full-css",
    "group": "core-compile",
    "name": "index: `inline` and `reference` can be used together",
    "css": "@theme reference inline {\n  --color-tomato: #e10c04;\n  --color-potato: #ac855b;\n  --color-primary: var(--primary);\n}\n\n@tailwind utilities;",
    "candidates": [
      "bg-tomato",
      "bg-potato",
      "bg-primary"
    ]
  },
  {
    "kind": "full-css",
    "group": "core-compile",
    "name": "index: `inline` and `reference` can be used together in `media(…)`",
    "css": "@media theme(reference inline) {\n  @theme {\n    --color-tomato: #e10c04;\n    --color-potato: #ac855b;\n    --color-primary: var(--primary);\n  }\n}\n\n@tailwind utilities;",
    "candidates": [
      "bg-tomato",
      "bg-potato",
      "bg-primary"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: `default` theme values can be overridden by regular theme values`",
    "css": "@theme {\n  --color-potato: #ac855b;\n}\n@theme default {\n  --color-potato: #efb46b;\n}\n\n@tailwind utilities;",
    "candidates": [
      "bg-potato"
    ]
  },
  {
    "kind": "full-css",
    "group": "core-compile",
    "name": "index: `default` and `inline` can be used together",
    "css": "@theme default inline {\n  --color-potato: #efb46b;\n}\n\n@tailwind utilities;",
    "candidates": [
      "bg-potato"
    ]
  },
  {
    "kind": "full-css",
    "group": "core-compile",
    "name": "index: `default` and `reference` can be used together",
    "css": "@theme default reference {\n  --color-potato: #efb46b;\n}\n\n@tailwind utilities;",
    "candidates": [
      "bg-potato"
    ]
  },
  {
    "kind": "full-css",
    "group": "core-compile",
    "name": "index: `default`, `inline`, and `reference` can be used together",
    "css": "@theme default reference inline {\n  --color-potato: #efb46b;\n}\n\n@tailwind utilities;",
    "candidates": [
      "bg-potato"
    ]
  },
  {
    "kind": "full-css",
    "group": "core-compile",
    "name": "index: `default` can be used in `media(…)`",
    "css": "@media theme() {\n  @theme {\n    --color-potato: #ac855b;\n  }\n}\n@media theme(default) {\n  @theme {\n    --color-potato: #efb46b;\n    --color-tomato: tomato;\n  }\n}\n\n@tailwind utilities;",
    "candidates": [
      "bg-potato",
      "bg-tomato"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-custom-variant",
    "name": "index: built-in variants can be overridden while keeping their order",
    "css": "@custom-variant dark (&:is([data-theme='dark'] *));\n@layer utilities {\n  @tailwind utilities;\n}",
    "candidates": [
      "rtl:flex",
      "dark:flex",
      "starting:flex"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-custom-variant",
    "name": "index: at-rule-only variants cannot be used with compound variants",
    "css": "@custom-variant foo (@media foo);\n\n@layer utilities {\n  @tailwind utilities;\n}",
    "candidates": [
      "foo:flex",
      "group-foo:flex",
      "peer-foo:flex",
      "has-foo:flex",
      "not-foo:flex"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-custom-variant",
    "name": "index: @custom-variant can reuse existing @variant in the definition",
    "css": "@custom-variant hocus {\n  @variant hover {\n    @variant focus {\n      @slot;\n    }\n  }\n}\n\n@tailwind utilities;",
    "candidates": [
      "hocus:flex"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-custom-variant",
    "name": "index: @custom-variant can reuse @custom-variant that is defined later",
    "css": "@custom-variant hocus {\n  @variant custom-hover {\n    @variant focus {\n      @slot;\n    }\n  }\n}\n\n@custom-variant custom-hover (&:hover);\n\n@tailwind utilities;",
    "candidates": [
      "hocus:flex"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-custom-variant",
    "name": "index: @custom-variant can reuse existing @variant that is overwritten later",
    "css": "@custom-variant hocus {\n  @variant hover {\n    @variant focus {\n      @slot;\n    }\n  }\n}\n\n@custom-variant hover (&:hover);\n\n@tailwind utilities;",
    "candidates": [
      "hocus:flex"
    ]
  },
  {
    "kind": "expect-error",
    "group": "at-custom-variant",
    "name": "index: @custom-variant cannot use @variant that eventually results in a circular dependency",
    "css": "@custom-variant custom-variant {\n  @variant foo {\n    @slot;\n  }\n}\n\n@custom-variant foo {\n  @variant hover {\n    @variant bar {\n      @slot;\n    }\n  }\n}\n\n@custom-variant bar {\n  @variant focus {\n    @variant baz {\n      @slot;\n    }\n  }\n}\n\n@custom-variant baz {\n  @variant active {\n    @variant foo {\n      @slot;\n    }\n  }\n}\n\n@tailwind utilities;",
    "candidates": [
      "foo:flex"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-custom-variant",
    "name": "index: @custom-variant setup that results in a circular dependency error can be solved",
    "css": "@custom-variant foo {\n  @variant hover {\n    @variant bar {\n      @slot;\n    }\n  }\n}\n\n@custom-variant bar {\n  @variant focus {\n    @variant baz {\n      @slot;\n    }\n  }\n}\n\n@custom-variant baz {\n  @variant active {\n    @variant foo {\n      @slot;\n    }\n  }\n}\n\n/* Break the circle */\n@custom-variant foo ([data-broken-circle] &);\n\n@tailwind utilities;",
    "candidates": [
      "baz:flex"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-custom-variant",
    "name": "index: should convert legacy body-less `@variant` as a `@custom-variant`",
    "css": "@variant hocus (&:hover, &:focus);\n@tailwind utilities;",
    "candidates": [
      "hocus:underline"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-custom-variant",
    "name": "index: should convert legacy `@variant` with `@slot` as a `@custom-variant`",
    "css": "@variant hocus {\n  &:hover {\n    @slot;\n  }\n\n  &:focus {\n    @slot;\n  }\n}\n@tailwind utilities;",
    "candidates": [
      "hocus:underline"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-variant",
    "name": "index: should be possible to use `@variant` in your CSS",
    "css": ".btn {\n  background: black;\n\n  @variant dark {\n    background: white;\n  }\n}\n\n@variant hover {\n  @variant landscape {\n    .btn2 {\n      color: red;\n    }\n  }\n}\n\n@variant hover {\n  .foo {\n    color: red;\n  }\n  @variant landscape {\n    .bar {\n      color: blue;\n    }\n  }\n  .baz {\n    @variant portrait {\n      color: green;\n    }\n  }\n}\n\n@media something {\n  @variant landscape {\n    @page {\n      color: red;\n    }\n  }\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "at-custom-variant",
    "name": "index: should be possible to use `@variant` in your CSS with a `@custom-variant` that is defined later",
    "css": ".btn {\n  background: black;\n\n  @variant hocus {\n    background: white;\n  }\n}\n\n@custom-variant hocus (&:hover, &:focus);",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "at-variant",
    "name": "index: should be possible to use nested `@variant` rules",
    "css": ".btn {\n  background: black;\n\n  @variant disabled {\n    @variant focus {\n      background: white;\n    }\n  }\n}\n@tailwind utilities;",
    "candidates": [
      "disabled:focus:underline"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-variant",
    "name": "index: should be possible to use `@variant` with a funky looking variants",
    "css": "@theme inline reference {\n  --container-md: 768px;\n}\n\n.btn {\n  background: black;\n\n  @variant @md {\n    @variant [&.foo] {\n      background: white;\n    }\n  }\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "polyfills",
    "name": "index: creates an inlined variable version of the color-mix(…) usages",
    "css": "@theme {\n  --color-red-500: oklch(63.7% 0.237 25.331);\n}\n@tailwind utilities;",
    "candidates": [
      "text-red-500/50"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: creates an inlined variable version of the color-mix(…) usages when it resolves to a var(…) containing another theme variable",
    "css": "@theme {\n  --color-red: var(--color-red-500);\n  --color-red-500: oklch(63.7% 0.237 25.331);\n}\n@tailwind utilities;",
    "candidates": [
      "text-red/50"
    ]
  },
  {
    "kind": "full-css",
    "group": "core-compile",
    "name": "index: works for color values in the first and second position",
    "css": "@theme {\n  --color-red-500: oklch(63.7% 0.237 25.331);\n  --color-orange-500: oklch(70.5% 0.213 47.604);\n}\n@tailwind utilities;\n.mixed {\n  color: color-mix(in lch, var(--color-red-500) 50%, var(--color-orange-500));\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "polyfills",
    "name": "index: works for nested `color-mix(…)` calls",
    "css": "@theme {\n  --color-red-500: oklch(63.7% 0.237 25.331);\n}\n@tailwind utilities;\n.stacked {\n  color: color-mix(\n    in lch,\n    color-mix(in lch, var(--color-red-500) 50%, transparent) 50%,\n    transparent\n  );\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "polyfills",
    "name": "index: works with multiple `color-mix(…)` functions in one declaration",
    "css": "@theme {\n  --color-red-500: oklch(63.7% 0.237 25.331);\n  --color-orange-500: oklch(70.5% 0.213 47.604);\n}\n@tailwind utilities;\n.gradient {\n  background: linear-gradient(\n    90deg,\n    color-mix(in oklab, var(--color-red-500) 50%, transparent) 0%,\n    color-mix(in oklab, var(--color-orange-500) 50%, transparent) 0%,\n    100%\n  );\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "core-compile",
    "name": "index: works with no spaces after the `var(…)`",
    "css": "@theme {\n  --color-red-500: oklch(63.7% 0.237 25.331);\n}\n@tailwind utilities;\n.text-red-500\\/50 {\n  color: color-mix(in oklab,var(--color-red-500)50%,transparent);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: uses the first color value as the fallback when the `color-mix(…)` function contains non-theme variables",
    "css": "@theme {\n  --color-red-500: oklch(63.7% 0.237 25.331);\n}\n@tailwind utilities;",
    "candidates": [
      "text-(--my-color)/50",
      "text-red-500/(--my-opacity)",
      "text-(--my-color)/(--my-opacity)"
    ]
  },
  {
    "kind": "full-css",
    "group": "polyfills",
    "name": "index: uses the first color value as the fallback when the `color-mix(…)` function contains currentcolor",
    "css": "@tailwind utilities;",
    "candidates": [
      "text-current/50"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: uses the first color value as the fallback when the `color-mix(…)` function contains theme variables that resolves to other variables",
    "css": "@tailwind utilities;\n@theme {\n  --color-red: var(--my-red);\n}",
    "candidates": [
      "text-red/50"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: uses the first color value of the inner most `color-mix(…)` function as the fallback when nested `color-mix(…)` function all contain non-theme variables",
    "css": "@tailwind utilities;\n.stacked {\n  color: color-mix(\n    in oklab,\n    color-mix(in oklab, var(--my-color) var(--my-inner-opacity), transparent)\n      var(--my-outer-opacity),\n    transparent\n  );\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "polyfills",
    "name": "index: does not create a fallback when all color values are statically analyzable (lightningcss will flatten this)",
    "css": "@theme inline {\n  --color-red-500: oklch(63.7% 0.237 25.331);\n}\n@tailwind utilities;",
    "candidates": [
      "text-red-500/50"
    ]
  },
  {
    "kind": "full-css",
    "group": "core-compile",
    "name": "index: also replaces eventual variables in opacity values",
    "css": "@theme {\n  --my-half: 50%;\n  --color-red-500: oklch(63.7% 0.237 25.331);\n}\n@tailwind utilities;",
    "candidates": [
      "text-red-500/(--my-half)"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-theme",
    "name": "index: does not delete theme variables from the output",
    "css": "@layer theme {\n  @theme {\n    --color-red-500: red;\n    --shadow-xl: 0 6px 18px 4px color-mix(in oklab, var(--color-red-500) 25%, transparent);\n    --opacity-disabled: 50%;\n  }\n}\n@tailwind utilities;",
    "candidates": [
      "text-red-500",
      "shadow-xl",
      "opacity-disabled"
    ]
  },
  {
    "kind": "full-css",
    "group": "polyfills",
    "name": "index: emits fallbacks",
    "css": "@tailwind utilities;\n\n@property --no-inherit-no-value {\n  syntax: '*';\n  inherits: false;\n}\n@property --no-inherit-value {\n  syntax: '*';\n  inherits: false;\n  initial-value: red;\n}\n@property --inherit-no-value {\n  syntax: '*';\n  inherits: true;\n}\n@property --inherit-value {\n  syntax: '*';\n  inherits: true;\n  initial-value: red;\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "polyfills",
    "name": "index: emitting fallbacks can be disabled (necessary for CSS modules)",
    "css": "@tailwind utilities;\n\n@property --no-inherit-no-value {\n  syntax: '*';\n  inherits: false;\n}\n@property --no-inherit-value {\n  syntax: '*';\n  inherits: false;\n  initial-value: red;\n}\n@property --inherit-no-value {\n  syntax: '*';\n  inherits: true;\n}\n@property --inherit-value {\n  syntax: '*';\n  inherits: true;\n  initial-value: red;\n}",
    "candidates": [],
    "polyfills": 0
  },
  {
    "kind": "full-css",
    "group": "fn-alpha",
    "name": "css-functions: --alpha(…)",
    "css": ".foo {\n  margin: --alpha(red / 50%);\n}",
    "candidates": []
  },
  {
    "kind": "expect-error",
    "group": "fn-alpha",
    "name": "css-functions: --alpha(…) errors when no arguments are used",
    "css": ".foo {\n  margin: --alpha();\n}",
    "candidates": []
  },
  {
    "kind": "expect-error",
    "group": "fn-alpha",
    "name": "css-functions: --alpha(…) errors when alpha value is missing",
    "css": ".foo {\n  margin: --alpha(red);\n}",
    "candidates": []
  },
  {
    "kind": "expect-error",
    "group": "fn-alpha",
    "name": "css-functions: --alpha(…) errors multiple arguments are used",
    "css": ".foo {\n  margin: --alpha(red / 50%, blue);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-spacing",
    "name": "css-functions: --spacing(…)",
    "css": "@theme {\n  --spacing: 0.25rem;\n}\n\n.foo {\n  margin: --spacing(4);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-spacing",
    "name": "css-functions: --spacing(…) with inline `@theme` value",
    "css": "@theme inline {\n  --spacing: 0.25rem;\n}\n\n.foo {\n  margin: --spacing(4);\n}",
    "candidates": []
  },
  {
    "kind": "expect-error",
    "group": "fn-spacing",
    "name": "css-functions: --spacing(…) relies on `--spacing` to be defined",
    "css": ".foo {\n  margin: --spacing(4);\n}",
    "candidates": []
  },
  {
    "kind": "expect-error",
    "group": "fn-spacing",
    "name": "css-functions: --spacing(…) requires a single value",
    "css": "@theme {\n  --spacing: 0.25rem;\n}\n\n.foo {\n  margin: --spacing();\n}",
    "candidates": []
  },
  {
    "kind": "expect-error",
    "group": "fn-spacing",
    "name": "css-functions: --spacing(…) does not have multiple arguments",
    "css": ".foo {\n  margin: --spacing(4, 5, 6);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-dash-theme",
    "name": "css-functions: --theme(--color-red-500)",
    "css": "@theme {\n  --color-red-500: #f00;\n}\n.red {\n  color: --theme(--color-red-500);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-dash-theme",
    "name": "css-functions: --theme(--color-red-500 inline)",
    "css": "@theme {\n  --color-red-500: #f00;\n}\n.red {\n  color: --theme(--color-red-500 inline);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-dash-theme",
    "name": "css-functions: --theme(--color-red-500/50)",
    "css": "@theme {\n  --color-red-500: #f00;\n}\n.red {\n  color: --theme(--color-red-500/0.5);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-dash-theme",
    "name": "css-functions: --theme(--color-red-500/50 inline)",
    "css": "@theme {\n  --color-red-500: #f00;\n}\n.red {\n  color: --theme(--color-red-500/50 inline);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-dash-theme",
    "name": "css-functions: --theme(…) injects the fallback when the value it refers is set to a `--theme(…)` function with the fallback `initial`",
    "css": "@theme prefix(tw) {\n  --default-font-family: --theme(--font-family, initial);\n}\n.red {\n  font-family: --theme(--default-font-family, Potato Sans, sans-serif);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-dash-theme",
    "name": "css-functions: --theme(…) injects the fallback when the value it refers is set to a `--theme(…)` function with the fallback `initial` in @reference mode",
    "css": "@theme reference prefix(tw) {\n  --default-font-family: --theme(--font-family, initial);\n}\n.red {\n  font-family: --theme(--default-font-family, Potato Sans, sans-serif);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-dash-theme",
    "name": "css-functions: --theme(…) resolves with the fallback when the value it refers is set to a `--theme(… inline)` function with the fallback `initial`",
    "css": "@theme prefix(tw) {\n  --default-font-family: --theme(--font-family inline, initial);\n}\n.red {\n  font-family: --theme(--default-font-family inline, Potato Sans, sans-serif);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-dash-theme",
    "name": "css-functions: --theme(…) resolves with the fallback when the value it refers is set to a `--theme(… inline)` function with the fallback `initial` in @reference mode",
    "css": "@theme reference prefix(tw) {\n  --default-font-family: --theme(--font-family inline, initial);\n}\n.red {\n  font-family: --theme(--default-font-family inline, Potato Sans, sans-serif);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-dash-theme",
    "name": "css-functions: --theme(…) does not inject the fallback if the fallback is `initial`",
    "css": "@theme prefix(tw) {\n  --font-sans:\n    ui-sans-serif, system-ui, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji',\n    'Segoe UI Symbol', 'Noto Color Emoji';\n  --default-font-family: --theme(--font-sans, initial);\n}\n@layer base {\n  html {\n    font-family: --theme(--default-font-family, sans-serif);\n  }\n}\n@tailwind utilities;",
    "candidates": [
      "tw:font-sans"
    ]
  },
  {
    "kind": "full-css",
    "group": "fn-dash-theme",
    "name": "css-functions: --theme(…) forces the value to be retrieved as inline when used inside an at-rule",
    "css": "@theme {\n  --breakpoint-md: 48rem;\n  --breakpoint-lg: 64rem;\n}\n@custom-media --md (width >= --theme(--breakpoint-md));\n@media (--md) {\n  .blue {\n    color: blue;\n  }\n}\n@media (width >= --theme(--breakpoint-lg)) {\n  .red {\n    color: red;\n  }\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: theme(colors.red.500)",
    "css": "@theme {\n  --color-red-500: #f00;\n}\n.red {\n  color: theme(colors.red.500);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: theme('colors.red.500')",
    "css": "@theme {\n  --color-red-500: #f00;\n}\n.red {\n  color: theme('colors.red.500');\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: theme(colors[red]500)",
    "css": "@theme {\n  --color-red-500: #f00;\n}\n.red {\n  color: theme(colors[red]500);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: theme(colors[red].500)",
    "css": "@theme {\n  --color-red-500: #f00;\n}\n.red {\n  color: theme(colors[red].500);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: theme(colors[red][500])",
    "css": "@theme {\n  --color-red-500: #f00;\n}\n.red {\n  color: theme(colors[red][500]);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: theme(colors[red].[500])",
    "css": "@theme {\n  --color-red-500: #f00;\n}\n.red {\n  color: theme(colors[red].[500]);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: theme(colors.red.500/75%)",
    "css": "@theme {\n  --color-red-500: #f00;\n}\n.red {\n  color: theme(colors.red.500/75%);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: theme(colors.red.500 / 75%)",
    "css": "@theme {\n  --color-red-500: #f00;\n}\n.red {\n  color: theme(colors.red.500 / 75%);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: theme('colors.red.500 / 75%')",
    "css": "@theme {\n  --color-red-500: #f00;\n}\n.red {\n  color: theme('colors.red.500 / 75%');\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: theme(colors.red.500/var(--opacity))",
    "css": "@theme {\n  --color-red-500: #f00;\n}\n.red {\n  color: theme(colors.red.500/var(--opacity));\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: theme(colors.red.500/var(--opacity,50%))",
    "css": "@theme {\n  --color-red-500: #f00;\n}\n.red {\n  /* prettier-ignore */\n  color: theme(colors.red.500/var(--opacity,50%));\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: theme(spacing.12)",
    "css": "@theme {\n  --spacing-12: 3rem;\n}\n.space-on-the-left {\n  margin-left: theme(spacing.12);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: theme(spacing[2.5])",
    "css": "@theme {\n  --spacing-2_5: 0.625rem;\n}\n.space-on-the-left {\n  margin-left: theme(spacing[2.5]);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: calc(100vh - theme(spacing[2.5]))",
    "css": "@theme {\n  --spacing-2_5: 0.625rem;\n}\n.space-on-the-left {\n  margin-left: calc(100vh - theme(spacing[2.5]));\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: theme(borderRadius.lg)",
    "css": "@theme {\n  --radius-lg: 0.5rem;\n}\n.radius {\n  border-radius: theme(borderRadius.lg);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: theme(blur.DEFAULT)",
    "css": "@theme {\n  --blur: 8px;\n}\n.default-blur {\n  filter: blur(theme(blur.DEFAULT));\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: theme(fontSize.xs[1].lineHeight)",
    "css": "@theme {\n  --text-xs: 1337.75rem;\n  --text-xs--line-height: 1337rem;\n}\n.text {\n  font-size: theme(fontSize.xs);\n  line-height: theme(fontSize.xs[1].lineHeight);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: theme(fontFamily.sans) (css)",
    "css": "@theme default reference {\n  --font-family-sans:\n    ui-sans-serif, system-ui, sans-serif, Apple Color Emoji, Segoe UI Emoji,\n    Segoe UI Symbol, Noto Color Emoji;\n}\n.fam {\n  font-family: theme(fontFamily.sans);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: theme(colors.red.unknown / 50%, #f00)",
    "css": ".red {\n  color: theme(colors.red.unknown / 50%, #f00);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: theme(colors.red.unknown / 75%, theme(colors.red.500 / 25%))",
    "css": "@theme {\n  --color-red-500: #f00;\n}\n.red {\n  color: theme(colors.red.unknown / 75%, theme(colors.red.500 / 25%));\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: theme(fontFamily.unknown, Helvetica Neue, Helvetica, sans-serif)",
    "css": ".fam {\n  font-family: theme(fontFamily.unknown, Helvetica Neue, Helvetica, sans-serif);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: theme(\\n\\tfontFamily.unknown,\\n\\tHelvetica Neue,\\n\\tHelvetica,\\n\\tsans-serif\\n)",
    "css": ".fam {\n  font-family: theme(\n    fontFamily.unknown,\n    Helvetica Neue,\n    Helvetica,\n    sans-serif\n  );\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: can references theme inside @theme",
    "css": "@theme {\n  --color-red-500: #f00;\n  --color-foo: theme(colors.red.500);\n}\n.red {\n  color: theme(colors.foo);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: can references theme inside @theme and stacking opacity",
    "css": "@theme {\n  --color-red-500: #f00;\n  --color-foo: theme(colors.red.500 / 50%);\n}\n.red {\n  color: theme(colors.foo / 50%);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: theme(--color-red-500)",
    "css": "@theme {\n  --color-red-500: #f00;\n}\n.red {\n  color: theme(--color-red-500);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: theme(--color-red-500 / 50%)",
    "css": "@theme {\n  --color-red-500: #f00;\n}\n.red {\n  color: theme(--color-red-500 / 50%);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: theme(\"--color-red-500\")",
    "css": "@theme {\n  --color-red-500: #f00;\n}\n.red {\n  color: theme(--color-red-500);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: theme(blur.DEFAULT) [2]",
    "css": "@theme {\n  --blur: 8px;\n}\n.blur {\n  filter: blur(theme(blur));\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: sm:[--color:theme(colors.red[500])]",
    "css": "@tailwind utilities;\n@theme {\n  --breakpoint-sm: 40rem;\n  --color-red-500: #f00;\n}",
    "candidates": [
      "sm:[--color:theme(colors.red[500])]"
    ]
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: values that don't exist don't produce candidates",
    "css": "@tailwind utilities;\n@theme reference {\n  --radius-sm: 2rem;\n}",
    "candidates": [
      "rounded-[theme(--radius-sm)]",
      "rounded-[theme(i.do.not.exist)]",
      "rounded-[theme(--i-do-not-exist)]"
    ]
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: values that don't exist don't produce candidates (#2)",
    "css": "@tailwind utilities;\n@theme reference {\n  --radius-sm: 2rem;\n}",
    "candidates": [
      "rounded-[theme(i.do.not.exist)]",
      "rounded-[theme(--i-do-not-exist)]"
    ]
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: @media (min-width:theme(breakpoint.md)) and (max-width: theme(--breakpoint-lg))",
    "css": "@theme {\n  --breakpoint-md: 48rem;\n  --breakpoint-lg: 64rem;\n}\n/* prettier-ignore */\n@media (min-width:theme(breakpoint.md)) and (max-width: theme(--breakpoint-lg)) {\n  .red {\n    color: red;\n  }\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: @media (width >= theme(breakpoint.md)) and (width<theme(--breakpoint-lg))",
    "css": "@theme {\n  --breakpoint-md: 48rem;\n  --breakpoint-lg: 64rem;\n}\n@media (width >= theme(breakpoint.md)) and (width<theme(--breakpoint-lg)) {\n  .red {\n    color: red;\n  }\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: @custom-media --my-media (min-width: theme(breakpoint.md))",
    "css": "@theme {\n  --breakpoint-md: 48rem;\n}\n@custom-media --my-media (min-width: theme(breakpoint.md));\n@media (--my-media) {\n  .red {\n    color: red;\n  }\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: @container (width > theme(breakpoint.md))",
    "css": "@theme {\n  --breakpoint-md: 48rem;\n}\n@container (width > theme(breakpoint.md)) {\n  .red {\n    color: red;\n  }\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: @supports (text-stroke: theme(--font-size-xs))",
    "css": "@theme {\n  --font-size-xs: 0.75rem;\n}\n@supports (text-stroke: theme(--font-size-xs)) {\n  .red {\n    color: red;\n  }\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: resolves paths ending with a 1",
    "css": "@theme {\n  --spacing-1: 0.25rem;\n}\n\n.foo {\n  margin: theme(spacing.1);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "fn-legacy-theme",
    "name": "css-functions: upgrades to a full JS compat theme lookup if a value can not be mapped to a CSS variable",
    "css": ".semi {\n  font-weight: theme(fontWeight.semibold);\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "prefix",
    "name": "prefix: utilities must be prefixed (positive)",
    "css": "@theme reference prefix(tw);\n@tailwind utilities;\n@utility custom {\n  color: red;\n}",
    "candidates": [
      "tw:underline",
      "tw:hover:line-through",
      "tw:custom",
      "tw:group-hover:flex",
      "tw:peer-hover:flex"
    ]
  },
  {
    "kind": "full-css",
    "group": "prefix",
    "name": "prefix: non-prefixed utilities are ignored",
    "css": "@theme reference prefix(tw);\n@tailwind utilities;\n@utility custom {\n  color: red;\n}",
    "candidates": [
      "underline",
      "hover:line-through",
      "custom"
    ]
  },
  {
    "kind": "full-css",
    "group": "prefix",
    "name": "prefix: utilities used in @apply must be prefixed",
    "css": "@theme reference prefix(tw);\n.my-underline {\n  @apply tw:underline;\n}",
    "candidates": []
  },
  {
    "kind": "expect-error",
    "group": "prefix",
    "name": "prefix: unprefixed utility in @apply causes error",
    "css": "@theme reference prefix(tw);\n.my-underline {\n  @apply underline;\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "prefix",
    "name": "prefix: CSS variables output by theme are prefixed",
    "css": "@theme prefix(tw) {\n  --color-red: #f00;\n  --color-green: #0f0;\n  --breakpoint-sm: 640px;\n}\n@tailwind utilities;",
    "candidates": [
      "tw:text-red"
    ]
  },
  {
    "kind": "full-css",
    "group": "prefix",
    "name": "prefix: CSS theme() functions do not use prefix",
    "css": "@theme prefix(tw) {\n  --color-red: #f00;\n  --color-green: #0f0;\n  --breakpoint-sm: 640px;\n}\n@tailwind utilities;",
    "candidates": [
      "tw:[color:theme(--color-red)]",
      "tw:text-[theme(--color-red)]"
    ]
  },
  {
    "kind": "full-css",
    "group": "prefix",
    "name": "prefix: prefixed variable name in theme() does not match",
    "css": "@theme reference prefix(tw) {\n  --color-red: #f00;\n}\n@tailwind utilities;",
    "candidates": [
      "tw:[color:theme(--tw-color-red)]",
      "tw:text-[theme(--tw-color-red)]"
    ]
  },
  {
    "kind": "full-css",
    "group": "prefix",
    "name": "prefix: configured via @import 'tailwindcss' prefix(tw)",
    "css": "@import \"tailwindcss/theme.css\" theme(reference prefix(tw));\n@tailwind utilities;\n@utility custom {\n  color: red;\n}",
    "candidates": [
      "tw:underline",
      "tw:bg-blue-500",
      "tw:hover:line-through",
      "tw:custom",
      "flex",
      "bg-blue-500"
    ]
  },
  {
    "kind": "full-css",
    "group": "prefix",
    "name": "prefix: configured via @import 'tailwindcss/utilities.css' + @theme prefix(tw)",
    "css": "@import \"tailwindcss/theme.css\" prefix(tw);\n@tailwind utilities;",
    "candidates": [
      "tw:bg-blue-500",
      "tw:p-4",
      "bg-blue-500",
      "p-4"
    ]
  },
  {
    "kind": "expect-error",
    "group": "prefix",
    "name": "prefix: must be lowercase ASCII letters only",
    "css": "@theme reference prefix(__);",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "prefix",
    "name": "prefix: candidate matching prefix does not crash",
    "css": "@theme reference prefix(tomato);\n@tailwind utilities;",
    "candidates": [
      "tomato",
      "tomato:flex"
    ]
  },
  {
    "kind": "full-css",
    "group": "important",
    "name": "important: utilities wrapped in a selector (#app)",
    "css": "#app {\n  @tailwind utilities;\n}",
    "candidates": [
      "underline",
      "hover:line-through"
    ]
  },
  {
    "kind": "full-css",
    "group": "important",
    "name": "important: @import 'tailwindcss/utilities.css' important",
    "css": "@import \"tailwindcss/utilities.css\" important;",
    "candidates": [
      "underline",
      "hover:line-through"
    ]
  },
  {
    "kind": "full-css",
    "group": "important",
    "name": "important: @media important wrapping selector + @tailwind utilities",
    "css": "@media important {\n  #app {\n    @tailwind utilities;\n  }\n}",
    "candidates": [
      "underline",
      "hover:line-through"
    ]
  },
  {
    "kind": "full-css",
    "group": "important",
    "name": "important: variables in utilities (! modifier on ease-out and z-10)",
    "css": "@theme {\n  --ease-out: cubic-bezier(0, 0, 0.2, 1);\n}\n@tailwind utilities;",
    "candidates": [
      "ease-out!",
      "z-10!"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-import",
    "name": "at-import: can resolve relative @import",
    "files": {
      "foo/bar.css": ".foo {\n  color: red;\n}"
    },
    "css": "@import \"./foo/bar.css\";",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "at-import",
    "name": "at-import: can recursively resolve relative @imports",
    "files": {
      "foo/bar.css": "@import \"./bar/baz.css\";",
      "foo/bar/baz.css": ".baz {\n  color: blue;\n}"
    },
    "css": "@import \"./foo/bar.css\";",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "at-import",
    "name": "at-import: url() imports are passed through",
    "css": "@import url(\"example.css\");",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "at-import",
    "name": "at-import: @import with media query (print)",
    "files": {
      "example.css": "a {\n  color: red;\n}"
    },
    "css": "@import \"./example.css\" print;",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "at-import",
    "name": "at-import: @import with supports(...)",
    "files": {
      "example.css": "a {\n  color: red;\n}"
    },
    "css": "@import \"./example.css\" supports(display: flex);",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "at-import",
    "name": "at-import: @import with layer(components)",
    "files": {
      "example.css": "a {\n  color: red;\n}"
    },
    "css": "@import \"./example.css\" layer(components);",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "at-import",
    "name": "at-import: @import 'tailwindcss/theme.css' without layer() does not double-wrap",
    "css": "@import \"tailwindcss/theme.css\";\n@import \"tailwindcss/utilities.css\";",
    "candidates": [
      "flex",
      "bg-blue-500"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-import",
    "name": "at-import: @import 'tailwindcss/theme.css' layer(theme) does not double-wrap",
    "css": "@layer theme, utilities;\n@import \"tailwindcss/theme.css\" layer(theme);\n@import \"tailwindcss/utilities.css\" layer(utilities);",
    "candidates": [
      "flex",
      "bg-blue-500"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-reference",
    "name": "at-reference: @reference suppresses regular rules but enables @apply and @theme",
    "files": {
      "ref.css": "@theme {\n  --color-brand: #123456;\n}\n@tailwind utilities;\n.should-not-appear {\n  color: green;\n}"
    },
    "css": "@reference \"./ref.css\";\n.card {\n  @apply flex bg-brand;\n}",
    "candidates": [
      "p-4"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-reference",
    "name": "at-reference: @reference 'tailwindcss' enables @apply without emitting utilities or preflight",
    "css": "@reference \"tailwindcss\";\n.btn {\n  @apply inline-flex items-center px-4 py-2 bg-blue-500 text-white rounded-md;\n}",
    "candidates": [
      "p-10",
      "m-4"
    ]
  },
  {
    "kind": "sort-order",
    "group": "sorting",
    "name": "sort: py-3 p-1 px-3 -> p-1 px-3 py-3",
    "css": "@theme {\n  --spacing-1: 0.25rem;\n  --spacing-3: 0.75rem;\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "py-3",
      "p-1",
      "px-3"
    ]
  },
  {
    "kind": "sort-order",
    "group": "sorting",
    "name": "sort: variants and stacked variants",
    "css": "@theme {\n  --spacing-1: 0.25rem;\n  --spacing-3: 0.75rem;\n}\n@tailwind utilities;",
    "candidates": [
      "px-3",
      "focus:hover:p-3",
      "hover:p-1",
      "py-3"
    ]
  },
  {
    "kind": "sort-order",
    "group": "sorting",
    "name": "sort: important utilities sort consistently",
    "css": "@theme {\n  --spacing-1: 0.25rem;\n  --spacing-3: 0.75rem;\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "px-3",
      "py-4!",
      "p-1"
    ]
  },
  {
    "kind": "sort-order",
    "group": "sorting",
    "name": "sort: deterministic across class list permutations",
    "css": "@theme {\n  --spacing-1: 0.25rem;\n  --spacing-3: 0.75rem;\n  --color-red-500: red;\n  --color-blue-500: blue;\n}\n@tailwind utilities;",
    "candidates": [
      "px-3",
      "p-1",
      "py-3",
      "bg-red-500",
      "bg-blue-500"
    ]
  },
  {
    "kind": "sort-order",
    "group": "sorting",
    "name": "sort: arbitrary properties sort deterministically",
    "css": "@tailwind utilities;",
    "candidates": [
      "[--fg:#fff]",
      "[--bg_hover:#000]",
      "[--bg:#111]"
    ]
  },
  {
    "kind": "full-css",
    "group": "at-source",
    "name": "at-source: inline with brace expansion and negation",
    "css": "@theme {\n  --spacing: 0.25rem;\n  --color-red-100: #fee2e2;\n  --color-red-200: #fecaca;\n  --color-red-300: #fca5a5;\n}\n@tailwind utilities;\n@source inline(\"{hover:,}bg-red-{100..300..100}\");\n@source not inline(\"bg-red-200\");",
    "candidates": []
  }
],
};

export default suite;
