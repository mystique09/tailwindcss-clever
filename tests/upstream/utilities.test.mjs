// Replicated from official tailwindlabs/tailwindcss v4.1.18:
// - packages/tailwindcss/src/utilities.test.ts (all built-in utility families, spacing, custom & functional @utility)
// - packages/tailwindcss/src/compat/legacy-utilities.test.ts
// Verified live against official tailwindcss@4.1.18 compile().build() oracle.
// Total test entries: 453 (2548 positive candidates, 3628 negative candidates).

export const suite = {
  id: "utilities",
  title: "Upstream Tailwind CSS v4.1.18 Utilities & Compat",
  tests: [
  {
    "kind": "utility-batch",
    "group": "accessibility",
    "name": "sr-only",
    "css": "@tailwind utilities;",
    "candidates": [
      "sr-only"
    ],
    "invalidCandidates": [
      "-sr-only",
      "sr-only-[var(--value)]",
      "sr-only/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "accessibility",
    "name": "not-sr-only",
    "css": "@tailwind utilities;",
    "candidates": [
      "not-sr-only"
    ],
    "invalidCandidates": [
      "-not-sr-only",
      "not-sr-only-[var(--value)]",
      "not-sr-only/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "pointer-events",
    "css": "@tailwind utilities;",
    "candidates": [
      "pointer-events-none",
      "pointer-events-auto"
    ],
    "invalidCandidates": [
      "-pointer-events-none",
      "-pointer-events-auto",
      "pointer-events-[var(--value)]",
      "pointer-events-none/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "visibility",
    "css": "@tailwind utilities;",
    "candidates": [
      "visible",
      "invisible",
      "collapse"
    ],
    "invalidCandidates": [
      "-visible",
      "-invisible",
      "-collapse",
      "visible/foo",
      "invisible/foo",
      "collapse/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "position",
    "css": "@tailwind utilities;",
    "candidates": [
      "static",
      "fixed",
      "absolute",
      "relative",
      "sticky"
    ],
    "invalidCandidates": [
      "-static",
      "-fixed",
      "-absolute",
      "-relative",
      "-sticky",
      "static/foo",
      "fixed/foo",
      "absolute/foo",
      "relative/foo",
      "sticky/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "inset (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n  --inset-shadow-sm: inset 0 1px 1px rgb(0 0 0 / 0.05);\n  --inset-shadowned: 1940px;\n}\n@tailwind utilities;",
    "candidates": [
      "inset-auto",
      "inset-shadow-sm",
      "inset-shadowned",
      "-inset-full",
      "inset-full",
      "inset-3/4",
      "inset-4",
      "-inset-4",
      "inset-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "inset (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "inset",
      "inset--1",
      "inset--1/2",
      "inset--1/-2",
      "inset-1/-2",
      "inset-auto/foo",
      "-inset-full/foo",
      "inset-full/foo",
      "inset-3/4/foo",
      "inset-4/foo",
      "-inset-4/foo",
      "inset-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "inset-x (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n  --inset-shadowned: 1940px;\n}\n@tailwind utilities;",
    "candidates": [
      "inset-x-shadowned",
      "inset-x-auto",
      "inset-x-full",
      "-inset-x-full",
      "inset-x-3/4",
      "inset-x-4",
      "-inset-x-4",
      "inset-x-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "inset-x (#2)",
    "css": "@theme reference {\n  --spacing-4: 1rem;\n  --inset-shadow-sm: inset 0 1px 1px #0000000d;\n}\n@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "inset-x-shadow-sm",
      "inset-x",
      "inset-x--1",
      "inset-x--1/2",
      "inset-x--1/-2",
      "inset-x-1/-2",
      "inset-x-auto/foo",
      "inset-x-full/foo",
      "-inset-x-full/foo",
      "inset-x-3/4/foo",
      "inset-x-4/foo",
      "-inset-x-4/foo",
      "inset-x-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "inset-y (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n  --inset-shadowned: 1940px;\n}\n@tailwind utilities;",
    "candidates": [
      "inset-y-shadowned",
      "inset-y-auto",
      "inset-y-full",
      "-inset-y-full",
      "inset-y-3/4",
      "inset-y-4",
      "-inset-y-4",
      "inset-y-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "inset-y (#2)",
    "css": "@theme reference {\n  --spacing-4: 1rem;\n  --inset-shadow-sm: inset 0 1px 1px rgb(0 0 0 / 0.05);\n}\n@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "inset-y-shadow-sm",
      "inset-y",
      "inset-y--1",
      "inset-y--1/2",
      "inset-y--1/-2",
      "inset-1/-2",
      "inset-y-auto/foo",
      "inset-y-full/foo",
      "-inset-y-full/foo",
      "inset-y-3/4/foo",
      "inset-y-4/foo",
      "-inset-y-4/foo",
      "inset-y-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "start (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n  --inset-shadowned: 1940px;\n}\n@tailwind utilities;",
    "candidates": [
      "start-shadowned",
      "start-auto",
      "-start-full",
      "start-full",
      "start-3/4",
      "start-4",
      "-start-4",
      "start-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "start (#2)",
    "css": "@theme reference {\n  --spacing-4: 1rem;\n  --inset-shadow-sm: inset 0 1px 1px rgb(0 0 0 / 0.05);\n}\n@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "start-shadow-sm",
      "start",
      "start--1",
      "start--1/2",
      "start--1/-2",
      "start-1/-2",
      "start-auto/foo",
      "-start-full/foo",
      "start-full/foo",
      "start-3/4/foo",
      "start-4/foo",
      "-start-4/foo",
      "start-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "end (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n  --inset-shadowned: 1940px;\n}\n@tailwind utilities;",
    "candidates": [
      "end-shadowned",
      "end-auto",
      "-end-full",
      "end-full",
      "end-3/4",
      "end-4",
      "-end-4",
      "end-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "end (#2)",
    "css": "@theme reference {\n  --spacing-4: 1rem;\n  --inset-shadow-sm: inset 0 1px 1px rgb(0 0 0 / 0.05);\n}\n@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "end-shadow-sm",
      "end",
      "end--1",
      "end--1/2",
      "end--1/-2",
      "end-1/-2",
      "end-auto/foo",
      "-end-full/foo",
      "end-full/foo",
      "end-3/4/foo",
      "end-4/foo",
      "-end-4/foo",
      "end-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "top (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n  --inset-shadowned: 1940px;\n}\n@tailwind utilities;",
    "candidates": [
      "top-shadowned",
      "top-auto",
      "-top-full",
      "top-full",
      "top-3/4",
      "top-4",
      "-top-4",
      "top-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "top (#2)",
    "css": "@theme reference {\n  --spacing-4: 1rem;\n  --inset-shadow-sm: inset 0 1px 1px rgb(0 0 0 / 0.05);\n}\n@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "top-shadow-sm",
      "top",
      "top--1",
      "top--1/2",
      "top--1/-2",
      "top-1/-2",
      "top-auto/foo",
      "-top-full/foo",
      "top-full/foo",
      "top-3/4/foo",
      "top-4/foo",
      "-top-4/foo",
      "top-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "right (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n  --inset-shadowned: 1940px;\n}\n@tailwind utilities;",
    "candidates": [
      "right-shadowned",
      "right-auto",
      "-right-full",
      "right-full",
      "right-3/4",
      "right-4",
      "-right-4",
      "right-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "right (#2)",
    "css": "@theme reference {\n  --spacing-4: 1rem;\n  --inset-shadow-sm: inset 0 1px 1px rgb(0 0 0 / 0.05);\n}\n@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "right-shadow-sm",
      "right",
      "right--1",
      "right--1/2",
      "right--1/-2",
      "right-1/-2",
      "right-auto/foo",
      "-right-full/foo",
      "right-full/foo",
      "right-3/4/foo",
      "right-4/foo",
      "-right-4/foo",
      "right-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "bottom (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n  --inset-shadowned: 1940px;\n}\n@tailwind utilities;",
    "candidates": [
      "bottom-shadowned",
      "bottom-auto",
      "-bottom-full",
      "bottom-full",
      "bottom-3/4",
      "bottom-4",
      "-bottom-4",
      "bottom-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "bottom (#2)",
    "css": "@theme reference {\n  --spacing-4: 1rem;\n  --inset-shadow-sm: inset 0 1px 1px rgb(0 0 0 / 0.05);\n}\n@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "bottom-shadow-sm",
      "bottom",
      "bottom--1",
      "bottom--1/2",
      "bottom--1/-2",
      "bottom-1/-2",
      "bottom-auto/foo",
      "-bottom-full/foo",
      "bottom-full/foo",
      "bottom-3/4/foo",
      "bottom-4/foo",
      "-bottom-4/foo",
      "bottom-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "left (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n  --inset-shadowned: 1940px;\n}\n@tailwind utilities;",
    "candidates": [
      "left-shadowned",
      "left-auto",
      "-left-full",
      "left-full",
      "left-3/4",
      "left-4",
      "-left-4",
      "left-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "left (#2)",
    "css": "@theme reference {\n  --spacing-4: 1rem;\n  --inset-shadow-sm: inset 0 1px 1px rgb(0 0 0 / 0.05);\n}\n@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "left-shadow-sm",
      "left",
      "left--1",
      "left--1/2",
      "left--1/-2",
      "left-1/-2",
      "left-auto/foo",
      "-left-full/foo",
      "left-full/foo",
      "left-3/4/foo",
      "left-4/foo",
      "-left-4/foo",
      "left-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "isolation",
    "css": "@tailwind utilities;",
    "candidates": [
      "isolate",
      "isolation-auto",
      "-isolate",
      "-isolation-auto",
      "isolate/foo",
      "isolation-auto/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "z-index (#1)",
    "css": "@tailwind utilities;",
    "candidates": [
      "z-auto",
      "z-10",
      "-z-10",
      "z-[123]",
      "-z-[var(--value)]"
    ],
    "invalidCandidates": [
      "z",
      "z--1",
      "-z-auto",
      "z-unknown",
      "z-123.5",
      "z-auto/foo",
      "z-10/foo",
      "-z-10/foo",
      "z-[123]/foo",
      "-z-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "z-index (#2)",
    "css": "@theme {\n  --z-index-auto: 42;\n}\n@tailwind utilities;",
    "candidates": [
      "z-auto"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "order (#1)",
    "css": "@tailwind utilities;",
    "candidates": [
      "order-4",
      "-order-4",
      "order-[123]",
      "-order-[var(--value)]",
      "order-first",
      "order-last",
      "order-none"
    ],
    "invalidCandidates": [
      "order",
      "order--4",
      "-order-first",
      "-order-last",
      "-order-none",
      "order-unknown",
      "order-123.5",
      "order-4/foo",
      "-order-4/foo",
      "order-[123]/foo",
      "-order-[var(--value)]/foo",
      "order-first/foo",
      "order-last/foo",
      "order-none/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "order (#2)",
    "css": "@theme {\n  --order-first: 1;\n}\n@tailwind utilities;",
    "candidates": [
      "order-first"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "order (#3)",
    "css": "@theme {\n  --order-last: -1;\n}\n@tailwind utilities;",
    "candidates": [
      "order-last"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "col (#1)",
    "css": "@tailwind utilities;",
    "candidates": [
      "col-11",
      "-col-12",
      "col-auto",
      "col-span-4",
      "col-span-17",
      "col-span-full",
      "col-[span_123/span_123]",
      "col-span-[var(--my-variable)]"
    ],
    "invalidCandidates": [
      "col",
      "col-span",
      "col-span--1",
      "-col-span-4",
      "col-span-unknown",
      "col-auto/foo",
      "col-span-4/foo",
      "col-span-17/foo",
      "col-span-full/foo",
      "col-[span_123/span_123]/foo",
      "col-span-[var(--my-variable)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "col (#2)",
    "css": "@theme {\n  --grid-column-auto: 5;\n}\n@tailwind utilities;",
    "candidates": [
      "col-auto"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "col-start (#1)",
    "css": "@theme {\n  --grid-column-start-custom: 1 column-start;\n}\n@tailwind utilities;",
    "candidates": [
      "col-start-auto",
      "col-start-4",
      "col-start-99",
      "col-start-[123]",
      "-col-start-4",
      "col-start-custom"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "col-start (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "col-start",
      "col-start--1",
      "col-start-unknown",
      "col-start-auto/foo",
      "col-start-4/foo",
      "col-start-99/foo",
      "col-start-[123]/foo",
      "-col-start-4/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "col-start (#3)",
    "css": "@theme {\n  --grid-column-start-auto: 7;\n}\n@tailwind utilities;",
    "candidates": [
      "col-start-auto"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "col-end (#1)",
    "css": "@theme {\n  --grid-column-end-custom: 1 column-end;\n}\n@tailwind utilities;",
    "candidates": [
      "col-end-auto",
      "col-end-4",
      "col-end-99",
      "col-end-[123]",
      "-col-end-4",
      "col-end-custom"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "col-end (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "col-end",
      "col-end--1",
      "col-end-unknown",
      "col-end-auto/foo",
      "col-end-4/foo",
      "col-end-99/foo",
      "col-end-[123]/foo",
      "-col-end-4/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "col-end (#3)",
    "css": "@theme {\n  --grid-column-end-auto: 3;\n}\n@tailwind utilities;",
    "candidates": [
      "col-end-auto"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "row (#1)",
    "css": "@tailwind utilities;",
    "candidates": [
      "row-11",
      "-row-12",
      "row-auto",
      "row-span-4",
      "row-span-17",
      "row-span-full",
      "row-[span_123/span_123]",
      "row-span-[var(--my-variable)]"
    ],
    "invalidCandidates": [
      "row",
      "row-span",
      "row-span--1",
      "-row-span-4",
      "row-span-unknown",
      "row-auto/foo",
      "row-span-4/foo",
      "row-span-17/foo",
      "row-span-full/foo",
      "row-[span_123/span_123]/foo",
      "row-span-[var(--my-variable)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "row (#2)",
    "css": "@theme {\n  --grid-row-auto: 9;\n}\n@tailwind utilities;",
    "candidates": [
      "row-auto"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "row-start (#1)",
    "css": "@theme {\n  --grid-row-start-custom: 1 row-start;\n}\n@tailwind utilities;",
    "candidates": [
      "row-start-auto",
      "row-start-4",
      "row-start-99",
      "row-start-[123]",
      "-row-start-4",
      "row-start-custom"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "row-start (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "row-start",
      "row-start--1",
      "row-start-unknown",
      "row-start-auto/foo",
      "row-start-4/foo",
      "row-start-99/foo",
      "row-start-[123]/foo",
      "-row-start-4/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "row-start (#3)",
    "css": "@theme {\n  --grid-row-start-auto: 11;\n}\n@tailwind utilities;",
    "candidates": [
      "row-start-auto"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "row-end (#1)",
    "css": "@theme {\n  --grid-row-end-custom: 1 row-end;\n}\n@tailwind utilities;",
    "candidates": [
      "row-end-auto",
      "row-end-4",
      "row-end-99",
      "row-end-[123]",
      "-row-end-4",
      "row-end-custom"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "row-end (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "row-end",
      "row-end--1",
      "row-end-unknown",
      "row-end-auto/foo",
      "row-end-4/foo",
      "row-end-99/foo",
      "row-end-[123]/foo",
      "-row-end-4/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "row-end (#3)",
    "css": "@theme {\n  --grid-row-end-auto: 13;\n}\n@tailwind utilities;",
    "candidates": [
      "row-end-auto"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "float",
    "css": "@tailwind utilities;",
    "candidates": [
      "float-start",
      "float-end",
      "float-right",
      "float-left",
      "float-none"
    ],
    "invalidCandidates": [
      "float",
      "-float-start",
      "-float-end",
      "-float-right",
      "-float-left",
      "-float-none",
      "float-start/foo",
      "float-end/foo",
      "float-right/foo",
      "float-left/foo",
      "float-none/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "clear",
    "css": "@tailwind utilities;",
    "candidates": [
      "clear-start",
      "clear-end",
      "clear-right",
      "clear-left",
      "clear-both",
      "clear-none"
    ],
    "invalidCandidates": [
      "clear",
      "-clear-start",
      "-clear-end",
      "-clear-right",
      "-clear-left",
      "-clear-both",
      "-clear-none",
      "clear-start/foo",
      "clear-end/foo",
      "clear-right/foo",
      "clear-left/foo",
      "clear-both/foo",
      "clear-none/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "margin (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "m-auto",
      "m-4",
      "m-[4px]",
      "-m-4",
      "-m-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "margin (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "m",
      "m-auto/foo",
      "m-4/foo",
      "m-[4px]/foo",
      "-m-4/foo",
      "-m-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "mx (#1)",
    "css": "@theme {\n  --spacing: 0.25rem;\n  --spacing-big: 100rem;\n}\n@tailwind utilities;",
    "candidates": [
      "mx-auto",
      "mx-1",
      "mx-4",
      "mx-99",
      "mx-big",
      "mx-[4px]",
      "-mx-4",
      "-mx-big",
      "-mx-[4px]",
      "mx-[var(--my-var)]",
      "-mx-[var(--my-var)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "mx (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "mx",
      "mx-auto/foo",
      "mx-4/foo",
      "mx-[4px]/foo",
      "-mx-4/foo",
      "-mx-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "my (#1)",
    "css": "@theme {\n  --spacing: 0.25rem;\n  --spacing-big: 100rem;\n}\n@tailwind utilities;",
    "candidates": [
      "my-1",
      "my-99",
      "my-2.5",
      "my-big",
      "my-[4px]",
      "-my-4",
      "-my-2.5",
      "-my-big",
      "-my-[4px]",
      "my-[var(--my-var)]",
      "-my-[var(--my-var)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "my (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "my",
      "my-auto/foo",
      "my-4/foo",
      "my-[4px]/foo",
      "-my-4/foo",
      "-my-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "mt (#1)",
    "css": "@theme {\n  --spacing: 0.25rem;\n  --spacing-big: 100rem;\n}\n@tailwind utilities;",
    "candidates": [
      "mt-1",
      "mt-99",
      "mt-2.5",
      "mt-big",
      "mt-[4px]",
      "-mt-4",
      "-mt-2.5",
      "-mt-big",
      "-mt-[4px]",
      "mt-[var(--my-var)]",
      "-mt-[var(--my-var)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "mt (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "mt",
      "mt-auto/foo",
      "mt-4/foo",
      "mt-[4px]/foo",
      "-mt-4/foo",
      "-mt-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "ms (#1)",
    "css": "@theme {\n  --spacing: 0.25rem;\n  --spacing-big: 100rem;\n}\n@tailwind utilities;",
    "candidates": [
      "ms-1",
      "ms-99",
      "ms-2.5",
      "ms-big",
      "ms-[4px]",
      "-ms-4",
      "-ms-2.5",
      "-ms-big",
      "-ms-[4px]",
      "ms-[var(--my-var)]",
      "-ms-[var(--my-var)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "ms (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "ms",
      "ms-auto/foo",
      "ms-4/foo",
      "ms-[4px]/foo",
      "-ms-4/foo",
      "-ms-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "me (#1)",
    "css": "@theme {\n  --spacing: 0.25rem;\n  --spacing-big: 100rem;\n}\n@tailwind utilities;",
    "candidates": [
      "me-1",
      "me-99",
      "me-2.5",
      "me-big",
      "me-[4px]",
      "-me-4",
      "-me-2.5",
      "-me-big",
      "-me-[4px]",
      "me-[var(--my-var)]",
      "-me-[var(--my-var)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "me (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "me",
      "me-auto/foo",
      "me-4/foo",
      "me-[4px]/foo",
      "-me-4/foo",
      "-me-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "mr (#1)",
    "css": "@theme {\n  --spacing: 0.25rem;\n  --spacing-big: 100rem;\n}\n@tailwind utilities;",
    "candidates": [
      "mr-1",
      "mr-99",
      "mr-2.5",
      "mr-big",
      "mr-[4px]",
      "-mr-4",
      "-mr-2.5",
      "-mr-big",
      "-mr-[4px]",
      "mr-[var(--my-var)]",
      "-mr-[var(--my-var)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "mr (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "mr",
      "mr-auto/foo",
      "mr-4/foo",
      "mr-[4px]/foo",
      "-mr-4/foo",
      "-mr-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "mb (#1)",
    "css": "@theme {\n  --spacing: 0.25rem;\n  --spacing-big: 100rem;\n}\n@tailwind utilities;",
    "candidates": [
      "mb-1",
      "mb-99",
      "mb-2.5",
      "mb-big",
      "mb-[4px]",
      "-mb-4",
      "-mb-2.5",
      "-mb-big",
      "-mb-[4px]",
      "mb-[var(--my-var)]",
      "-mb-[var(--my-var)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "mb (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "mb",
      "mb-auto/foo",
      "mb-4/foo",
      "mb-[4px]/foo",
      "-mb-4/foo",
      "-mb-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "ml (#1)",
    "css": "@theme {\n  --spacing: 0.25rem;\n  --spacing-big: 100rem;\n}\n@tailwind utilities;",
    "candidates": [
      "ml-1",
      "ml-99",
      "ml-2.5",
      "ml-big",
      "ml-[4px]",
      "-ml-4",
      "-ml-2.5",
      "-ml-big",
      "-ml-[4px]",
      "ml-[var(--my-var)]",
      "-ml-[var(--my-var)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "ml (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "ml",
      "ml-auto/foo",
      "ml-4/foo",
      "ml-[4px]/foo",
      "-ml-4/foo",
      "-ml-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "margin sort order (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "mb-4",
      "me-4",
      "mx-4",
      "ml-4",
      "ms-4",
      "m-4",
      "mr-4",
      "mt-4",
      "my-4"
    ],
    "batchable": false,
    "checkTheme": true
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "margin sort order (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "m",
      "mb-4/foo",
      "me-4/foo",
      "mx-4/foo",
      "ml-4/foo",
      "ms-4/foo",
      "m-4/foo",
      "mr-4/foo",
      "mt-4/foo",
      "my-4/foo"
    ],
    "batchable": false,
    "checkTheme": true
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "box-sizing",
    "css": "@tailwind utilities;",
    "candidates": [
      "box-border",
      "box-content"
    ],
    "invalidCandidates": [
      "box",
      "-box-border",
      "-box-content",
      "box-border/foo",
      "box-content/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "line-clamp (#1)",
    "css": "@tailwind utilities;",
    "candidates": [
      "line-clamp-4",
      "line-clamp-99",
      "line-clamp-[123]",
      "line-clamp-none"
    ],
    "invalidCandidates": [
      "line-clamp",
      "line-clamp--4",
      "-line-clamp-4",
      "-line-clamp-[123]",
      "-line-clamp-none",
      "line-clamp-unknown",
      "line-clamp-123.5",
      "line-clamp-4/foo",
      "line-clamp-99/foo",
      "line-clamp-[123]/foo",
      "line-clamp-none/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "line-clamp (#2)",
    "css": "@theme {\n  --line-clamp-none: 0;\n}\n@tailwind utilities;",
    "candidates": [
      "line-clamp-none"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "display",
    "css": "@tailwind utilities;",
    "candidates": [
      "block",
      "inline-block",
      "inline",
      "flex",
      "inline-flex",
      "table",
      "inline-table",
      "table-caption",
      "table-cell",
      "table-column",
      "table-column-group",
      "table-footer-group",
      "table-header-group",
      "table-row-group",
      "table-row",
      "flow-root",
      "grid",
      "inline-grid",
      "contents",
      "list-item",
      "hidden"
    ],
    "invalidCandidates": [
      "-block",
      "-inline-block",
      "-inline",
      "-flex",
      "-inline-flex",
      "-table",
      "-inline-table",
      "-table-caption",
      "-table-cell",
      "-table-column",
      "-table-column-group",
      "-table-footer-group",
      "-table-header-group",
      "-table-row-group",
      "-table-row",
      "-flow-root",
      "-grid",
      "-inline-grid",
      "-contents",
      "-list-item",
      "-hidden",
      "block/foo",
      "inline-block/foo",
      "inline/foo",
      "flex/foo",
      "inline-flex/foo",
      "table/foo",
      "inline-table/foo",
      "table-caption/foo",
      "table-cell/foo",
      "table-column/foo",
      "table-column-group/foo",
      "table-footer-group/foo",
      "table-header-group/foo",
      "table-row-group/foo",
      "table-row/foo",
      "flow-root/foo",
      "grid/foo",
      "inline-grid/foo",
      "contents/foo",
      "list-item/foo",
      "hidden/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "field-sizing",
    "css": "@tailwind utilities;",
    "candidates": [
      "field-sizing-content",
      "field-sizing-fixed"
    ],
    "invalidCandidates": [
      "field-sizing-[other]",
      "-field-sizing-content",
      "-field-sizing-fixed"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "aspect-ratio (#1)",
    "css": "@theme {\n  --aspect-video: 16 / 9;\n}\n@tailwind utilities;",
    "candidates": [
      "aspect-video",
      "aspect-[10/9]",
      "aspect-4/3"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "aspect-ratio (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "aspect",
      "aspect-potato",
      "-aspect-video",
      "-aspect-[10/9]",
      "aspect-foo/bar",
      "aspect-video/foo",
      "aspect-[10/9]/foo",
      "aspect-4/3/foo",
      "aspect--4/3",
      "aspect--4/-3",
      "aspect-4/-3"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "sizing",
    "name": "size (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "size-auto",
      "size-full",
      "size-min",
      "size-max",
      "size-fit",
      "size-4",
      "size-1/2",
      "size-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "sizing",
    "name": "size (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "size",
      "size--1",
      "size--1/2",
      "size--1/-2",
      "size-1/-2",
      "-size-4",
      "-size-1/2",
      "-size-[4px]",
      "size-auto/foo",
      "size-full/foo",
      "size-min/foo",
      "size-max/foo",
      "size-fit/foo",
      "size-4/foo",
      "size-1/2/foo",
      "size-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "sizing",
    "name": "width (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n  --width-xl: 36rem;\n}\n@tailwind utilities;",
    "candidates": [
      "w-full",
      "w-auto",
      "w-screen",
      "w-svw",
      "w-lvw",
      "w-dvw",
      "w-min",
      "w-max",
      "w-fit",
      "w-4",
      "w-xl",
      "w-1/2",
      "w-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "sizing",
    "name": "width (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "w",
      "w--1",
      "w--1/2",
      "w--1/-2",
      "w-1/-2",
      "-w-4",
      "-w-1/2",
      "-w-[4px]",
      "w-full/foo",
      "w-auto/foo",
      "w-screen/foo",
      "w-svw/foo",
      "w-lvw/foo",
      "w-dvw/foo",
      "w-min/foo",
      "w-max/foo",
      "w-fit/foo",
      "w-4/foo",
      "w-xl/foo",
      "w-1/2/foo",
      "w-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "sizing",
    "name": "min-width (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n  --container-xl: 36rem;\n}\n@tailwind utilities;",
    "candidates": [
      "min-w-full",
      "min-w-auto",
      "min-w-min",
      "min-w-max",
      "min-w-fit",
      "min-w-4",
      "min-w-xl",
      "min-w-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "sizing",
    "name": "min-width (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "min-w",
      "-min-w-4",
      "-min-w-[4px]",
      "min-w-auto/foo",
      "min-w-full/foo",
      "min-w-min/foo",
      "min-w-max/foo",
      "min-w-fit/foo",
      "min-w-4/foo",
      "min-w-xl/foo",
      "min-w-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "sizing",
    "name": "max-width (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n  --container-xl: 36rem;\n}\n@tailwind utilities;",
    "candidates": [
      "max-w-none",
      "max-w-full",
      "max-w-max",
      "max-w-fit",
      "max-w-4",
      "max-w-xl",
      "max-w-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "sizing",
    "name": "max-width (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "max-w",
      "max-w-auto",
      "-max-w-4",
      "-max-w-[4px]",
      "max-w-none/foo",
      "max-w-full/foo",
      "max-w-max/foo",
      "max-w-max/foo",
      "max-w-fit/foo",
      "max-w-4/foo",
      "max-w-xl/foo",
      "max-w-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "sizing",
    "name": "height (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "h-full",
      "h-auto",
      "h-screen",
      "h-svh",
      "h-lvh",
      "h-dvh",
      "h-min",
      "h-lh",
      "h-max",
      "h-fit",
      "h-4",
      "h-1/2",
      "h-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "sizing",
    "name": "height (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "h",
      "-h-4",
      "h--1",
      "h--1/2",
      "h--1/-2",
      "h-1/-2",
      "-h-1/2",
      "-h-[4px]",
      "h-full/foo",
      "h-auto/foo",
      "h-screen/foo",
      "h-svh/foo",
      "h-lvh/foo",
      "h-dvh/foo",
      "h-lh/foo",
      "h-min/foo",
      "h-max/foo",
      "h-fit/foo",
      "h-4/foo",
      "h-1/2/foo",
      "h-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "sizing",
    "name": "min-height (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "min-h-full",
      "min-h-auto",
      "min-h-screen",
      "min-h-svh",
      "min-h-lvh",
      "min-h-dvh",
      "min-h-min",
      "min-h-lh",
      "min-h-max",
      "min-h-fit",
      "min-h-4",
      "min-h-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "sizing",
    "name": "min-height (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "min-h",
      "-min-h-4",
      "-min-h-[4px]",
      "min-h-auto/foo",
      "min-h-full/foo",
      "min-h-screen/foo",
      "min-h-svh/foo",
      "min-h-lvh/foo",
      "min-h-dvh/foo",
      "min-h-lh/foo",
      "min-h-min/foo",
      "min-h-max/foo",
      "min-h-fit/foo",
      "min-h-4/foo",
      "min-h-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "sizing",
    "name": "max-height (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "max-h-none",
      "max-h-full",
      "max-h-screen",
      "max-h-svh",
      "max-h-lvh",
      "max-h-dvh",
      "max-h-lh",
      "max-h-min",
      "max-h-max",
      "max-h-fit",
      "max-h-4",
      "max-h-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "sizing",
    "name": "max-height (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "max-h",
      "max-h-auto",
      "-max-h-4",
      "-max-h-[4px]",
      "max-h-none/foo",
      "max-h-full/foo",
      "max-h-screen/foo",
      "max-h-svh/foo",
      "max-h-lvh/foo",
      "max-h-dvh/foo",
      "max-h-lh/foo",
      "max-h-min/foo",
      "max-h-max/foo",
      "max-h-fit/foo",
      "max-h-4/foo",
      "max-h-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "misc",
    "name": "creates the right media queries and sorts it before width",
    "css": "@theme {\n  --breakpoint-sm: 40rem;\n  --breakpoint-md: 48rem;\n  --breakpoint-lg: 64rem;\n  --breakpoint-xl: 80rem;\n  --breakpoint-2xl: 96rem;\n}\n@tailwind utilities;",
    "candidates": [
      "w-1/2",
      "container",
      "max-w-[var(--breakpoint-sm)]"
    ],
    "batchable": false,
    "checkTheme": true
  },
  {
    "kind": "utility-batch",
    "group": "misc",
    "name": "sorts breakpoints based on unit and then in ascending aOrder",
    "css": "@theme reference {\n  --breakpoint-lg: 64rem;\n  --breakpoint-xl: 80rem;\n  --breakpoint-3xl: 1600px;\n  --breakpoint-sm: 40em;\n  --breakpoint-2xl: 96rem;\n  --breakpoint-xs: 30px;\n  --breakpoint-md: 48em;\n}\n@tailwind utilities;",
    "candidates": [
      "container"
    ],
    "batchable": false,
    "checkTheme": true
  },
  {
    "kind": "utility-batch",
    "group": "misc",
    "name": "custom `@utility container` always follow the core utility ",
    "css": "@theme {\n  --breakpoint-sm: 40rem;\n  --breakpoint-md: 48rem;\n  --breakpoint-lg: 64rem;\n  --breakpoint-xl: 80rem;\n  --breakpoint-2xl: 96rem;\n}\n@tailwind utilities;\n\n@utility container {\n  margin-inline: auto;\n  padding-inline: 1rem;\n\n  @media (width >= theme(--breakpoint-sm)) {\n    padding-inline: 2rem;\n  }\n}",
    "candidates": [
      "w-1/2",
      "container",
      "max-w-[var(--breakpoint-sm)]"
    ],
    "batchable": false,
    "checkTheme": true
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "flex",
    "css": "@tailwind utilities;",
    "candidates": [
      "flex-1",
      "flex-99",
      "flex-1/2",
      "flex-auto",
      "flex-initial",
      "flex-none",
      "flex-[123]"
    ],
    "invalidCandidates": [
      "-flex-1",
      "flex--1",
      "-flex-auto",
      "-flex-initial",
      "-flex-none",
      "-flex-[123]",
      "flex-unknown",
      "flex-1/foo",
      "flex-99/foo",
      "flex--1/2",
      "flex--1/-2",
      "flex-1/-2",
      "flex-1/2/foo",
      "flex-auto/foo",
      "flex-initial/foo",
      "flex-none/foo",
      "flex-[123]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "flex-shrink",
    "css": "@tailwind utilities;",
    "candidates": [
      "shrink",
      "shrink-0",
      "shrink-[123]"
    ],
    "invalidCandidates": [
      "-shrink",
      "shrink--1",
      "shrink-1.5",
      "-shrink-0",
      "-shrink-[123]",
      "shrink-unknown",
      "shrink/foo",
      "shrink-0/foo",
      "shrink-[123]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "flex-grow",
    "css": "@tailwind utilities;",
    "candidates": [
      "grow",
      "grow-0",
      "grow-[123]"
    ],
    "invalidCandidates": [
      "-grow",
      "grow--1",
      "grow-1.5",
      "-grow-0",
      "-grow-[123]",
      "grow-unknown",
      "grow/foo",
      "grow-0/foo",
      "grow-[123]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "flex-basis (#1)",
    "css": "@theme {\n  --container-xl: 36rem;\n}\n@tailwind utilities;",
    "candidates": [
      "basis-auto",
      "basis-full",
      "basis-xl",
      "basis-11/12",
      "basis-[123px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "flex-basis (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "basis",
      "basis--1",
      "basis--1/2",
      "basis--1/-2",
      "basis-1/-2",
      "-basis-full",
      "-basis-[123px]",
      "basis-auto/foo",
      "basis-full/foo",
      "basis-xl/foo",
      "basis-11/12/foo",
      "basis-[123px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "tables",
    "name": "table-layout",
    "css": "@tailwind utilities;",
    "candidates": [
      "table-auto",
      "table-fixed",
      "-table-auto",
      "-table-fixed",
      "table-auto/foo",
      "table-fixed/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "tables",
    "name": "caption-side",
    "css": "@tailwind utilities;",
    "candidates": [
      "caption-top",
      "caption-bottom"
    ],
    "invalidCandidates": [
      "-caption-top",
      "-caption-bottom",
      "caption-top/foo",
      "caption-bottom/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "border-collapse",
    "css": "@tailwind utilities;",
    "candidates": [
      "border-collapse",
      "border-separate"
    ],
    "invalidCandidates": [
      "-border-collapse",
      "-border-separate",
      "border-collapse/foo",
      "border-separate/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "border-spacing (#1)",
    "css": "@theme {\n  --spacing-1: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "border-spacing-1",
      "border-spacing-[123px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "border-spacing (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "border-spacing",
      "-border-spacing-1",
      "-border-spacing-[123px]",
      "border-spacing-1/foo",
      "border-spacing-[123px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "border-spacing-x (#1)",
    "css": "@theme {\n  --spacing-1: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "border-spacing-x-1",
      "border-spacing-x-[123px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "border-spacing-x (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "border-spacing-x",
      "-border-spacing-x-1",
      "-border-spacing-x-[123px]",
      "border-spacing-x-1/foo",
      "border-spacing-x-[123px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "border-spacing-y (#1)",
    "css": "@theme {\n  --spacing-1: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "border-spacing-y-1",
      "border-spacing-y-[123px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "border-spacing-y (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "border-spacing-x",
      "-border-spacing-y-1",
      "-border-spacing-y-[123px]",
      "border-spacing-y-1/foo",
      "border-spacing-y-[123px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transforms",
    "name": "origin (#1)",
    "css": "@tailwind utilities;",
    "candidates": [
      "origin-center",
      "origin-top",
      "origin-top-right",
      "origin-right",
      "origin-bottom-right",
      "origin-bottom",
      "origin-bottom-left",
      "origin-left",
      "origin-top-left",
      "origin-[50px_100px]",
      "origin-[var(--value)]"
    ],
    "invalidCandidates": [
      "-origin-center",
      "-origin-[var(--value)]",
      "origin-center/foo",
      "origin-top/foo",
      "origin-top-right/foo",
      "origin-right/foo",
      "origin-bottom-right/foo",
      "origin-bottom/foo",
      "origin-bottom-left/foo",
      "origin-left/foo",
      "origin-top-left/foo",
      "origin-[50px_100px]/foo",
      "origin-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transforms",
    "name": "origin (#2)",
    "css": "@theme {\n  --transform-origin-top: 10px 20px;\n}\n@tailwind utilities;",
    "candidates": [
      "origin-top"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "perspective-origin (#1)",
    "css": "@tailwind utilities;",
    "candidates": [
      "perspective-origin-center",
      "perspective-origin-top",
      "perspective-origin-top-right",
      "perspective-origin-right",
      "perspective-origin-bottom-right",
      "perspective-origin-bottom",
      "perspective-origin-bottom-left",
      "perspective-origin-left",
      "perspective-origin-top-left",
      "perspective-origin-[50px_100px]",
      "perspective-origin-[var(--value)]"
    ],
    "invalidCandidates": [
      "-perspective-origin-center",
      "-perspective-origin-[var(--value)]",
      "perspective-origin-center/foo",
      "perspective-origin-top/foo",
      "perspective-origin-top-right/foo",
      "perspective-origin-right/foo",
      "perspective-origin-bottom-right/foo",
      "perspective-origin-bottom/foo",
      "perspective-origin-bottom-left/foo",
      "perspective-origin-left/foo",
      "perspective-origin-top-left/foo",
      "perspective-origin-[50px_100px]/foo",
      "perspective-origin-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "perspective-origin (#2)",
    "css": "@theme {\n  --perspective-origin-top: 10px 20px;\n}\n@tailwind utilities;",
    "candidates": [
      "perspective-origin-top"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transforms",
    "name": "translate",
    "css": "@tailwind utilities;",
    "candidates": [
      "translate-1/2",
      "translate-full",
      "-translate-full",
      "translate-[123px]",
      "-translate-[var(--value)]"
    ],
    "invalidCandidates": [
      "translate",
      "translate--1",
      "translate--1/2",
      "translate--1/-2",
      "translate-1/-2",
      "translate-1/2/foo",
      "translate-full/foo",
      "-translate-full/foo",
      "translate-[123px]/foo",
      "-translate-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transforms",
    "name": "translate-x (#1)",
    "css": "@tailwind utilities;",
    "candidates": [
      "translate-x-full",
      "-translate-x-full",
      "translate-x-px",
      "-translate-x-[var(--value)]"
    ],
    "invalidCandidates": [
      "translate-x",
      "translate-x--1",
      "translate-x--1/2",
      "translate-x--1/-2",
      "translate-x-1/-2",
      "translate-x-full/foo",
      "-translate-x-full/foo",
      "translate-x-px/foo",
      "-translate-x-[var(--value)]/foo",
      "perspective",
      "-perspective",
      "perspective-potato",
      "perspective-123",
      "perspective-normal/foo",
      "perspective-dramatic/foo",
      "perspective-none/foo",
      "perspective-[456px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transforms",
    "name": "translate-x (#2)",
    "css": "@theme {\n  --spacing: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "translate-x-full",
      "-translate-x-full",
      "translate-x-px",
      "-translate-x-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transforms",
    "name": "translate-y (#1)",
    "css": "@tailwind utilities;",
    "candidates": [
      "translate-y-full",
      "-translate-y-full",
      "translate-y-px",
      "-translate-y-[var(--value)]"
    ],
    "invalidCandidates": [
      "translate-y",
      "translate-y--1",
      "translate-y--1/2",
      "translate-y--1/-2",
      "translate-y-1/-2",
      "translate-y-full/foo",
      "-translate-y-full/foo",
      "translate-y-px/foo",
      "-translate-y-[var(--value)]/foo",
      "perspective",
      "-perspective",
      "perspective-potato",
      "perspective-123",
      "perspective-normal/foo",
      "perspective-dramatic/foo",
      "perspective-none/foo",
      "perspective-[456px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transforms",
    "name": "translate-y (#2)",
    "css": "@theme {\n  --spacing: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "translate-y-full",
      "-translate-y-full",
      "translate-y-px",
      "-translate-y-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transforms",
    "name": "translate-z",
    "css": "@tailwind utilities;",
    "candidates": [
      "-translate-z-px",
      "translate-z-px",
      "-translate-z-[var(--value)]"
    ],
    "invalidCandidates": [
      "translate-z",
      "translate-z--1",
      "translate-z--1/2",
      "translate-z--1/-2",
      "translate-z-1/-2",
      "translate-z-full",
      "-translate-z-full",
      "translate-z-1/2",
      "translate-y-px/foo",
      "-translate-z-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transforms",
    "name": "translate-3d",
    "css": "@tailwind utilities;",
    "candidates": [
      "translate-3d"
    ],
    "invalidCandidates": [
      "-translate-3d",
      "translate-3d/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transforms",
    "name": "rotate",
    "css": "@tailwind utilities;",
    "candidates": [
      "rotate-45",
      "-rotate-45",
      "rotate-[123deg]",
      "rotate-[0.3_0.7_1_45deg]",
      "rotate-(--var)",
      "-rotate-[123deg]",
      "-rotate-(--var)"
    ],
    "invalidCandidates": [
      "rotate",
      "rotate-z",
      "rotate--2",
      "rotate-unknown",
      "rotate-45/foo",
      "-rotate-45/foo",
      "rotate-[123deg]/foo",
      "rotate-[0.3_0.7_1_45deg]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transforms",
    "name": "rotate-x",
    "css": "@tailwind utilities;",
    "candidates": [
      "rotate-x-45",
      "-rotate-x-45",
      "rotate-x-[123deg]",
      "rotate-x-(--var)",
      "-rotate-x-(--var)"
    ],
    "invalidCandidates": [
      "rotate-x",
      "rotate-x--1",
      "-rotate-x",
      "rotate-x-potato",
      "rotate-x-45/foo",
      "-rotate-x-45/foo",
      "rotate-x-[123deg]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transforms",
    "name": "rotate-y",
    "css": "@tailwind utilities;",
    "candidates": [
      "rotate-y-45",
      "rotate-y-[123deg]",
      "rotate-y-(--var)",
      "-rotate-y-45",
      "-rotate-y-[123deg]",
      "-rotate-y-(--var)"
    ],
    "invalidCandidates": [
      "rotate-y",
      "rotate-y--1",
      "-rotate-y",
      "rotate-y-potato",
      "rotate-y-45/foo",
      "-rotate-y-45/foo",
      "rotate-y-[123deg]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transforms",
    "name": "rotate-z",
    "css": "@tailwind utilities;",
    "candidates": [
      "rotate-z-45",
      "rotate-z-[123deg]",
      "rotate-z-(--var)",
      "-rotate-z-45",
      "-rotate-z-[123deg]",
      "-rotate-z-(--var)"
    ],
    "invalidCandidates": [
      "rotate-z",
      "rotate-z--1",
      "-rotate-z",
      "rotate-z-potato",
      "rotate-z-45/foo",
      "-rotate-z-45/foo",
      "rotate-z-[123deg]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transforms",
    "name": "skew",
    "css": "@tailwind utilities;",
    "candidates": [
      "skew-6",
      "-skew-6",
      "skew-[123deg]"
    ],
    "invalidCandidates": [
      "skew",
      "skew--1",
      "skew-unknown",
      "skew-6/foo",
      "-skew-6/foo",
      "skew-[123deg]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transforms",
    "name": "skew-x",
    "css": "@tailwind utilities;",
    "candidates": [
      "skew-x-6",
      "-skew-x-6",
      "skew-x-[123deg]"
    ],
    "invalidCandidates": [
      "skew-x",
      "skew-x--1",
      "skew-x-unknown",
      "skew-x-6/foo",
      "-skew-x-6/foo",
      "skew-x-[123deg]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transforms",
    "name": "skew-y",
    "css": "@tailwind utilities;",
    "candidates": [
      "skew-y-6",
      "-skew-y-6",
      "skew-y-[123deg]"
    ],
    "invalidCandidates": [
      "skew-y",
      "skew-y--1",
      "skew-y-unknown",
      "skew-y-6/foo",
      "-skew-y-6/foo",
      "skew-y-[123deg]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transforms",
    "name": "scale",
    "css": "@tailwind utilities;",
    "candidates": [
      "scale-50",
      "-scale-50",
      "scale-[2]",
      "scale-[2_1.5_3]"
    ],
    "invalidCandidates": [
      "scale",
      "scale--50",
      "scale-1.5",
      "scale-unknown",
      "scale-50/foo",
      "-scale-50/foo",
      "scale-[2]/foo",
      "scale-[2_1.5_3]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transforms",
    "name": "scale-3d",
    "css": "@tailwind utilities;",
    "candidates": [
      "scale-3d"
    ],
    "invalidCandidates": [
      "-scale-3d",
      "scale-3d/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transforms",
    "name": "scale-x",
    "css": "@tailwind utilities;",
    "candidates": [
      "scale-x-50",
      "-scale-x-50",
      "scale-x-[2]",
      "scale-200",
      "scale-x-400"
    ],
    "invalidCandidates": [
      "scale-x",
      "scale-x--1",
      "scale-x-1.5",
      "scale-x-unknown",
      "scale-200/foo",
      "scale-x-400/foo",
      "scale-x-50/foo",
      "-scale-x-50/foo",
      "scale-x-[2]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transforms",
    "name": "scale-y",
    "css": "@tailwind utilities;",
    "candidates": [
      "scale-y-50",
      "-scale-y-50",
      "scale-y-[2]"
    ],
    "invalidCandidates": [
      "scale-y",
      "scale-y--1",
      "scale-y-1.5",
      "scale-y-unknown",
      "scale-y-50/foo",
      "-scale-y-50/foo",
      "scale-y-[2]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transforms",
    "name": "scale-z",
    "css": "@tailwind utilities;",
    "candidates": [
      "scale-z-50",
      "-scale-z-50",
      "scale-z-[123deg]"
    ],
    "invalidCandidates": [
      "scale-z",
      "scale-z--1",
      "scale-z-1.5",
      "scale-z-50/foo",
      "-scale-z-50/foo",
      "scale-z-[123deg]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transforms",
    "name": "transform",
    "css": "@tailwind utilities;",
    "candidates": [
      "transform",
      "transform-cpu",
      "transform-gpu",
      "transform-none",
      "transform-[scaleZ(2)_rotateY(45deg)]",
      "transform-flat",
      "transform-3d",
      "transform-content",
      "transform-border",
      "transform-fill",
      "transform-stroke",
      "transform-view",
      "backface-visible",
      "backface-hidden"
    ],
    "invalidCandidates": [
      "-transform",
      "-transform-cpu",
      "-transform-gpu",
      "-transform-none",
      "transform/foo",
      "transform-cpu/foo",
      "transform-gpu/foo",
      "transform-none/foo",
      "transform-[scaleZ(2)_rotateY(45deg)]/foo",
      "transform-flat/foo",
      "transform-3d/foo",
      "transform-content/foo",
      "transform-border/foo",
      "transform-fill/foo",
      "transform-stroke/foo",
      "transform-view/foo",
      "backface-visible/foo",
      "backface-hidden/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "perspective (#1)",
    "css": "@theme {\n  --perspective-dramatic: 100px;\n  --perspective-normal: 500px;\n}\n@tailwind utilities;",
    "candidates": [
      "perspective-normal",
      "perspective-dramatic",
      "perspective-none",
      "perspective-[456px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "perspective (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "perspective",
      "-perspective",
      "perspective-potato",
      "perspective-123",
      "perspective-normal/foo",
      "perspective-dramatic/foo",
      "perspective-none/foo",
      "perspective-[456px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "perspective (#3)",
    "css": "@theme {\n  --perspective-none: 400px;\n}\n@tailwind utilities;",
    "candidates": [
      "perspective-none"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "cursor (#1)",
    "css": "@theme {\n  --cursor-custom: url(/my-cursor.png);\n}\n@tailwind utilities;",
    "candidates": [
      "cursor-auto",
      "cursor-default",
      "cursor-pointer",
      "cursor-wait",
      "cursor-text",
      "cursor-move",
      "cursor-help",
      "cursor-not-allowed",
      "cursor-none",
      "cursor-context-menu",
      "cursor-progress",
      "cursor-cell",
      "cursor-crosshair",
      "cursor-vertical-text",
      "cursor-alias",
      "cursor-copy",
      "cursor-no-drop",
      "cursor-grab",
      "cursor-grabbing",
      "cursor-all-scroll",
      "cursor-col-resize",
      "cursor-row-resize",
      "cursor-n-resize",
      "cursor-e-resize",
      "cursor-s-resize",
      "cursor-w-resize",
      "cursor-ne-resize",
      "cursor-nw-resize",
      "cursor-se-resize",
      "cursor-sw-resize",
      "cursor-ew-resize",
      "cursor-ns-resize",
      "cursor-nesw-resize",
      "cursor-nwse-resize",
      "cursor-zoom-in",
      "cursor-zoom-out",
      "cursor-[var(--value)]",
      "cursor-custom"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "cursor (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "cursor",
      "-cursor-auto",
      "-cursor-default",
      "-cursor-pointer",
      "-cursor-wait",
      "-cursor-text",
      "-cursor-move",
      "-cursor-help",
      "-cursor-not-allowed",
      "-cursor-none",
      "-cursor-context-menu",
      "-cursor-progress",
      "-cursor-cell",
      "-cursor-crosshair",
      "-cursor-vertical-text",
      "-cursor-alias",
      "-cursor-copy",
      "-cursor-no-drop",
      "-cursor-grab",
      "-cursor-grabbing",
      "-cursor-all-scroll",
      "-cursor-col-resize",
      "-cursor-row-resize",
      "-cursor-n-resize",
      "-cursor-e-resize",
      "-cursor-s-resize",
      "-cursor-w-resize",
      "-cursor-ne-resize",
      "-cursor-nw-resize",
      "-cursor-se-resize",
      "-cursor-sw-resize",
      "-cursor-ew-resize",
      "-cursor-ns-resize",
      "-cursor-nesw-resize",
      "-cursor-nwse-resize",
      "-cursor-zoom-in",
      "-cursor-zoom-out",
      "-cursor-[var(--value)]",
      "-cursor-custom",
      "cursor-auto/foo",
      "cursor-default/foo",
      "cursor-pointer/foo",
      "cursor-wait/foo",
      "cursor-text/foo",
      "cursor-move/foo",
      "cursor-help/foo",
      "cursor-not-allowed/foo",
      "cursor-none/foo",
      "cursor-context-menu/foo",
      "cursor-progress/foo",
      "cursor-cell/foo",
      "cursor-crosshair/foo",
      "cursor-vertical-text/foo",
      "cursor-alias/foo",
      "cursor-copy/foo",
      "cursor-no-drop/foo",
      "cursor-grab/foo",
      "cursor-grabbing/foo",
      "cursor-all-scroll/foo",
      "cursor-col-resize/foo",
      "cursor-row-resize/foo",
      "cursor-n-resize/foo",
      "cursor-e-resize/foo",
      "cursor-s-resize/foo",
      "cursor-w-resize/foo",
      "cursor-ne-resize/foo",
      "cursor-nw-resize/foo",
      "cursor-se-resize/foo",
      "cursor-sw-resize/foo",
      "cursor-ew-resize/foo",
      "cursor-ns-resize/foo",
      "cursor-nesw-resize/foo",
      "cursor-nwse-resize/foo",
      "cursor-zoom-in/foo",
      "cursor-zoom-out/foo",
      "cursor-[var(--value)]/foo",
      "cursor-custom/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "backgrounds",
    "name": "touch-action",
    "css": "@tailwind utilities;",
    "candidates": [
      "touch-auto",
      "touch-none",
      "touch-manipulation"
    ],
    "invalidCandidates": [
      "-touch-auto",
      "-touch-none",
      "-touch-manipulation",
      "touch-auto/foo",
      "touch-none/foo",
      "touch-manipulation/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "backgrounds",
    "name": "touch-pan",
    "css": "@tailwind utilities;",
    "candidates": [
      "touch-pan-x",
      "touch-pan-left",
      "touch-pan-right",
      "touch-pan-y",
      "touch-pan-up",
      "touch-pan-down"
    ],
    "invalidCandidates": [
      "-touch-pan-x",
      "-touch-pan-left",
      "-touch-pan-right",
      "-touch-pan-y",
      "-touch-pan-up",
      "-touch-pan-down",
      "touch-pan-x/foo",
      "touch-pan-left/foo",
      "touch-pan-right/foo",
      "touch-pan-y/foo",
      "touch-pan-up/foo",
      "touch-pan-down/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "backgrounds",
    "name": "touch-pinch-zoom",
    "css": "@tailwind utilities;",
    "candidates": [
      "touch-pinch-zoom"
    ],
    "invalidCandidates": [
      "-touch-pinch-zoom",
      "touch-pinch-zoom/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "select",
    "css": "@tailwind utilities;",
    "candidates": [
      "select-none",
      "select-text",
      "select-all",
      "select-auto"
    ],
    "invalidCandidates": [
      "-select-none",
      "-select-text",
      "-select-all",
      "-select-auto",
      "select-none/foo",
      "select-text/foo",
      "select-all/foo",
      "select-auto/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "resize",
    "css": "@tailwind utilities;",
    "candidates": [
      "resize-none",
      "resize",
      "resize-x",
      "resize-y"
    ],
    "invalidCandidates": [
      "-resize-none",
      "-resize",
      "-resize-x",
      "-resize-y",
      "resize-none/foo",
      "resize/foo",
      "resize-x/foo",
      "resize-y/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-snap-type",
    "css": "@tailwind utilities;",
    "candidates": [
      "snap-none",
      "snap-x",
      "snap-y",
      "snap-both"
    ],
    "invalidCandidates": [
      "-snap-none",
      "-snap-x",
      "-snap-y",
      "-snap-both",
      "snap-none/foo",
      "snap-x/foo",
      "snap-y/foo",
      "snap-both/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "misc",
    "name": "--tw-scroll-snap-strictness",
    "css": "@tailwind utilities;",
    "candidates": [
      "snap-mandatory",
      "snap-proximity"
    ],
    "invalidCandidates": [
      "-snap-mandatory",
      "-snap-proximity",
      "snap-mandatory/foo",
      "snap-proximity/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-snap-align",
    "css": "@tailwind utilities;",
    "candidates": [
      "snap-align-none",
      "snap-start",
      "snap-end",
      "snap-center"
    ],
    "invalidCandidates": [
      "-snap-align-none",
      "-snap-start",
      "-snap-end",
      "-snap-center",
      "snap-align-none/foo",
      "snap-start/foo",
      "snap-end/foo",
      "snap-center/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-snap-stop",
    "css": "@tailwind utilities;",
    "candidates": [
      "snap-normal",
      "snap-always",
      "-snap-normal",
      "-snap-always",
      "snap-normal/foo",
      "snap-always/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-m (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "scroll-m-4",
      "scroll-m-[4px]",
      "-scroll-m-4",
      "-scroll-m-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-m (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "scroll-m",
      "scroll-m-4/foo",
      "scroll-m-[4px]/foo",
      "-scroll-m-4/foo",
      "-scroll-m-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-mx (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "scroll-mx-4",
      "scroll-mx-[4px]",
      "-scroll-mx-4",
      "-scroll-mx-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-mx (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "scroll-mx",
      "scroll-mx-4/foo",
      "scroll-mx-[4px]/foo",
      "-scroll-mx-4/foo",
      "-scroll-mx-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-my (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "scroll-my-4",
      "scroll-my-[4px]",
      "-scroll-my-4",
      "-scroll-my-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-my (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "scroll-my",
      "scroll-my-4/foo",
      "scroll-my-[4px]/foo",
      "-scroll-my-4/foo",
      "-scroll-my-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-ms (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "scroll-ms-4",
      "scroll-ms-[4px]",
      "-scroll-ms-4",
      "-scroll-ms-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-ms (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "scroll-ms",
      "scroll-ms-4/foo",
      "scroll-ms-[4px]/foo",
      "-scroll-ms-4/foo",
      "-scroll-ms-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-me (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "scroll-me-4",
      "scroll-me-[4px]",
      "-scroll-me-4",
      "-scroll-me-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-me (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "scroll-me",
      "scroll-me-4/foo",
      "scroll-me-[4px]/foo",
      "-scroll-me-4/foo",
      "-scroll-me-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-mt (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "scroll-mt-4",
      "scroll-mt-[4px]",
      "-scroll-mt-4",
      "-scroll-mt-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-mt (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "scroll-mt",
      "scroll-mt-4/foo",
      "scroll-mt-[4px]/foo",
      "-scroll-mt-4/foo",
      "-scroll-mt-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-mr (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "scroll-mr-4",
      "scroll-mr-[4px]",
      "-scroll-mr-4",
      "-scroll-mr-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-mr (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "scroll-mr",
      "scroll-mr-4/foo",
      "scroll-mr-[4px]/foo",
      "-scroll-mr-4/foo",
      "-scroll-mr-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-mb (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "scroll-mb-4",
      "scroll-mb-[4px]",
      "-scroll-mb-4",
      "-scroll-mb-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-mb (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "scroll-mb",
      "scroll-mb-4/foo",
      "scroll-mb-[4px]/foo",
      "-scroll-mb-4/foo",
      "-scroll-mb-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-ml (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "scroll-ml-4",
      "scroll-ml-[4px]",
      "-scroll-ml-4",
      "-scroll-ml-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-ml (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "scroll-ml",
      "scroll-ml-4/foo",
      "scroll-ml-[4px]/foo",
      "-scroll-ml-4/foo",
      "-scroll-ml-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-p (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "scroll-p-4",
      "scroll-p-[4px]",
      "-scroll-p-4",
      "-scroll-p-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-p (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "scroll-p",
      "scroll-p-4/foo",
      "scroll-p-[4px]/foo",
      "-scroll-p-4/foo",
      "-scroll-p-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-px (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "scroll-px-4",
      "scroll-px-[4px]",
      "-scroll-px-4",
      "-scroll-px-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-px (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "scroll-px",
      "scroll-px-4/foo",
      "scroll-px-[4px]/foo",
      "-scroll-px-4/foo",
      "-scroll-px-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-py (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "scroll-py-4",
      "scroll-py-[4px]",
      "-scroll-py-4",
      "-scroll-py-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-py (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "scroll-py",
      "scroll-py-4/foo",
      "scroll-py-[4px]/foo",
      "-scroll-py-4/foo",
      "-scroll-py-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-ps (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "scroll-ps-4",
      "scroll-ps-[4px]",
      "-scroll-ps-4",
      "-scroll-ps-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-ps (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "scroll-ps",
      "scroll-ps-4/foo",
      "scroll-ps-[4px]/foo",
      "-scroll-ps-4/foo",
      "-scroll-ps-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-pe (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "scroll-pe-4",
      "scroll-pe-[4px]",
      "-scroll-pe-4",
      "-scroll-pe-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-pe (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "scroll-pe",
      "scroll-pe-4/foo",
      "scroll-pe-[4px]/foo",
      "-scroll-pe-4/foo",
      "-scroll-pe-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-pt (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "scroll-pt-4",
      "scroll-pt-[4px]",
      "-scroll-pt-4",
      "-scroll-pt-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-pt (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "scroll-pt",
      "scroll-pt-4/foo",
      "scroll-pt-[4px]/foo",
      "-scroll-pt-4/foo",
      "-scroll-pt-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-pr (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "scroll-pr-4",
      "scroll-pr-[4px]",
      "-scroll-pr-4",
      "-scroll-pr-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-pr (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "scroll-pr",
      "scroll-pr-4/foo",
      "scroll-pr-[4px]/foo",
      "-scroll-pr-4/foo",
      "-scroll-pr-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-pb (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "scroll-pb-4",
      "scroll-pb-[4px]",
      "-scroll-pb-4",
      "-scroll-pb-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-pb (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "scroll-pb",
      "scroll-pb-4/foo",
      "scroll-pb-[4px]/foo",
      "-scroll-pb-4/foo",
      "-scroll-pb-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-pl (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "scroll-pl-4",
      "scroll-pl-[4px]",
      "-scroll-pl-4",
      "-scroll-pl-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-pl (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "scroll-pl",
      "scroll-pl-4/foo",
      "scroll-pl-[4px]/foo",
      "-scroll-pl-4/foo",
      "-scroll-pl-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "list-style-position",
    "css": "@tailwind utilities;",
    "candidates": [
      "list-inside",
      "list-outside"
    ],
    "invalidCandidates": [
      "-list-inside",
      "-list-outside",
      "list-inside/foo",
      "list-outside/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "list (#1)",
    "css": "@tailwind utilities;",
    "candidates": [
      "list-none",
      "list-disc",
      "list-decimal",
      "list-[var(--value)]"
    ],
    "invalidCandidates": [
      "-list-none",
      "-list-disc",
      "-list-decimal",
      "-list-[var(--value)]",
      "list-none/foo",
      "list-disc/foo",
      "list-decimal/foo",
      "list-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "list (#2)",
    "css": "@theme {\n  --list-style-type-none: disc;\n}\n@tailwind utilities;",
    "candidates": [
      "list-none"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "list-image (#1)",
    "css": "@tailwind utilities;",
    "candidates": [
      "list-image-none",
      "list-image-[var(--value)]"
    ],
    "invalidCandidates": [
      "list-image",
      "-list-image-none",
      "-list-image-[var(--value)]",
      "list-image-none/foo",
      "list-image-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "list-image (#2)",
    "css": "@theme {\n  --list-style-image-none: url(../foo.png);\n}\n@tailwind utilities;",
    "candidates": [
      "list-image-none"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "appearance",
    "css": "@tailwind utilities;",
    "candidates": [
      "appearance-none",
      "appearance-auto"
    ],
    "invalidCandidates": [
      "appearance",
      "-appearance-none",
      "-appearance-auto",
      "appearance-none/foo",
      "appearance-auto/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "color-scheme",
    "css": "@tailwind utilities;",
    "candidates": [
      "scheme-normal",
      "scheme-dark",
      "scheme-light",
      "scheme-light-dark",
      "scheme-only-dark",
      "scheme-only-light"
    ],
    "invalidCandidates": [
      "scheme",
      "-scheme-dark",
      "-scheme-light",
      "-scheme-light-dark",
      "-scheme-dark-only",
      "-scheme-light-only"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "columns (#1)",
    "css": "@theme {\n  --container-3xs: 16rem;\n  --container-7xl: 80rem;\n}\n@tailwind utilities;",
    "candidates": [
      "columns-auto",
      "columns-3xs",
      "columns-7xl",
      "columns-4",
      "columns-99",
      "columns-[123]",
      "columns-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "columns (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "columns",
      "columns--4",
      "-columns-4",
      "-columns-[123]",
      "-columns-[var(--value)]",
      "columns-unknown",
      "columns-auto/foo",
      "columns-3xs/foo",
      "columns-7xl/foo",
      "columns-4/foo",
      "columns-99/foo",
      "columns-[123]/foo",
      "columns-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "columns (#3)",
    "css": "@theme {\n  --columns-auto: 3;\n}\n@tailwind utilities;",
    "candidates": [
      "columns-auto"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "break-before",
    "css": "@tailwind utilities;",
    "candidates": [
      "break-before-auto",
      "break-before-avoid",
      "break-before-all",
      "break-before-avoid-page",
      "break-before-page",
      "break-before-left",
      "break-before-right",
      "break-before-column"
    ],
    "invalidCandidates": [
      "break-before",
      "-break-before-auto",
      "-break-before-avoid",
      "-break-before-all",
      "-break-before-avoid-page",
      "-break-before-page",
      "-break-before-left",
      "-break-before-right",
      "-break-before-column",
      "break-before-auto/foo",
      "break-before-avoid/foo",
      "break-before-all/foo",
      "break-before-avoid-page/foo",
      "break-before-page/foo",
      "break-before-left/foo",
      "break-before-right/foo",
      "break-before-column/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "break-inside",
    "css": "@tailwind utilities;",
    "candidates": [
      "break-inside-auto",
      "break-inside-avoid",
      "break-inside-avoid-page",
      "break-inside-avoid-column"
    ],
    "invalidCandidates": [
      "break-inside",
      "-break-inside-auto",
      "-break-inside-avoid",
      "-break-inside-avoid-page",
      "-break-inside-avoid-column",
      "break-inside-auto/foo",
      "break-inside-avoid/foo",
      "break-inside-avoid-page/foo",
      "break-inside-avoid-column/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "break-after",
    "css": "@tailwind utilities;",
    "candidates": [
      "break-after-auto",
      "break-after-avoid",
      "break-after-all",
      "break-after-avoid-page",
      "break-after-page",
      "break-after-left",
      "break-after-right",
      "break-after-column"
    ],
    "invalidCandidates": [
      "break-after",
      "-break-after-auto",
      "-break-after-avoid",
      "-break-after-all",
      "-break-after-avoid-page",
      "-break-after-page",
      "-break-after-left",
      "-break-after-right",
      "-break-after-column",
      "break-after-auto/foo",
      "break-after-avoid/foo",
      "break-after-all/foo",
      "break-after-avoid-page/foo",
      "break-after-page/foo",
      "break-after-left/foo",
      "break-after-right/foo",
      "break-after-column/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "auto-cols (#1)",
    "css": "@tailwind utilities;",
    "candidates": [
      "auto-cols-auto",
      "auto-cols-min",
      "auto-cols-max",
      "auto-cols-fr",
      "auto-cols-[2fr]"
    ],
    "invalidCandidates": [
      "auto-cols",
      "-auto-cols-auto",
      "-auto-cols-[2fr]",
      "auto-cols-auto/foo",
      "auto-cols-min/foo",
      "auto-cols-max/foo",
      "auto-cols-fr/foo",
      "auto-cols-[2fr]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "auto-cols (#2)",
    "css": "@theme {\n  --grid-auto-columns-auto: 2fr;\n}\n@tailwind utilities;",
    "candidates": [
      "auto-cols-auto"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "grid-flow",
    "css": "@tailwind utilities;",
    "candidates": [
      "grid-flow-row",
      "grid-flow-col",
      "grid-flow-dense",
      "grid-flow-row-dense",
      "grid-flow-col-dense"
    ],
    "invalidCandidates": [
      "grid-flow",
      "-grid-flow-row",
      "-grid-flow-col",
      "-grid-flow-dense",
      "-grid-flow-row-dense",
      "-grid-flow-col-dense",
      "grid-flow-row/foo",
      "grid-flow-col/foo",
      "grid-flow-dense/foo",
      "grid-flow-row-dense/foo",
      "grid-flow-col-dense/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "auto-rows (#1)",
    "css": "@tailwind utilities;",
    "candidates": [
      "auto-rows-auto",
      "auto-rows-min",
      "auto-rows-max",
      "auto-rows-fr",
      "auto-rows-[2fr]"
    ],
    "invalidCandidates": [
      "auto-rows",
      "-auto-rows-auto",
      "-auto-rows-[2fr]",
      "auto-rows-auto/foo",
      "auto-rows-min/foo",
      "auto-rows-max/foo",
      "auto-rows-fr/foo",
      "auto-rows-[2fr]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "auto-rows (#2)",
    "css": "@theme {\n  --grid-auto-rows-auto: 2fr;\n}\n@tailwind utilities;",
    "candidates": [
      "auto-rows-auto"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "grid-cols (#1)",
    "css": "@tailwind utilities;",
    "candidates": [
      "grid-cols-none",
      "grid-cols-subgrid",
      "grid-cols-12",
      "grid-cols-99",
      "grid-cols-[123]"
    ],
    "invalidCandidates": [
      "grid-cols",
      "grid-cols-0",
      "-grid-cols-none",
      "-grid-cols-subgrid",
      "grid-cols--12",
      "-grid-cols-12",
      "-grid-cols-[123]",
      "grid-cols-unknown",
      "grid-cols-none/foo",
      "grid-cols-subgrid/foo",
      "grid-cols-12/foo",
      "grid-cols-99/foo",
      "grid-cols-[123]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "grid-cols (#2)",
    "css": "@theme {\n  --grid-template-columns-none: 200px 1fr;\n}\n@tailwind utilities;",
    "candidates": [
      "grid-cols-none"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "grid-rows (#1)",
    "css": "@tailwind utilities;",
    "candidates": [
      "grid-rows-none",
      "grid-rows-subgrid",
      "grid-rows-12",
      "grid-rows-99",
      "grid-rows-[123]"
    ],
    "invalidCandidates": [
      "grid-rows",
      "grid-rows-0",
      "-grid-rows-none",
      "-grid-rows-subgrid",
      "grid-rows--12",
      "-grid-rows-12",
      "-grid-rows-[123]",
      "grid-rows-unknown",
      "grid-rows-none/foo",
      "grid-rows-subgrid/foo",
      "grid-rows-12/foo",
      "grid-rows-99/foo",
      "grid-rows-[123]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "grid-rows (#2)",
    "css": "@theme {\n  --grid-template-rows-none: 200px 1fr;\n}\n@tailwind utilities;",
    "candidates": [
      "grid-rows-none"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "flex-direction",
    "css": "@tailwind utilities;",
    "candidates": [
      "flex-row",
      "flex-row-reverse",
      "flex-col",
      "flex-col-reverse"
    ],
    "invalidCandidates": [
      "-flex-row",
      "-flex-row-reverse",
      "-flex-col",
      "-flex-col-reverse",
      "flex-row/foo",
      "flex-row-reverse/foo",
      "flex-col/foo",
      "flex-col-reverse/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "flex-wrap",
    "css": "@tailwind utilities;",
    "candidates": [
      "flex-wrap",
      "flex-wrap-reverse",
      "flex-nowrap"
    ],
    "invalidCandidates": [
      "-flex-wrap",
      "-flex-wrap-reverse",
      "-flex-nowrap",
      "flex-wrap/foo",
      "flex-wrap-reverse/foo",
      "flex-nowrap/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "place-content",
    "css": "@tailwind utilities;",
    "candidates": [
      "place-content-center",
      "place-content-center-safe",
      "place-content-start",
      "place-content-end",
      "place-content-end-safe",
      "place-content-between",
      "place-content-around",
      "place-content-evenly",
      "place-content-baseline",
      "place-content-stretch"
    ],
    "invalidCandidates": [
      "place-content",
      "-place-content-center",
      "-place-content-start",
      "-place-content-end",
      "-place-content-between",
      "-place-content-around",
      "-place-content-evenly",
      "-place-content-baseline",
      "-place-content-stretch",
      "place-content-center/foo",
      "place-content-start/foo",
      "place-content-end/foo",
      "place-content-between/foo",
      "place-content-around/foo",
      "place-content-evenly/foo",
      "place-content-baseline/foo",
      "place-content-stretch/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "place-items",
    "css": "@tailwind utilities;",
    "candidates": [
      "place-items-start",
      "place-items-end",
      "place-items-end-safe",
      "place-items-center",
      "place-items-center-safe",
      "place-items-baseline",
      "place-items-stretch"
    ],
    "invalidCandidates": [
      "place-items",
      "-place-items-start",
      "-place-items-end",
      "-place-items-center",
      "-place-items-baseline",
      "-place-items-stretch",
      "place-items-start/foo",
      "place-items-end/foo",
      "place-items-center/foo",
      "place-items-baseline/foo",
      "place-items-stretch/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "align-content",
    "css": "@tailwind utilities;",
    "candidates": [
      "content-normal",
      "content-center",
      "content-center-safe",
      "content-start",
      "content-end",
      "content-end-safe",
      "content-between",
      "content-around",
      "content-evenly",
      "content-baseline",
      "content-stretch"
    ],
    "invalidCandidates": [
      "content",
      "-content-normal",
      "-content-center",
      "-content-start",
      "-content-end",
      "-content-between",
      "-content-around",
      "-content-evenly",
      "-content-baseline",
      "-content-stretch",
      "content-normal/foo",
      "content-center/foo",
      "content-start/foo",
      "content-end/foo",
      "content-between/foo",
      "content-around/foo",
      "content-evenly/foo",
      "content-baseline/foo",
      "content-stretch/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "items",
    "css": "@tailwind utilities;",
    "candidates": [
      "items-start",
      "items-end",
      "items-end-safe",
      "items-center",
      "items-center-safe",
      "items-baseline",
      "items-baseline-last",
      "items-stretch"
    ],
    "invalidCandidates": [
      "items",
      "-items-start",
      "-items-end",
      "-items-center",
      "-items-baseline",
      "-items-first-baseline",
      "-items-last-baseline",
      "-items-stretch",
      "items-start/foo",
      "items-end/foo",
      "items-center/foo",
      "items-baseline/foo",
      "items-stretch/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "justify",
    "css": "@tailwind utilities;",
    "candidates": [
      "justify-normal",
      "justify-start",
      "justify-end",
      "justify-end-safe",
      "justify-center",
      "justify-center-safe",
      "justify-between",
      "justify-around",
      "justify-evenly",
      "justify-stretch"
    ],
    "invalidCandidates": [
      "justify",
      "-justify-normal",
      "-justify-start",
      "-justify-end",
      "-justify-center",
      "-justify-between",
      "-justify-around",
      "-justify-evenly",
      "-justify-stretch",
      "justify-normal/foo",
      "justify-start/foo",
      "justify-end/foo",
      "justify-center/foo",
      "justify-between/foo",
      "justify-around/foo",
      "justify-evenly/foo",
      "justify-stretch/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "justify-items",
    "css": "@tailwind utilities;",
    "candidates": [
      "justify-items-start",
      "justify-items-end",
      "justify-items-end-safe",
      "justify-items-center",
      "justify-items-center-safe",
      "justify-items-stretch"
    ],
    "invalidCandidates": [
      "justify-items",
      "-justify-items-start",
      "-justify-items-end",
      "-justify-items-center",
      "-justify-items-stretch",
      "justify-items-start/foo",
      "justify-items-end/foo",
      "justify-items-center/foo",
      "justify-items-stretch/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "gap (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "gap-4",
      "gap-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "gap (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "gap",
      "-gap-4",
      "-gap-[4px]",
      "gap-4/foo",
      "gap-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "gap-x (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "gap-x-4",
      "gap-x-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "gap-x (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "gap-x",
      "-gap-x-4",
      "-gap-x-[4px]",
      "gap-x-4/foo",
      "gap-x-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "gap-y (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "gap-y-4",
      "gap-y-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "gap-y (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "gap-y",
      "-gap-y-4",
      "-gap-y-[4px]",
      "gap-y-4/foo",
      "gap-y-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "space-x (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "space-x-4",
      "space-x-[4px]",
      "-space-x-4"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "space-x (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "space-x",
      "space-x-4/foo",
      "space-x-[4px]/foo",
      "-space-x-4/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "space-y (#1)",
    "css": "@theme {\n  --spacing-4: 1rem;\n}\n@tailwind utilities;",
    "candidates": [
      "space-y-4",
      "space-y-[4px]",
      "-space-y-4"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "space-y (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "space-y",
      "space-y-4/foo",
      "space-y-[4px]/foo",
      "-space-y-4/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "space-x-reverse",
    "css": "@tailwind utilities;",
    "candidates": [
      "space-x-reverse"
    ],
    "invalidCandidates": [
      "-space-x-reverse",
      "space-x-reverse/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "space-y-reverse",
    "css": "@tailwind utilities;",
    "candidates": [
      "space-y-reverse"
    ],
    "invalidCandidates": [
      "-space-y-reverse",
      "space-y-reverse/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "divide-x",
    "css": "@tailwind utilities;",
    "candidates": [
      "divide-x",
      "divide-x-4",
      "divide-x-123",
      "divide-x-[4px]"
    ],
    "invalidCandidates": [
      "-divide-x",
      "divide-x--4",
      "-divide-x-4",
      "-divide-x-123",
      "divide-x-unknown",
      "divide-x/foo",
      "divide-x-4/foo",
      "divide-x-123/foo",
      "divide-x-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "divide-x with custom default border width (#1)",
    "css": "@theme {\n  --default-border-width: 2px;\n}\n@tailwind utilities;",
    "candidates": [
      "divide-x"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "divide-x with custom default border width (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "divide-x/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "divide-y",
    "css": "@tailwind utilities;",
    "candidates": [
      "divide-y",
      "divide-y-4",
      "divide-y-123",
      "divide-y-[4px]"
    ],
    "invalidCandidates": [
      "-divide-y",
      "divide-y--4",
      "-divide-y-4",
      "-divide-y-123",
      "divide-y-unknown",
      "divide-y/foo",
      "divide-y-4/foo",
      "divide-y-123/foo",
      "divide-y-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "divide-y with custom default border width (#1)",
    "css": "@theme {\n  --default-border-width: 2px;\n}\n@tailwind utilities;",
    "candidates": [
      "divide-y"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "divide-y with custom default border width (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "divide-y/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "divide-x-reverse",
    "css": "@tailwind utilities;",
    "candidates": [
      "divide-x-reverse"
    ],
    "invalidCandidates": [
      "-divide-x-reverse",
      "divide-x-reverse/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "divide-y-reverse",
    "css": "@tailwind utilities;",
    "candidates": [
      "divide-y-reverse"
    ],
    "invalidCandidates": [
      "-divide-y-reverse",
      "divide-y-reverse/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "divide-style",
    "css": "@tailwind utilities;",
    "candidates": [
      "divide-solid",
      "divide-dashed",
      "divide-dotted",
      "divide-double",
      "divide-none"
    ],
    "invalidCandidates": [
      "divide",
      "-divide-solid",
      "-divide-dashed",
      "-divide-dotted",
      "-divide-double",
      "-divide-none",
      "divide-solid/foo",
      "divide-dashed/foo",
      "divide-dotted/foo",
      "divide-double/foo",
      "divide-none/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "accent (#1)",
    "css": "@theme {\n  --color-red-500: #ef4444;\n  --accent-color-blue-500: #3b82f6;\n}\n@tailwind utilities;",
    "candidates": [
      "accent-red-500",
      "accent-red-500/50",
      "accent-red-500/2.25",
      "accent-red-500/2.5",
      "accent-red-500/2.75",
      "accent-red-500/[0.5]",
      "accent-red-500/[50%]",
      "accent-blue-500",
      "accent-current",
      "accent-current/50",
      "accent-current/[0.5]",
      "accent-current/[50%]",
      "accent-inherit",
      "accent-transparent",
      "accent-[#0088cc]",
      "accent-[#0088cc]/50",
      "accent-[#0088cc]/[0.5]",
      "accent-[#0088cc]/[50%]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "accent (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "accent",
      "-accent-red-500",
      "accent-red-500/-50",
      "-accent-red-500/50",
      "-accent-red-500/[0.5]",
      "-accent-red-500/[50%]",
      "-accent-current",
      "-accent-current/50",
      "-accent-current/[0.5]",
      "-accent-current/[50%]",
      "-accent-inherit",
      "-accent-transparent",
      "accent-[#0088cc]/-50",
      "-accent-[#0088cc]",
      "-accent-[#0088cc]/50",
      "-accent-[#0088cc]/[0.5]",
      "-accent-[#0088cc]/[50%]",
      "accent-red-500/foo",
      "accent-red-500/50/foo",
      "accent-red-500/[0.5]/foo",
      "accent-red-500/[50%]/foo",
      "accent-current/foo",
      "accent-current/50/foo",
      "accent-current/[0.5]/foo",
      "accent-current/[50%]/foo",
      "accent-inherit/foo",
      "accent-transparent/foo",
      "accent-[#0088cc]/foo",
      "accent-[#0088cc]/50/foo",
      "accent-[#0088cc]/[0.5]/foo",
      "accent-[#0088cc]/[50%]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "caret (#1)",
    "css": "@theme {\n  --color-red-500: #ef4444;\n  --caret-color-blue-500: #3b82f6;\n}\n@tailwind utilities;",
    "candidates": [
      "caret-red-500",
      "caret-red-500/50",
      "caret-red-500/2.25",
      "caret-red-500/2.5",
      "caret-red-500/2.75",
      "caret-red-500/[0.5]",
      "caret-red-500/[50%]",
      "caret-blue-500",
      "caret-current",
      "caret-current/50",
      "caret-current/[0.5]",
      "caret-current/[50%]",
      "caret-inherit",
      "caret-transparent",
      "caret-[#0088cc]",
      "caret-[#0088cc]/50",
      "caret-[#0088cc]/[0.5]",
      "caret-[#0088cc]/[50%]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "caret (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "caret",
      "-caret-red-500",
      "-caret-red-500/50",
      "-caret-red-500/[0.5]",
      "-caret-red-500/[50%]",
      "-caret-current",
      "-caret-current/50",
      "-caret-current/[0.5]",
      "-caret-current/[50%]",
      "-caret-inherit",
      "-caret-transparent",
      "-caret-[#0088cc]",
      "-caret-[#0088cc]/50",
      "-caret-[#0088cc]/[0.5]",
      "-caret-[#0088cc]/[50%]",
      "caret-red-500/foo",
      "caret-red-500/50/foo",
      "caret-red-500/[0.5]/foo",
      "caret-red-500/[50%]/foo",
      "caret-current/foo",
      "caret-current/50/foo",
      "caret-current/[0.5]/foo",
      "caret-current/[50%]/foo",
      "caret-inherit/foo",
      "caret-transparent/foo",
      "caret-[#0088cc]/foo",
      "caret-[#0088cc]/50/foo",
      "caret-[#0088cc]/[0.5]/foo",
      "caret-[#0088cc]/[50%]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "divide-color (#1)",
    "css": "@theme {\n  --color-red-500: #ef4444;\n  --border-color-best-blue: #6495ed;\n}\n@tailwind utilities;",
    "candidates": [
      "divide-red-500",
      "divide-red-500/50",
      "divide-red-500/2.25",
      "divide-red-500/2.5",
      "divide-red-500/2.75",
      "divide-red-500/[0.5]",
      "divide-red-500/[50%]",
      "divide-best-blue",
      "divide-current",
      "divide-current/50",
      "divide-current/[0.5]",
      "divide-current/[50%]",
      "divide-inherit",
      "divide-transparent",
      "divide-[#0088cc]",
      "divide-[#0088cc]/50",
      "divide-[#0088cc]/[0.5]",
      "divide-[#0088cc]/[50%]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "divide-color (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "divide",
      "-divide-red-500",
      "-divide-red-500/50",
      "-divide-red-500/[0.5]",
      "-divide-red-500/[50%]",
      "-divide-current",
      "-divide-current/50",
      "-divide-current/[0.5]",
      "-divide-current/[50%]",
      "-divide-inherit",
      "-divide-transparent",
      "-divide-[#0088cc]",
      "-divide-[#0088cc]/50",
      "-divide-[#0088cc]/[0.5]",
      "-divide-[#0088cc]/[50%]",
      "divide-red-500/foo",
      "divide-red-500/50/foo",
      "divide-red-500/[0.5]/foo",
      "divide-red-500/[50%]/foo",
      "divide-current/foo",
      "divide-current/50/foo",
      "divide-current/[0.5]/foo",
      "divide-current/[50%]/foo",
      "divide-inherit/foo",
      "divide-transparent/foo",
      "divide-[#0088cc]/foo",
      "divide-[#0088cc]/50/foo",
      "divide-[#0088cc]/[0.5]/foo",
      "divide-[#0088cc]/[50%]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "place-self",
    "css": "@tailwind utilities;",
    "candidates": [
      "place-self-auto",
      "place-self-start",
      "place-self-end",
      "place-self-end-safe",
      "place-self-center",
      "place-self-center-safe",
      "place-self-stretch"
    ],
    "invalidCandidates": [
      "place-self",
      "-place-self-auto",
      "-place-self-start",
      "-place-self-end",
      "-place-self-center",
      "-place-self-stretch",
      "place-self-auto/foo",
      "place-self-start/foo",
      "place-self-end/foo",
      "place-self-center/foo",
      "place-self-stretch/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "self",
    "css": "@tailwind utilities;",
    "candidates": [
      "self-auto",
      "self-start",
      "self-end",
      "self-end-safe",
      "self-center",
      "self-center-safe",
      "self-stretch",
      "self-baseline",
      "self-baseline-last"
    ],
    "invalidCandidates": [
      "self",
      "-self-auto",
      "-self-start",
      "-self-end",
      "-self-center",
      "-self-stretch",
      "-self-baseline",
      "self-auto/foo",
      "self-start/foo",
      "self-end/foo",
      "self-center/foo",
      "self-stretch/foo",
      "self-baseline/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "flexbox-grid",
    "name": "justify-self",
    "css": "@tailwind utilities;",
    "candidates": [
      "justify-self-auto",
      "justify-self-start",
      "justify-self-end",
      "justify-self-end-safe",
      "justify-self-center",
      "justify-self-center-safe",
      "justify-self-stretch",
      "justify-self-baseline"
    ],
    "invalidCandidates": [
      "justify-self",
      "-justify-self-auto",
      "-justify-self-start",
      "-justify-self-end",
      "-justify-self-center",
      "-justify-self-stretch",
      "-justify-self-baseline",
      "justify-self-auto/foo",
      "justify-self-start/foo",
      "justify-self-end/foo",
      "justify-self-center/foo",
      "justify-self-stretch/foo",
      "justify-self-baseline/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "overflow",
    "css": "@tailwind utilities;",
    "candidates": [
      "overflow-auto",
      "overflow-hidden",
      "overflow-clip",
      "overflow-visible",
      "overflow-scroll"
    ],
    "invalidCandidates": [
      "overflow",
      "-overflow-auto",
      "-overflow-hidden",
      "-overflow-clip",
      "-overflow-visible",
      "-overflow-scroll",
      "overflow-auto/foo",
      "overflow-hidden/foo",
      "overflow-clip/foo",
      "overflow-visible/foo",
      "overflow-scroll/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "overflow-x",
    "css": "@tailwind utilities;",
    "candidates": [
      "overflow-x-auto",
      "overflow-x-hidden",
      "overflow-x-clip",
      "overflow-x-visible",
      "overflow-x-scroll"
    ],
    "invalidCandidates": [
      "overflow-x",
      "-overflow-x-auto",
      "-overflow-x-hidden",
      "-overflow-x-clip",
      "-overflow-x-visible",
      "-overflow-x-scroll",
      "overflow-x-auto/foo",
      "overflow-x-hidden/foo",
      "overflow-x-clip/foo",
      "overflow-x-visible/foo",
      "overflow-x-scroll/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "overflow-y",
    "css": "@tailwind utilities;",
    "candidates": [
      "overflow-y-auto",
      "overflow-y-hidden",
      "overflow-y-clip",
      "overflow-y-visible",
      "overflow-y-scroll"
    ],
    "invalidCandidates": [
      "overflow-y",
      "-overflow-y-auto",
      "-overflow-y-hidden",
      "-overflow-y-clip",
      "-overflow-y-visible",
      "-overflow-y-scroll",
      "overflow-y-auto/foo",
      "overflow-y-hidden/foo",
      "overflow-y-clip/foo",
      "overflow-y-visible/foo",
      "overflow-y-scroll/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "overscroll",
    "css": "@tailwind utilities;",
    "candidates": [
      "overscroll-auto",
      "overscroll-contain",
      "overscroll-none"
    ],
    "invalidCandidates": [
      "overscroll",
      "-overscroll-auto",
      "-overscroll-contain",
      "-overscroll-none",
      "overscroll-auto/foo",
      "overscroll-contain/foo",
      "overscroll-none/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "overscroll-x",
    "css": "@tailwind utilities;",
    "candidates": [
      "overscroll-x-auto",
      "overscroll-x-contain",
      "overscroll-x-none"
    ],
    "invalidCandidates": [
      "overscroll-x",
      "-overscroll-x-auto",
      "-overscroll-x-contain",
      "-overscroll-x-none",
      "overscroll-x-auto/foo",
      "overscroll-x-contain/foo",
      "overscroll-x-none/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "overscroll-y",
    "css": "@tailwind utilities;",
    "candidates": [
      "overscroll-y-auto",
      "overscroll-y-contain",
      "overscroll-y-none"
    ],
    "invalidCandidates": [
      "overscroll-y",
      "-overscroll-y-auto",
      "-overscroll-y-contain",
      "-overscroll-y-none",
      "overscroll-y-auto/foo",
      "overscroll-y-contain/foo",
      "overscroll-y-none/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "scroll-behavior",
    "css": "@tailwind utilities;",
    "candidates": [
      "scroll-auto",
      "scroll-smooth"
    ],
    "invalidCandidates": [
      "scroll",
      "-scroll-auto",
      "-scroll-smooth",
      "scroll-auto/foo",
      "scroll-smooth/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "truncate",
    "css": "@tailwind utilities;",
    "candidates": [
      "truncate"
    ],
    "invalidCandidates": [
      "-truncate",
      "truncate/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "text-overflow",
    "css": "@tailwind utilities;",
    "candidates": [
      "text-ellipsis",
      "text-clip",
      "-text-ellipsis",
      "-text-clip",
      "text-ellipsis/foo",
      "text-clip/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "hyphens",
    "css": "@tailwind utilities;",
    "candidates": [
      "hyphens-none",
      "hyphens-manual",
      "hyphens-auto"
    ],
    "invalidCandidates": [
      "hyphens",
      "-hyphens-none",
      "-hyphens-manual",
      "-hyphens-auto",
      "hyphens-none/foo",
      "hyphens-manual/foo",
      "hyphens-auto/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "whitespace",
    "css": "@tailwind utilities;",
    "candidates": [
      "whitespace-normal",
      "whitespace-nowrap",
      "whitespace-pre",
      "whitespace-pre-line",
      "whitespace-pre-wrap",
      "whitespace-break-spaces"
    ],
    "invalidCandidates": [
      "whitespace",
      "-whitespace-normal",
      "-whitespace-nowrap",
      "-whitespace-pre",
      "-whitespace-pre-line",
      "-whitespace-pre-wrap",
      "-whitespace-break-spaces",
      "whitespace-normal/foo",
      "whitespace-nowrap/foo",
      "whitespace-pre/foo",
      "whitespace-pre-line/foo",
      "whitespace-pre-wrap/foo",
      "whitespace-break-spaces/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "text-wrap",
    "css": "@tailwind utilities;",
    "candidates": [
      "text-wrap",
      "text-nowrap",
      "text-balance",
      "text-pretty"
    ],
    "invalidCandidates": [
      "-text-wrap",
      "-text-nowrap",
      "-text-balance",
      "-text-pretty",
      "text-wrap/foo",
      "text-nowrap/foo",
      "text-balance/foo",
      "text-pretty/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "word-break",
    "css": "@tailwind utilities;",
    "candidates": [
      "break-normal",
      "break-words",
      "break-all",
      "break-keep"
    ],
    "invalidCandidates": [
      "-break-normal",
      "-break-words",
      "-break-all",
      "-break-keep",
      "break-normal/foo",
      "break-words/foo",
      "break-all/foo",
      "break-keep/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "overflow-wrap",
    "css": "@tailwind utilities;",
    "candidates": [
      "wrap-anywhere",
      "wrap-break-word",
      "wrap-normal"
    ],
    "invalidCandidates": [
      "-wrap-anywhere",
      "-wrap-break-word",
      "-wrap-normal",
      "wrap-anywhere/foo",
      "wrap-break-word/foo",
      "wrap-normal/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded (#1)",
    "css": "@theme {\n  --radius-sm: 0.125rem;\n  --radius: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "rounded",
      "rounded-full",
      "rounded-none",
      "rounded-sm",
      "rounded-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded (#2)",
    "css": "@theme {\n  --radius-full: 99999px;\n}\n@tailwind utilities;",
    "candidates": [
      "rounded-full"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded (#3)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "-rounded",
      "-rounded-full",
      "-rounded-none",
      "-rounded-sm",
      "-rounded-[4px]",
      "rounded/foo",
      "rounded-full/foo",
      "rounded-none/foo",
      "rounded-sm/foo",
      "rounded-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded-s (#1)",
    "css": "@theme {\n  --radius-none: 0px;\n  --radius-full: 9999px;\n  --radius-sm: 0.125rem;\n  --radius: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "rounded-s",
      "rounded-s-full",
      "rounded-s-none",
      "rounded-s-sm",
      "rounded-s-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded-s (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "-rounded-s",
      "-rounded-s-full",
      "-rounded-s-none",
      "-rounded-s-sm",
      "-rounded-s-[4px]",
      "rounded-s/foo",
      "rounded-s-full/foo",
      "rounded-s-none/foo",
      "rounded-s-sm/foo",
      "rounded-s-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded-e (#1)",
    "css": "@theme {\n  --radius-none: 0px;\n  --radius-full: 9999px;\n  --radius-sm: 0.125rem;\n  --radius: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "rounded-e",
      "rounded-e-full",
      "rounded-e-none",
      "rounded-e-sm",
      "rounded-e-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded-e (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "-rounded-e",
      "-rounded-e-full",
      "-rounded-e-none",
      "-rounded-e-sm",
      "-rounded-e-[4px]",
      "rounded-e/foo",
      "rounded-e-full/foo",
      "rounded-e-none/foo",
      "rounded-e-sm/foo",
      "rounded-e-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded-t (#1)",
    "css": "@theme {\n  --radius-none: 0px;\n  --radius-full: 9999px;\n  --radius-sm: 0.125rem;\n  --radius: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "rounded-t",
      "rounded-t-full",
      "rounded-t-none",
      "rounded-t-sm",
      "rounded-t-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded-t (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "-rounded-t",
      "-rounded-t-full",
      "-rounded-t-none",
      "-rounded-t-sm",
      "-rounded-t-[4px]",
      "rounded-t/foo",
      "rounded-t-full/foo",
      "rounded-t-none/foo",
      "rounded-t-sm/foo",
      "rounded-t-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded-r (#1)",
    "css": "@theme {\n  --radius-none: 0px;\n  --radius-full: 9999px;\n  --radius-sm: 0.125rem;\n  --radius: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "rounded-r",
      "rounded-r-full",
      "rounded-r-none",
      "rounded-r-sm",
      "rounded-r-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded-r (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "-rounded-r",
      "-rounded-r-full",
      "-rounded-r-none",
      "-rounded-r-sm",
      "-rounded-r-[4px]",
      "rounded-r/foo",
      "rounded-r-full/foo",
      "rounded-r-none/foo",
      "rounded-r-sm/foo",
      "rounded-r-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded-b (#1)",
    "css": "@theme {\n  --radius-none: 0px;\n  --radius-full: 9999px;\n  --radius-sm: 0.125rem;\n  --radius: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "rounded-b",
      "rounded-b-full",
      "rounded-b-none",
      "rounded-b-sm",
      "rounded-b-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded-b (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "-rounded-b",
      "-rounded-b-full",
      "-rounded-b-none",
      "-rounded-b-sm",
      "-rounded-b-[4px]",
      "rounded-b/foo",
      "rounded-b-full/foo",
      "rounded-b-none/foo",
      "rounded-b-sm/foo",
      "rounded-b-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded-l (#1)",
    "css": "@theme {\n  --radius-none: 0px;\n  --radius-full: 9999px;\n  --radius-sm: 0.125rem;\n  --radius: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "rounded-l",
      "rounded-l-full",
      "rounded-l-none",
      "rounded-l-sm",
      "rounded-l-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded-l (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "-rounded-l",
      "-rounded-l-full",
      "-rounded-l-none",
      "-rounded-l-sm",
      "-rounded-l-[4px]",
      "rounded-l/foo",
      "rounded-l-full/foo",
      "rounded-l-none/foo",
      "rounded-l-sm/foo",
      "rounded-l-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded-ss (#1)",
    "css": "@theme {\n  --radius-none: 0px;\n  --radius-full: 9999px;\n  --radius-sm: 0.125rem;\n  --radius: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "rounded-ss",
      "rounded-ss-full",
      "rounded-ss-none",
      "rounded-ss-sm",
      "rounded-ss-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded-ss (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "-rounded-ss",
      "-rounded-ss-full",
      "-rounded-ss-none",
      "-rounded-ss-sm",
      "-rounded-ss-[4px]",
      "rounded-ss/foo",
      "rounded-ss-full/foo",
      "rounded-ss-none/foo",
      "rounded-ss-sm/foo",
      "rounded-ss-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded-se (#1)",
    "css": "@theme {\n  --radius-none: 0px;\n  --radius-full: 9999px;\n  --radius-sm: 0.125rem;\n  --radius: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "rounded-se",
      "rounded-se-full",
      "rounded-se-none",
      "rounded-se-sm",
      "rounded-se-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded-se (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "-rounded-se",
      "-rounded-se-full",
      "-rounded-se-none",
      "-rounded-se-sm",
      "-rounded-se-[4px]",
      "rounded-se/foo",
      "rounded-se-full/foo",
      "rounded-se-none/foo",
      "rounded-se-sm/foo",
      "rounded-se-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded-ee (#1)",
    "css": "@theme {\n  --radius-none: 0px;\n  --radius-full: 9999px;\n  --radius-sm: 0.125rem;\n  --radius: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "rounded-ee",
      "rounded-ee-full",
      "rounded-ee-none",
      "rounded-ee-sm",
      "rounded-ee-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded-ee (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "-rounded-ee",
      "-rounded-ee-full",
      "-rounded-ee-none",
      "-rounded-ee-sm",
      "-rounded-ee-[4px]",
      "rounded-ee/foo",
      "rounded-ee-full/foo",
      "rounded-ee-none/foo",
      "rounded-ee-sm/foo",
      "rounded-ee-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded-es (#1)",
    "css": "@theme {\n  --radius-none: 0px;\n  --radius-full: 9999px;\n  --radius-sm: 0.125rem;\n  --radius: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "rounded-es",
      "rounded-es-full",
      "rounded-es-none",
      "rounded-es-sm",
      "rounded-es-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded-es (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "-rounded-es",
      "-rounded-es-full",
      "-rounded-es-none",
      "-rounded-es-sm",
      "-rounded-es-[4px]",
      "rounded-es/foo",
      "rounded-es-full/foo",
      "rounded-es-none/foo",
      "rounded-es-sm/foo",
      "rounded-es-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded-tl (#1)",
    "css": "@theme {\n  --radius-none: 0px;\n  --radius-full: 9999px;\n  --radius-sm: 0.125rem;\n  --radius: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "rounded-tl",
      "rounded-tl-full",
      "rounded-tl-none",
      "rounded-tl-sm",
      "rounded-tl-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded-tl (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "-rounded-tl",
      "-rounded-tl-full",
      "-rounded-tl-none",
      "-rounded-tl-sm",
      "-rounded-tl-[4px]",
      "rounded-tl/foo",
      "rounded-tl-full/foo",
      "rounded-tl-none/foo",
      "rounded-tl-sm/foo",
      "rounded-tl-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded-tr (#1)",
    "css": "@theme {\n  --radius-none: 0px;\n  --radius-full: 9999px;\n  --radius-sm: 0.125rem;\n  --radius: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "rounded-tr",
      "rounded-tr-full",
      "rounded-tr-none",
      "rounded-tr-sm",
      "rounded-tr-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded-tr (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "-rounded-tr",
      "-rounded-tr-full",
      "-rounded-tr-none",
      "-rounded-tr-sm",
      "-rounded-tr-[4px]",
      "rounded-tr/foo",
      "rounded-tr-full/foo",
      "rounded-tr-none/foo",
      "rounded-tr-sm/foo",
      "rounded-tr-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded-br (#1)",
    "css": "@theme {\n  --radius-none: 0px;\n  --radius-full: 9999px;\n  --radius-sm: 0.125rem;\n  --radius: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "rounded-br",
      "rounded-br-full",
      "rounded-br-none",
      "rounded-br-sm",
      "rounded-br-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded-br (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "-rounded-br",
      "-rounded-br-full",
      "-rounded-br-none",
      "-rounded-br-sm",
      "-rounded-br-[4px]",
      "rounded-br/foo",
      "rounded-br-full/foo",
      "rounded-br-none/foo",
      "rounded-br-sm/foo",
      "rounded-br-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded-bl (#1)",
    "css": "@theme {\n  --radius-none: 0px;\n  --radius-full: 9999px;\n  --radius-sm: 0.125rem;\n  --radius: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "rounded-bl",
      "rounded-bl-full",
      "rounded-bl-none",
      "rounded-bl-sm",
      "rounded-bl-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "rounded-bl (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "-rounded-bl",
      "-rounded-bl-full",
      "-rounded-bl-none",
      "-rounded-bl-sm",
      "-rounded-bl-[4px]",
      "rounded-bl/foo",
      "rounded-bl-full/foo",
      "rounded-bl-none/foo",
      "rounded-bl-sm/foo",
      "rounded-bl-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "border-style",
    "css": "@tailwind utilities;",
    "candidates": [
      "border-solid",
      "border-dashed",
      "border-dotted",
      "border-double",
      "border-hidden",
      "border-none"
    ],
    "invalidCandidates": [
      "-border-solid",
      "-border-dashed",
      "-border-dotted",
      "-border-double",
      "-border-hidden",
      "-border-none",
      "border-solid/foo",
      "border-dashed/foo",
      "border-dotted/foo",
      "border-double/foo",
      "border-hidden/foo",
      "border-none/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "border with custom default border width (#1)",
    "css": "@theme {\n  --default-border-width: 2px;\n}\n@tailwind utilities;",
    "candidates": [
      "border"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "border with custom default border width (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "-border",
      "border/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "backgrounds",
    "name": "bg (#1)",
    "css": "@theme {\n  --color-red-500: #ef4444;\n  --background-color-blue-500: #3b82f6;\n}\n@tailwind utilities;",
    "candidates": [
      "bg-red-500",
      "bg-red-500/50",
      "bg-red-500/2.25",
      "bg-red-500/2.5",
      "bg-red-500/2.75",
      "bg-red-500/[0.5]",
      "bg-red-500/[50%]",
      "bg-red-500/100",
      "bg-red-500/[100%]",
      "bg-blue-500",
      "bg-current",
      "bg-current/50",
      "bg-current/[0.5]",
      "bg-current/[50%]",
      "bg-current/[var(--bg-opacity)]",
      "bg-inherit",
      "bg-transparent",
      "bg-[#0088cc]",
      "bg-[#0088cc]/50",
      "bg-[#0088cc]/[0.5]",
      "bg-[#0088cc]/[50%]",
      "bg-[var(--some-var)]",
      "bg-[var(--some-var)]/50",
      "bg-[var(--some-var)]/[0.5]",
      "bg-[var(--some-var)]/[50%]",
      "bg-[color:var(--some-var)]",
      "bg-[color:var(--some-var)]/50",
      "bg-[color:var(--some-var)]/[0.5]",
      "bg-[color:var(--some-var)]/[50%]",
      "bg-none",
      "bg-linear-to-t",
      "bg-linear-to-tr",
      "bg-linear-to-r",
      "bg-linear-to-br",
      "bg-linear-to-b",
      "bg-linear-to-bl",
      "bg-linear-to-l",
      "bg-linear-to-tl",
      "bg-linear-45",
      "-bg-linear-45",
      "bg-linear-to-r/oklch",
      "bg-linear-to-r/oklab",
      "bg-linear-to-r/hsl",
      "bg-linear-to-r/srgb",
      "bg-linear-to-r/longer",
      "bg-linear-to-r/shorter",
      "bg-linear-to-r/increasing",
      "bg-linear-to-r/decreasing",
      "bg-linear-to-r/[in_hsl_longer_hue]",
      "bg-linear-45/oklab",
      "-bg-linear-45/oklab",
      "bg-linear-45/shorter",
      "bg-linear-45/[in_hsl_longer_hue]",
      "bg-conic/oklch",
      "bg-conic/oklab",
      "bg-conic/hsl",
      "bg-conic/srgb",
      "bg-conic/longer",
      "bg-conic/shorter",
      "bg-conic/increasing",
      "bg-conic/decreasing",
      "bg-conic/[in_hsl_longer_hue]",
      "bg-conic-45/oklab",
      "-bg-conic-45/oklab",
      "bg-conic-45/shorter",
      "bg-conic-45/[in_hsl_longer_hue]",
      "bg-radial/oklch",
      "bg-radial/oklab",
      "bg-radial/hsl",
      "bg-radial/srgb",
      "bg-radial/longer",
      "bg-radial/shorter",
      "bg-radial/increasing",
      "bg-radial/decreasing",
      "bg-radial/[in_hsl_longer_hue]",
      "bg-radial-[circle_at_center]",
      "bg-linear-to-r/[longer]",
      "bg-[url(/image.png)]",
      "bg-[url:var(--my-url)]",
      "bg-[linear-gradient(to_bottom,red,blue)]",
      "bg-[image:var(--my-gradient)]",
      "bg-linear-[125deg]",
      "bg-linear-[1.3rad]",
      "bg-linear-[to_bottom]",
      "-bg-linear-[125deg]",
      "-bg-linear-[1.3rad]",
      "bg-auto",
      "bg-cover",
      "bg-contain",
      "bg-[cover]",
      "bg-[contain]",
      "bg-[size:120px_120px]",
      "bg-fixed",
      "bg-local",
      "bg-scroll",
      "bg-top",
      "bg-top-left",
      "bg-top-right",
      "bg-bottom",
      "bg-bottom-left",
      "bg-bottom-right",
      "bg-left",
      "bg-right",
      "bg-center",
      "bg-[50%]",
      "bg-[120px]",
      "bg-[120px_120px]",
      "bg-[length:120px_120px]",
      "bg-[position:120px_120px]",
      "bg-[size:120px_120px]",
      "bg-right-top",
      "bg-right-bottom",
      "bg-left-bottom",
      "bg-left-top",
      "bg-repeat",
      "bg-no-repeat",
      "bg-repeat-x",
      "bg-repeat-y",
      "bg-repeat-round",
      "bg-repeat-space"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "backgrounds",
    "name": "bg (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "bg",
      "bg-unknown",
      "-bg-red-500",
      "-bg-red-500/50",
      "-bg-red-500/[0.5]",
      "-bg-red-500/[50%]",
      "-bg-current",
      "-bg-current/50",
      "-bg-current/[0.5]",
      "-bg-current/[50%]",
      "-bg-inherit",
      "-bg-transparent",
      "-bg-[#0088cc]",
      "-bg-[#0088cc]/50",
      "-bg-[#0088cc]/[0.5]",
      "-bg-[#0088cc]/[50%]",
      "-bg-none",
      "-bg-gradient-to-br",
      "-bg-linear-to-br",
      "-bg-linear-[to_bottom]",
      "-bg-auto",
      "-bg-cover",
      "-bg-contain",
      "-bg-fixed",
      "-bg-local",
      "-bg-scroll",
      "-bg-center",
      "-bg-top",
      "-bg-right-top",
      "-bg-right-bottom",
      "-bg-bottom",
      "-bg-left-bottom",
      "-bg-left",
      "-bg-left-top",
      "-bg-repeat",
      "-bg-no-repeat",
      "-bg-repeat-x",
      "-bg-repeat-y",
      "-bg-round",
      "-bg-space",
      "bg-none/foo",
      "bg-[url(/image.png)]/foo",
      "bg-[url:var(--my-url)]/foo",
      "bg-[linear-gradient(to_bottom,red,blue)]/foo",
      "bg-[image:var(--my-gradient)]/foo",
      "bg-linear-[to_bottom]/hsl",
      "bg-conic-[45deg]/hsl",
      "bg-conic-[circle_at_center]/hsl",
      "bg-auto/foo",
      "bg-cover/foo",
      "bg-contain/foo",
      "bg-[cover]/foo",
      "bg-[contain]/foo",
      "bg-[size:120px_120px]/foo",
      "bg-fixed/foo",
      "bg-local/foo",
      "bg-scroll/foo",
      "bg-center/foo",
      "bg-top/foo",
      "bg-right-top/foo",
      "bg-right-bottom/foo",
      "bg-bottom/foo",
      "bg-left-bottom/foo",
      "bg-left/foo",
      "bg-left-top/foo",
      "bg-[50%]/foo",
      "bg-[120px]/foo",
      "bg-[120px_120px]/foo",
      "bg-[length:120px_120px]/foo",
      "bg-[position:120px_120px]/foo",
      "bg-[size:120px_120px]/foo",
      "bg-repeat/foo",
      "bg-no-repeat/foo",
      "bg-repeat-x/foo",
      "bg-repeat-y/foo",
      "bg-round/foo",
      "bg-space/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "backgrounds",
    "name": "bg (#3)",
    "css": "@theme reference {\n  --opacity-half: 0.5;\n  --opacity-custom: var(--custom-opacity);\n}\n@tailwind utilities;",
    "candidates": [
      "bg-current/half",
      "bg-current/custom",
      "[color:red]/half"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "backgrounds",
    "name": "bg-position (#1)",
    "css": "@theme {\n  --color-red-500: #ef4444;\n}\n@tailwind utilities;",
    "candidates": [
      "bg-position-[120px]",
      "bg-position-[120px_120px]",
      "bg-position-[var(--some-var)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "backgrounds",
    "name": "bg-position (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "bg-position",
      "bg-position/foo",
      "-bg-position",
      "-bg-position/foo",
      "bg-position-[120px_120px]/foo",
      "-bg-position-[120px_120px]",
      "-bg-position-[120px_120px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "backgrounds",
    "name": "bg-size (#1)",
    "css": "@theme {\n  --color-red-500: #ef4444;\n}\n@tailwind utilities;",
    "candidates": [
      "bg-size-[120px]",
      "bg-size-[120px_120px]",
      "bg-size-[var(--some-var)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "backgrounds",
    "name": "bg-size (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "bg-size",
      "bg-size/foo",
      "-bg-size",
      "-bg-size/foo",
      "bg-size-[120px_120px]/foo",
      "-bg-size-[120px_120px]",
      "-bg-size-[120px_120px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "backgrounds",
    "name": "from (#1)",
    "css": "@theme {\n  --color-red-500: #ef4444;\n}\n@tailwind utilities;",
    "candidates": [
      "from-red-500",
      "from-red-500/50",
      "from-red-500/[0.5]",
      "from-red-500/[50%]",
      "from-current",
      "from-current/50",
      "from-current/[0.5]",
      "from-current/[50%]",
      "from-inherit",
      "from-transparent",
      "from-[#0088cc]",
      "from-[#0088cc]/50",
      "from-[#0088cc]/[0.5]",
      "from-[#0088cc]/[50%]",
      "from-[var(--my-color)]",
      "from-[var(--my-color)]/50",
      "from-[var(--my-color)]/[0.5]",
      "from-[var(--my-color)]/[50%]",
      "from-[color:var(--my-color)]",
      "from-[color:var(--my-color)]/50",
      "from-[color:var(--my-color)]/[0.5]",
      "from-[color:var(--my-color)]/[50%]",
      "from-0%",
      "from-5%",
      "from-100%",
      "from-[50%]",
      "from-[50px]",
      "from-[length:var(--my-position)]",
      "from-[percentage:var(--my-position)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "backgrounds",
    "name": "from (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "from",
      "from-25.%",
      "from-25.0%",
      "from-123",
      "from--123",
      "from--5%",
      "from-unknown",
      "from-unknown%",
      "-from-red-500",
      "-from-red-500/50",
      "-from-red-500/[0.5]",
      "-from-red-500/[50%]",
      "-from-current",
      "-from-current/50",
      "-from-current/[0.5]",
      "-from-current/[50%]",
      "-from-inherit",
      "-from-transparent",
      "-from-[#0088cc]",
      "-from-[#0088cc]/50",
      "-from-[#0088cc]/[0.5]",
      "-from-[#0088cc]/[50%]",
      "-from-0%",
      "-from-5%",
      "-from-100%"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "backgrounds",
    "name": "via (#1)",
    "css": "@theme {\n  --color-red-500: #ef4444;\n}\n@tailwind utilities;",
    "candidates": [
      "via-red-500",
      "via-red-500/50",
      "via-red-500/[0.5]",
      "via-red-500/[50%]",
      "via-current",
      "via-current/50",
      "via-current/[0.5]",
      "via-current/[50%]",
      "via-inherit",
      "via-transparent",
      "via-[#0088cc]",
      "via-[#0088cc]/50",
      "via-[#0088cc]/[0.5]",
      "via-[#0088cc]/[50%]",
      "via-[var(--my-color)]",
      "via-[var(--my-color)]/50",
      "via-[var(--my-color)]/[0.5]",
      "via-[var(--my-color)]/[50%]",
      "via-[color:var(--my-color)]",
      "via-[color:var(--my-color)]/50",
      "via-[color:var(--my-color)]/[0.5]",
      "via-[color:var(--my-color)]/[50%]",
      "via-0%",
      "via-5%",
      "via-100%",
      "via-[50%]",
      "via-[50px]",
      "via-[length:var(--my-position)]",
      "via-[percentage:var(--my-position)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "backgrounds",
    "name": "via (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "via",
      "via-123",
      "via--123",
      "via--5%",
      "via-unknown",
      "via-unknown%",
      "-via-red-500",
      "-via-red-500/50",
      "-via-red-500/[0.5]",
      "-via-red-500/[50%]",
      "-via-current",
      "-via-current/50",
      "-via-current/[0.5]",
      "-via-current/[50%]",
      "-via-inherit",
      "-via-transparent",
      "-via-[#0088cc]",
      "-via-[#0088cc]/50",
      "-via-[#0088cc]/[0.5]",
      "-via-[#0088cc]/[50%]",
      "-via-0%",
      "-via-5%",
      "-via-100%"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "backgrounds",
    "name": "to (#1)",
    "css": "@theme {\n  --color-red-500: #ef4444;\n}\n@tailwind utilities;",
    "candidates": [
      "to-red-500",
      "to-red-500/50",
      "to-red-500/[0.5]",
      "to-red-500/[50%]",
      "to-current",
      "to-current/50",
      "to-current/[0.5]",
      "to-current/[50%]",
      "to-inherit",
      "to-transparent",
      "to-[#0088cc]",
      "to-[#0088cc]/50",
      "to-[#0088cc]/[0.5]",
      "to-[#0088cc]/[50%]",
      "to-[var(--my-color)]",
      "to-[var(--my-color)]/50",
      "to-[var(--my-color)]/[0.5]",
      "to-[var(--my-color)]/[50%]",
      "to-[color:var(--my-color)]",
      "to-[color:var(--my-color)]/50",
      "to-[color:var(--my-color)]/[0.5]",
      "to-[color:var(--my-color)]/[50%]",
      "to-0%",
      "to-5%",
      "to-100%",
      "to-[50%]",
      "to-[50px]",
      "to-[length:var(--my-position)]",
      "to-[percentage:var(--my-position)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "backgrounds",
    "name": "to (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "to",
      "to-123",
      "to--123",
      "to--5%",
      "to-unknown",
      "to-unknown%",
      "-to-red-500",
      "-to-red-500/50",
      "-to-red-500/[0.5]",
      "-to-red-500/[50%]",
      "-to-current",
      "-to-current/50",
      "-to-current/[0.5]",
      "-to-current/[50%]",
      "-to-inherit",
      "-to-transparent",
      "-to-[#0088cc]",
      "-to-[#0088cc]/50",
      "-to-[#0088cc]/[0.5]",
      "-to-[#0088cc]/[50%]",
      "-to-0%",
      "-to-5%",
      "-to-100%"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask (#1)",
    "css": "@theme {\n  --color-red-500: #ef4444;\n}\n@tailwind utilities;",
    "candidates": [
      "mask-none",
      "mask-[linear-gradient(#ffff,#0000)]",
      "mask-[url(http://example.com)]",
      "mask-[var(--some-var)]",
      "mask-[image:var(--some-var)]",
      "mask-[url:var(--some-var)]",
      "mask-add",
      "mask-subtract",
      "mask-intersect",
      "mask-exclude",
      "mask-alpha",
      "mask-luminance",
      "mask-match",
      "mask-type-alpha",
      "mask-type-luminance",
      "mask-auto",
      "mask-cover",
      "mask-contain",
      "mask-[cover]",
      "mask-[contain]",
      "mask-[size:120px_120px]",
      "mask-center",
      "mask-top",
      "mask-top-right",
      "mask-top-left",
      "mask-bottom",
      "mask-bottom-right",
      "mask-bottom-left",
      "mask-left",
      "mask-right",
      "mask-center",
      "mask-[50%]",
      "mask-[120px]",
      "mask-[120px_120px]",
      "mask-[length:120px_120px]",
      "mask-[position:120px_120px]",
      "mask-repeat",
      "mask-no-repeat",
      "mask-repeat-x",
      "mask-repeat-y",
      "mask-repeat-round",
      "mask-repeat-space"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "mask",
      "mask-unknown",
      "-mask-none",
      "mask-none/foo",
      "-mask-[var(--some-var)]",
      "mask-[var(--some-var)]/foo",
      "-mask-[image:var(--some-var)]",
      "mask-[image:var(--some-var)]/foo",
      "-mask-[url:var(--some-var)]",
      "mask-[url:var(--some-var)]/foo",
      "-mask-add",
      "-mask-subtract",
      "-mask-intersect",
      "-mask-exclude",
      "mask-add/foo",
      "mask-subtract/foo",
      "mask-intersect/foo",
      "mask-exclude/foo",
      "-mask-alpha",
      "-mask-luminance",
      "-mask-match",
      "mask-alpha/foo",
      "mask-luminance/foo",
      "mask-match/foo",
      "-mask-type-alpha",
      "-mask-type-luminance",
      "mask-type-alpha/foo",
      "mask-type-luminance/foo",
      "-mask-auto",
      "-mask-cover",
      "-mask-contain",
      "-mask-auto/foo",
      "-mask-cover/foo",
      "-mask-contain/foo",
      "-mask-center",
      "-mask-top",
      "-mask-right-top",
      "-mask-right-bottom",
      "-mask-bottom",
      "-mask-left-bottom",
      "-mask-left",
      "-mask-left-top",
      "-mask-center/foo",
      "-mask-top/foo",
      "-mask-right-top/foo",
      "-mask-right-bottom/foo",
      "-mask-bottom/foo",
      "-mask-left-bottom/foo",
      "-mask-left/foo",
      "-mask-left-top/foo",
      "mask-repeat/foo",
      "mask-no-repeat/foo",
      "mask-repeat-x/foo",
      "mask-repeat-y/foo",
      "mask-round/foo",
      "mask-space/foo",
      "-mask-repeat",
      "-mask-no-repeat",
      "-mask-repeat-x",
      "-mask-repeat-y",
      "-mask-round",
      "-mask-space",
      "-mask-repeat/foo",
      "-mask-no-repeat/foo",
      "-mask-repeat-x/foo",
      "-mask-repeat-y/foo",
      "-mask-round/foo",
      "-mask-space/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask (#3)",
    "css": "@theme reference {\n  --opacity-half: 0.5;\n  --opacity-custom: var(--custom-opacity);\n}\n@tailwind utilities;",
    "candidates": [
      "mask-current/half",
      "mask-current/custom",
      "[color:red]/half"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-position (#1)",
    "css": "@theme {\n  --color-red-500: #ef4444;\n}\n@tailwind utilities;",
    "candidates": [
      "mask-position-[120px]",
      "mask-position-[120px_120px]",
      "mask-position-[var(--some-var)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-position (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "mask-position",
      "mask-position/foo",
      "-mask-position",
      "-mask-position/foo",
      "mask-position-[120px_120px]/foo",
      "-mask-position-[120px_120px]",
      "-mask-position-[120px_120px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-size (#1)",
    "css": "@theme {\n  --color-red-500: #ef4444;\n}\n@tailwind utilities;",
    "candidates": [
      "mask-size-[120px]",
      "mask-size-[120px_120px]",
      "mask-size-[var(--some-var)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-size (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "mask-size",
      "mask-size/foo",
      "-mask-size",
      "-mask-size/foo",
      "mask-size-[120px_120px]/foo",
      "-mask-size-[120px_120px]",
      "-mask-size-[120px_120px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-t-from",
    "css": "@theme {\n  --spacing: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "mask-t-from-0",
      "mask-t-from-1.5",
      "mask-t-from-2",
      "mask-t-from-0%",
      "mask-t-from-2%",
      "mask-t-from-[0px]",
      "mask-t-from-[0%]",
      "mask-t-from-(--my-var)",
      "mask-t-from-(color:--my-var)",
      "mask-t-from-(length:--my-var)"
    ],
    "invalidCandidates": [
      "mask-t-from",
      "mask-t-from-2.8175",
      "mask-t-from--1.5",
      "mask-t-from--2",
      "mask-t-from-2.5%",
      "mask-t-from--5%",
      "mask-t-from-unknown",
      "mask-t-from-unknown%",
      "-mask-t-from-0",
      "-mask-t-from-1.5",
      "-mask-t-from-2",
      "-mask-t-from-0%",
      "-mask-t-from-2%",
      "-mask-t-from-[0px]",
      "-mask-t-from-[0%]",
      "-mask-t-from-(--my-var)",
      "-mask-t-from-(color:--my-var)",
      "-mask-t-from-(length:--my-var)",
      "mask-l-from-[-25%]",
      "mask-l-from-[25%]/foo",
      "mask-l-from-[-25%]/foo",
      "-mask-l-from-[-25%]",
      "-mask-l-from-[25%]/foo",
      "-mask-l-from-[-25%]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-t-to",
    "css": "@theme {\n  --spacing: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "mask-t-to-0",
      "mask-t-to-1.5",
      "mask-t-to-2",
      "mask-t-to-0%",
      "mask-t-to-2%",
      "mask-t-to-[0px]",
      "mask-t-to-[0%]",
      "mask-t-to-(--my-var)",
      "mask-t-to-(color:--my-var)",
      "mask-t-to-(length:--my-var)"
    ],
    "invalidCandidates": [
      "mask-t-to",
      "mask-t-to-2.8175",
      "mask-t-to--1.5",
      "mask-t-to--2",
      "mask-t-to-2.5%",
      "mask-t-to--5%",
      "mask-t-to-unknown",
      "mask-t-to-unknown%",
      "-mask-t-to-0",
      "-mask-t-to-1.5",
      "-mask-t-to-2",
      "-mask-t-to-0%",
      "-mask-t-to-2%",
      "-mask-t-to-[0px]",
      "-mask-t-to-[0%]",
      "-mask-t-to-(--my-var)",
      "-mask-t-to-(color:--my-var)",
      "-mask-t-to-(length:--my-var)",
      "mask-l-from-[-25%]",
      "mask-l-from-[25%]/foo",
      "mask-l-from-[-25%]/foo",
      "-mask-l-from-[-25%]",
      "-mask-l-from-[25%]/foo",
      "-mask-l-from-[-25%]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-r-from",
    "css": "@theme {\n  --spacing: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "mask-r-from-0",
      "mask-r-from-1.5",
      "mask-r-from-2",
      "mask-r-from-0%",
      "mask-r-from-2%",
      "mask-r-from-[0px]",
      "mask-r-from-[0%]",
      "mask-r-from-(--my-var)",
      "mask-r-from-(color:--my-var)",
      "mask-r-from-(length:--my-var)"
    ],
    "invalidCandidates": [
      "mask-r-from",
      "mask-r-from-2.8175",
      "mask-r-from--1.5",
      "mask-r-from--2",
      "mask-r-from-2.5%",
      "mask-r-from--5%",
      "mask-r-from-unknown",
      "mask-r-from-unknown%",
      "-mask-r-from-0",
      "-mask-r-from-1.5",
      "-mask-r-from-2",
      "-mask-r-from-0%",
      "-mask-r-from-2%",
      "-mask-r-from-[0px]",
      "-mask-r-from-[0%]",
      "-mask-r-from-(--my-var)",
      "-mask-r-from-(color:--my-var)",
      "-mask-r-from-(length:--my-var)",
      "mask-r-from-[-25%]",
      "mask-r-from-[25%]/foo",
      "mask-r-from-[-25%]/foo",
      "-mask-r-from-[-25%]",
      "-mask-r-from-[25%]/foo",
      "-mask-r-from-[-25%]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-r-to",
    "css": "@theme {\n  --spacing: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "mask-r-to-0",
      "mask-r-to-1.5",
      "mask-r-to-2",
      "mask-r-to-0%",
      "mask-r-to-2%",
      "mask-r-to-[0px]",
      "mask-r-to-[0%]",
      "mask-r-to-(--my-var)",
      "mask-r-to-(color:--my-var)",
      "mask-r-to-(length:--my-var)"
    ],
    "invalidCandidates": [
      "mask-r-to",
      "mask-r-to-2.8175",
      "mask-r-to--1.5",
      "mask-r-to--2",
      "mask-r-to-2.5%",
      "mask-r-to--5%",
      "mask-r-to-unknown",
      "mask-r-to-unknown%",
      "-mask-r-to-0",
      "-mask-r-to-1.5",
      "-mask-r-to-2",
      "-mask-r-to-0%",
      "-mask-r-to-2%",
      "-mask-r-to-[0px]",
      "-mask-r-to-[0%]",
      "-mask-r-to-(--my-var)",
      "-mask-r-to-(color:--my-var)",
      "-mask-r-to-(length:--my-var)",
      "mask-r-to-[-25%]",
      "mask-r-to-[25%]/foo",
      "mask-r-to-[-25%]/foo",
      "-mask-r-to-[-25%]",
      "-mask-r-to-[25%]/foo",
      "-mask-r-to-[-25%]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-b-from",
    "css": "@theme {\n  --spacing: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "mask-b-from-0",
      "mask-b-from-1.5",
      "mask-b-from-2",
      "mask-b-from-0%",
      "mask-b-from-2%",
      "mask-b-from-[0px]",
      "mask-b-from-[0%]",
      "mask-b-from-(--my-var)",
      "mask-b-from-(color:--my-var)",
      "mask-b-from-(length:--my-var)"
    ],
    "invalidCandidates": [
      "mask-b-from",
      "mask-b-from-2.8175",
      "mask-b-from--1.5",
      "mask-b-from--2",
      "mask-b-from-2.5%",
      "mask-b-from--5%",
      "mask-b-from-unknown",
      "mask-b-from-unknown%",
      "-mask-b-from-0",
      "-mask-b-from-1.5",
      "-mask-b-from-2",
      "-mask-b-from-0%",
      "-mask-b-from-2%",
      "-mask-b-from-[0px]",
      "-mask-b-from-[0%]",
      "-mask-b-from-(--my-var)",
      "-mask-b-from-(color:--my-var)",
      "-mask-b-from-(length:--my-var)",
      "mask-b-from-[-25%]",
      "mask-b-from-[25%]/foo",
      "mask-b-from-[-25%]/foo",
      "-mask-b-from-[-25%]",
      "-mask-b-from-[25%]/foo",
      "-mask-b-from-[-25%]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-b-to",
    "css": "@theme {\n  --spacing: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "mask-b-to-0",
      "mask-b-to-1.5",
      "mask-b-to-2",
      "mask-b-to-0%",
      "mask-b-to-2%",
      "mask-b-to-[0px]",
      "mask-b-to-[0%]",
      "mask-b-to-(--my-var)",
      "mask-b-to-(color:--my-var)",
      "mask-b-to-(length:--my-var)"
    ],
    "invalidCandidates": [
      "mask-b-to",
      "mask-b-to-2.8175",
      "mask-b-to--1.5",
      "mask-b-to--2",
      "mask-b-to-2.5%",
      "mask-b-to--5%",
      "mask-b-to-unknown",
      "mask-b-to-unknown%",
      "-mask-b-to-0",
      "-mask-b-to-1.5",
      "-mask-b-to-2",
      "-mask-b-to-0%",
      "-mask-b-to-2%",
      "-mask-b-to-[0px]",
      "-mask-b-to-[0%]",
      "-mask-b-to-(--my-var)",
      "-mask-b-to-(color:--my-var)",
      "-mask-b-to-(length:--my-var)",
      "mask-b-to-[-25%]",
      "mask-b-to-[25%]/foo",
      "mask-b-to-[-25%]/foo",
      "-mask-b-to-[-25%]",
      "-mask-b-to-[25%]/foo",
      "-mask-b-to-[-25%]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-l-from",
    "css": "@theme {\n  --spacing: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "mask-l-from-0",
      "mask-l-from-1.5",
      "mask-l-from-2",
      "mask-l-from-0%",
      "mask-l-from-2%",
      "mask-l-from-[0px]",
      "mask-l-from-[0%]",
      "mask-l-from-(--my-var)",
      "mask-l-from-(color:--my-var)",
      "mask-l-from-(length:--my-var)"
    ],
    "invalidCandidates": [
      "mask-l-from",
      "mask-l-from-2.8175",
      "mask-l-from--1.5",
      "mask-l-from--2",
      "mask-l-from-2.5%",
      "mask-l-from--5%",
      "mask-l-from-unknown",
      "mask-l-from-unknown%",
      "-mask-l-from-0",
      "-mask-l-from-1.5",
      "-mask-l-from-2",
      "-mask-l-from-0%",
      "-mask-l-from-2%",
      "-mask-l-from-[0px]",
      "-mask-l-from-[0%]",
      "-mask-l-from-(--my-var)",
      "-mask-l-from-(color:--my-var)",
      "-mask-l-from-(length:--my-var)",
      "mask-l-from-[-25%]",
      "mask-l-from-[25%]/foo",
      "mask-l-from-[-25%]/foo",
      "-mask-l-from-[-25%]",
      "-mask-l-from-[25%]/foo",
      "-mask-l-from-[-25%]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-l-to",
    "css": "@theme {\n  --spacing: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "mask-l-to-0",
      "mask-l-to-1.5",
      "mask-l-to-2",
      "mask-l-to-0%",
      "mask-l-to-2%",
      "mask-l-to-[0px]",
      "mask-l-to-[0%]",
      "mask-l-to-(--my-var)",
      "mask-l-to-(color:--my-var)",
      "mask-l-to-(length:--my-var)"
    ],
    "invalidCandidates": [
      "mask-l-to",
      "mask-l-to-2.8175",
      "mask-l-to--1.5",
      "mask-l-to--2",
      "mask-l-to-2.5%",
      "mask-l-to--5%",
      "mask-l-to-unknown",
      "mask-l-to-unknown%",
      "-mask-l-to-0",
      "-mask-l-to-1.5",
      "-mask-l-to-2",
      "-mask-l-to-0%",
      "-mask-l-to-2%",
      "-mask-l-to-[0px]",
      "-mask-l-to-[0%]",
      "-mask-l-to-(--my-var)",
      "-mask-l-to-(color:--my-var)",
      "-mask-l-to-(length:--my-var)",
      "mask-l-to-[-25%]",
      "mask-l-to-[25%]/foo",
      "mask-l-to-[-25%]/foo",
      "-mask-l-to-[-25%]",
      "-mask-l-to-[25%]/foo",
      "-mask-l-to-[-25%]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-x-from",
    "css": "@theme {\n  --spacing: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "mask-x-from-0",
      "mask-x-from-1.5",
      "mask-x-from-2",
      "mask-x-from-0%",
      "mask-x-from-2%",
      "mask-x-from-[0px]",
      "mask-x-from-[0%]",
      "mask-x-from-(--my-var)",
      "mask-x-from-(color:--my-var)",
      "mask-x-from-(length:--my-var)"
    ],
    "invalidCandidates": [
      "mask-x-from",
      "mask-x-from-2.8175",
      "mask-x-from--1.5",
      "mask-x-from--2",
      "mask-x-from-2.5%",
      "mask-x-from--5%",
      "mask-x-from-unknown",
      "mask-x-from-unknown%",
      "-mask-x-from-0",
      "-mask-x-from-1.5",
      "-mask-x-from-2",
      "-mask-x-from-0%",
      "-mask-x-from-2%",
      "-mask-x-from-[0px]",
      "-mask-x-from-[0%]",
      "-mask-x-from-(--my-var)",
      "-mask-x-from-(color:--my-var)",
      "-mask-x-from-(length:--my-var)",
      "mask-x-from-[-25%]",
      "mask-x-from-[25%]/foo",
      "mask-x-from-[-25%]/foo",
      "-mask-x-from-[-25%]",
      "-mask-x-from-[25%]/foo",
      "-mask-x-from-[-25%]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-x-to",
    "css": "@theme {\n  --spacing: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "mask-x-to-0",
      "mask-x-to-1.5",
      "mask-x-to-2",
      "mask-x-to-0%",
      "mask-x-to-2%",
      "mask-x-to-[0px]",
      "mask-x-to-[0%]",
      "mask-x-to-(--my-var)",
      "mask-x-to-(color:--my-var)",
      "mask-x-to-(length:--my-var)"
    ],
    "invalidCandidates": [
      "mask-x-to",
      "mask-x-to-2.8175",
      "mask-x-to--1.5",
      "mask-x-to--2",
      "mask-x-to-2.5%",
      "mask-x-to--5%",
      "mask-x-to-unknown",
      "mask-x-to-unknown%",
      "-mask-x-to-0",
      "-mask-x-to-1.5",
      "-mask-x-to-2",
      "-mask-x-to-0%",
      "-mask-x-to-2%",
      "-mask-x-to-[0px]",
      "-mask-x-to-[0%]",
      "-mask-x-to-(--my-var)",
      "-mask-x-to-(color:--my-var)",
      "-mask-x-to-(length:--my-var)",
      "mask-x-to-[-25%]",
      "mask-x-to-[25%]/foo",
      "mask-x-to-[-25%]/foo",
      "-mask-x-to-[-25%]",
      "-mask-x-to-[25%]/foo",
      "-mask-x-to-[-25%]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-y-from",
    "css": "@theme {\n  --spacing: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "mask-y-from-0",
      "mask-y-from-1.5",
      "mask-y-from-2",
      "mask-y-from-0%",
      "mask-y-from-2%",
      "mask-y-from-[0px]",
      "mask-y-from-[0%]",
      "mask-y-from-(--my-var)",
      "mask-y-from-(color:--my-var)",
      "mask-y-from-(length:--my-var)"
    ],
    "invalidCandidates": [
      "mask-y-from",
      "mask-y-from-2.8175",
      "mask-y-from--1.5",
      "mask-y-from--2",
      "mask-y-from-2.5%",
      "mask-y-from--5%",
      "mask-y-from-unknown",
      "mask-y-from-unknown%",
      "-mask-y-from-0",
      "-mask-y-from-1.5",
      "-mask-y-from-2",
      "-mask-y-from-0%",
      "-mask-y-from-2%",
      "-mask-y-from-[0px]",
      "-mask-y-from-[0%]",
      "-mask-y-from-(--my-var)",
      "-mask-y-from-(color:--my-var)",
      "-mask-y-from-(length:--my-var)",
      "mask-y-from-[-25%]",
      "mask-y-from-[25%]/foo",
      "mask-y-from-[-25%]/foo",
      "-mask-y-from-[-25%]",
      "-mask-y-from-[25%]/foo",
      "-mask-y-from-[-25%]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-y-to",
    "css": "@theme {\n  --spacing: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "mask-y-to-0",
      "mask-y-to-1.5",
      "mask-y-to-2",
      "mask-y-to-0%",
      "mask-y-to-2%",
      "mask-y-to-[0px]",
      "mask-y-to-[0%]",
      "mask-y-to-(--my-var)",
      "mask-y-to-(color:--my-var)",
      "mask-y-to-(length:--my-var)"
    ],
    "invalidCandidates": [
      "mask-y-to",
      "mask-y-to-2.8175",
      "mask-y-to--1.5",
      "mask-y-to--2",
      "mask-y-to-2.5%",
      "mask-y-to--5%",
      "mask-y-to-unknown",
      "mask-y-to-unknown%",
      "-mask-y-to-0",
      "-mask-y-to-1.5",
      "-mask-y-to-2",
      "-mask-y-to-0%",
      "-mask-y-to-2%",
      "-mask-y-to-[0px]",
      "-mask-y-to-[0%]",
      "-mask-y-to-(--my-var)",
      "-mask-y-to-(color:--my-var)",
      "-mask-y-to-(length:--my-var)",
      "mask-y-to-[-25%]",
      "mask-y-to-[25%]/foo",
      "mask-y-to-[-25%]/foo",
      "-mask-y-to-[-25%]",
      "-mask-y-to-[25%]/foo",
      "-mask-y-to-[-25%]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-linear",
    "css": "@tailwind utilities;",
    "candidates": [
      "mask-linear-45",
      "mask-linear-[3rad]",
      "-mask-linear-45"
    ],
    "invalidCandidates": [
      "mask-linear",
      "-mask-linear",
      "mask-linear--75",
      "mask-linear-unknown",
      "mask-linear--75/foo",
      "mask-linear-unknown/foo",
      "mask-linear-45/foo",
      "-mask-linear-45/foo",
      "mask-linear-[3rad]/foo",
      "-mask-linear-[3rad]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-linear-from",
    "css": "@theme {\n  --spacing: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "mask-linear-from-0",
      "mask-linear-from-1.5",
      "mask-linear-from-2",
      "mask-linear-from-0%",
      "mask-linear-from-2%",
      "mask-linear-from-[0px]",
      "mask-linear-from-[0%]",
      "mask-linear-from-(--my-var)",
      "mask-linear-from-(color:--my-var)",
      "mask-linear-from-(length:--my-var)"
    ],
    "invalidCandidates": [
      "mask-linear-from",
      "mask-linear-from-2.8175",
      "mask-linear-from--1.5",
      "mask-linear-from--2",
      "mask-linear-from-2.5%",
      "mask-linear-from--5%",
      "mask-linear-from-unknown",
      "mask-linear-from-unknown%",
      "-mask-linear-from-0",
      "-mask-linear-from-1.5",
      "-mask-linear-from-2",
      "-mask-linear-from-0%",
      "-mask-linear-from-2%",
      "-mask-linear-from-[0px]",
      "-mask-linear-from-[0%]",
      "-mask-linear-from-(--my-var)",
      "-mask-linear-from-(color:--my-var)",
      "-mask-linear-from-(length:--my-var)",
      "mask-linear-from-[-25%]",
      "mask-linear-from-[25%]/foo",
      "mask-linear-from-[-25%]/foo",
      "-mask-linear-from-[-25%]",
      "-mask-linear-from-[25%]/foo",
      "-mask-linear-from-[-25%]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-linear-to",
    "css": "@theme {\n  --spacing: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "mask-linear-to-0",
      "mask-linear-to-1.5",
      "mask-linear-to-2",
      "mask-linear-to-0%",
      "mask-linear-to-2%",
      "mask-linear-to-[0px]",
      "mask-linear-to-[0%]",
      "mask-linear-to-(--my-var)",
      "mask-linear-to-(color:--my-var)",
      "mask-linear-to-(length:--my-var)"
    ],
    "invalidCandidates": [
      "mask-linear-to",
      "mask-linear-to-2.8175",
      "mask-linear-to--1.5",
      "mask-linear-to--2",
      "mask-linear-to-2.5%",
      "mask-linear-to--5%",
      "mask-linear-to-unknown",
      "mask-linear-to-unknown%",
      "-mask-linear-to-0",
      "-mask-linear-to-1.5",
      "-mask-linear-to-2",
      "-mask-linear-to-0%",
      "-mask-linear-to-2%",
      "-mask-linear-to-[0px]",
      "-mask-linear-to-[0%]",
      "-mask-linear-to-(--my-var)",
      "-mask-linear-to-(color:--my-var)",
      "-mask-linear-to-(length:--my-var)",
      "mask-linear-to-[-25%]",
      "mask-linear-to-[25%]/foo",
      "mask-linear-to-[-25%]/foo",
      "-mask-linear-to-[-25%]",
      "-mask-linear-to-[25%]/foo",
      "-mask-linear-to-[-25%]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-radial",
    "css": "@tailwind utilities;",
    "candidates": [
      "mask-circle",
      "mask-ellipse",
      "mask-radial-closest-side",
      "mask-radial-farthest-side",
      "mask-radial-closest-corner",
      "mask-radial-farthest-corner",
      "mask-radial-[25%_25%]"
    ],
    "invalidCandidates": [
      "mask-radial",
      "mask-radial-[25%_25%]/foo",
      "mask-radial/foo",
      "-mask-radial",
      "-mask-radial-[25%_25%]",
      "-mask-radial/foo",
      "-mask-radial-[25%_25%]/foo",
      "mask-radial-from-[-25%]",
      "mask-radial-from-[25%]/foo",
      "mask-radial-from-[-25%]/foo",
      "-mask-radial-from-[-25%]",
      "-mask-radial-from-[25%]/foo",
      "-mask-radial-from-[-25%]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-radial-at (#1)",
    "css": "@theme {\n  --spacing: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "mask-radial-at-top",
      "mask-radial-at-top-left",
      "mask-radial-at-top-right",
      "mask-radial-at-bottom",
      "mask-radial-at-bottom-left",
      "mask-radial-at-bottom-right",
      "mask-radial-at-left",
      "mask-radial-at-right",
      "mask-radial-at-[25%]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-radial-at (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "mask-radial-at",
      "mask-radial-at/foo",
      "mask-radial-at-25",
      "mask-radial-at-unknown",
      "mask-radial-at-[25%]/foo",
      "mask-radial-at-top/foo",
      "mask-radial-at-top-left/foo",
      "mask-radial-at-top-right/foo",
      "mask-radial-at-bottom/foo",
      "mask-radial-at-bottom-left/foo",
      "mask-radial-at-bottom-right/foo",
      "mask-radial-at-left/foo",
      "mask-radial-at-right/foo",
      "-mask-radial-at",
      "-mask-radial-at/foo",
      "-mask-radial-at-25",
      "-mask-radial-at-unknown",
      "-mask-radial-at-[25%]",
      "-mask-radial-at-[25%]/foo",
      "-mask-radial-at-top",
      "-mask-radial-at-top-left",
      "-mask-radial-at-top-right",
      "-mask-radial-at-bottom",
      "-mask-radial-at-bottom-left",
      "-mask-radial-at-bottom-right",
      "-mask-radial-at-left",
      "-mask-radial-at-right",
      "mask-radial-at-[25%]/foo",
      "mask-radial-at-[-25%]/foo",
      "-mask-radial-at-[-25%]",
      "-mask-radial-at-[25%]/foo",
      "-mask-radial-at-[-25%]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-radial-from",
    "css": "@theme {\n  --spacing: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "mask-radial-from-0",
      "mask-radial-from-1.5",
      "mask-radial-from-2",
      "mask-radial-from-0%",
      "mask-radial-from-2%",
      "mask-radial-from-[0px]",
      "mask-radial-from-[0%]",
      "mask-radial-from-(--my-var)",
      "mask-radial-from-(color:--my-var)",
      "mask-radial-from-(length:--my-var)"
    ],
    "invalidCandidates": [
      "mask-radial-from",
      "mask-radial-from-2.8175",
      "mask-radial-from--1.5",
      "mask-radial-from--2",
      "mask-radial-from-2.5%",
      "mask-radial-from--5%",
      "mask-radial-from-unknown",
      "mask-radial-from-unknown%",
      "-mask-radial-from-0",
      "-mask-radial-from-1.5",
      "-mask-radial-from-2",
      "-mask-radial-from-0%",
      "-mask-radial-from-2%",
      "-mask-radial-from-[0px]",
      "-mask-radial-from-[0%]",
      "-mask-radial-from-(--my-var)",
      "-mask-radial-from-(color:--my-var)",
      "-mask-radial-from-(length:--my-var)",
      "mask-radial-from-[-25%]",
      "mask-radial-from-[25%]/foo",
      "mask-radial-from-[-25%]/foo",
      "-mask-radial-from-[-25%]",
      "-mask-radial-from-[25%]/foo",
      "-mask-radial-from-[-25%]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-radial-to",
    "css": "@theme {\n  --spacing: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "mask-radial-to-0",
      "mask-radial-to-1.5",
      "mask-radial-to-2",
      "mask-radial-to-0%",
      "mask-radial-to-2%",
      "mask-radial-to-[0px]",
      "mask-radial-to-[0%]",
      "mask-radial-to-(--my-var)",
      "mask-radial-to-(color:--my-var)",
      "mask-radial-to-(length:--my-var)"
    ],
    "invalidCandidates": [
      "mask-radial-to",
      "mask-radial-to-2.8175",
      "mask-radial-to--1.5",
      "mask-radial-to--2",
      "mask-radial-to-2.5%",
      "mask-radial-to--5%",
      "mask-radial-to-unknown",
      "mask-radial-to-unknown%",
      "-mask-radial-to-0",
      "-mask-radial-to-1.5",
      "-mask-radial-to-2",
      "-mask-radial-to-0%",
      "-mask-radial-to-2%",
      "-mask-radial-to-[0px]",
      "-mask-radial-to-[0%]",
      "-mask-radial-to-(--my-var)",
      "-mask-radial-to-(color:--my-var)",
      "-mask-radial-to-(length:--my-var)",
      "mask-radial-to-[-25%]",
      "mask-radial-to-[25%]/foo",
      "mask-radial-to-[-25%]/foo",
      "-mask-radial-to-[-25%]",
      "-mask-radial-to-[25%]/foo",
      "-mask-radial-to-[-25%]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-conic",
    "css": "@tailwind utilities;",
    "candidates": [
      "mask-conic-45",
      "mask-conic-[3rad]",
      "-mask-conic-45"
    ],
    "invalidCandidates": [
      "mask-conic",
      "-mask-conic",
      "mask-conic--75",
      "mask-conic-unknown",
      "mask-conic--75/foo",
      "mask-conic-unknown/foo",
      "mask-conic-45/foo",
      "-mask-conic-45/foo",
      "mask-conic-[3rad]/foo",
      "-mask-conic-[3rad]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-conic-from",
    "css": "@theme {\n  --spacing: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "mask-conic-from-0",
      "mask-conic-from-1.5",
      "mask-conic-from-2",
      "mask-conic-from-0%",
      "mask-conic-from-2%",
      "mask-conic-from-[0px]",
      "mask-conic-from-[0%]",
      "mask-conic-from-(--my-var)",
      "mask-conic-from-(color:--my-var)",
      "mask-conic-from-(length:--my-var)"
    ],
    "invalidCandidates": [
      "mask-conic-from",
      "mask-conic-from-2.8175",
      "mask-conic-from--1.5",
      "mask-conic-from--2",
      "mask-conic-from-2.5%",
      "mask-conic-from--5%",
      "mask-conic-from-unknown",
      "mask-conic-from-unknown%",
      "-mask-conic-from-0",
      "-mask-conic-from-1.5",
      "-mask-conic-from-2",
      "-mask-conic-from-0%",
      "-mask-conic-from-2%",
      "-mask-conic-from-[0px]",
      "-mask-conic-from-[0%]",
      "-mask-conic-from-(--my-var)",
      "-mask-conic-from-(color:--my-var)",
      "-mask-conic-from-(length:--my-var)",
      "mask-conic-from-[-25%]",
      "mask-conic-from-[25%]/foo",
      "mask-conic-from-[-25%]/foo",
      "-mask-conic-from-[-25%]",
      "-mask-conic-from-[25%]/foo",
      "-mask-conic-from-[-25%]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-conic-to",
    "css": "@theme {\n  --spacing: 0.25rem;\n}\n@tailwind utilities;",
    "candidates": [
      "mask-conic-to-0",
      "mask-conic-to-1.5",
      "mask-conic-to-2",
      "mask-conic-to-0%",
      "mask-conic-to-2%",
      "mask-conic-to-[0px]",
      "mask-conic-to-[0%]",
      "mask-conic-to-(--my-var)",
      "mask-conic-to-(color:--my-var)",
      "mask-conic-to-(length:--my-var)"
    ],
    "invalidCandidates": [
      "mask-conic-to",
      "mask-conic-to-2.8175",
      "mask-conic-to--1.5",
      "mask-conic-to--2",
      "mask-conic-to-2.5%",
      "mask-conic-to--5%",
      "mask-conic-to-unknown",
      "mask-conic-to-unknown%",
      "-mask-conic-to-0",
      "-mask-conic-to-1.5",
      "-mask-conic-to-2",
      "-mask-conic-to-0%",
      "-mask-conic-to-2%",
      "-mask-conic-to-[0px]",
      "-mask-conic-to-[0%]",
      "-mask-conic-to-(--my-var)",
      "-mask-conic-to-(color:--my-var)",
      "-mask-conic-to-(length:--my-var)",
      "mask-conic-to-[-25%]",
      "mask-conic-to-[25%]/foo",
      "mask-conic-to-[-25%]/foo",
      "-mask-conic-to-[-25%]",
      "-mask-conic-to-[25%]/foo",
      "-mask-conic-to-[-25%]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "box-decoration",
    "css": "@tailwind utilities;",
    "candidates": [
      "box-decoration-slice",
      "box-decoration-clone"
    ],
    "invalidCandidates": [
      "box",
      "box-decoration",
      "-box-decoration-slice",
      "-box-decoration-clone",
      "box-decoration-slice/foo",
      "box-decoration-clone/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "backgrounds",
    "name": "bg-clip",
    "css": "@tailwind utilities;",
    "candidates": [
      "bg-clip-border",
      "bg-clip-padding",
      "bg-clip-content",
      "bg-clip-text"
    ],
    "invalidCandidates": [
      "bg-clip",
      "-bg-clip-border",
      "-bg-clip-padding",
      "-bg-clip-content",
      "-bg-clip-text",
      "bg-clip-border/foo",
      "bg-clip-padding/foo",
      "bg-clip-content/foo",
      "bg-clip-text/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "backgrounds",
    "name": "bg-origin",
    "css": "@tailwind utilities;",
    "candidates": [
      "bg-origin-border",
      "bg-origin-padding",
      "bg-origin-content"
    ],
    "invalidCandidates": [
      "bg-origin",
      "-bg-origin-border",
      "-bg-origin-padding",
      "-bg-origin-content",
      "bg-origin-border/foo",
      "bg-origin-padding/foo",
      "bg-origin-content/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-clip",
    "css": "@tailwind utilities;",
    "candidates": [
      "mask-clip-border",
      "mask-clip-padding",
      "mask-clip-content",
      "mask-clip-fill",
      "mask-clip-stroke",
      "mask-clip-view",
      "mask-no-clip"
    ],
    "invalidCandidates": [
      "mask-clip",
      "-mask-clip-border",
      "-mask-clip-padding",
      "-mask-clip-content",
      "-mask-clip-fill",
      "-mask-clip-stroke",
      "-mask-clip-view",
      "-mask-no-clip",
      "mask-clip-border/foo",
      "mask-clip-padding/foo",
      "mask-clip-content/foo",
      "mask-clip-fill/foo",
      "mask-clip-stroke/foo",
      "mask-clip-view/foo",
      "mask-no-clip/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "masks",
    "name": "mask-origin",
    "css": "@tailwind utilities;",
    "candidates": [
      "mask-origin-border",
      "mask-origin-padding",
      "mask-origin-content",
      "mask-origin-fill",
      "mask-origin-stroke",
      "mask-origin-view"
    ],
    "invalidCandidates": [
      "mask-origin",
      "-mask-origin-border",
      "-mask-origin-padding",
      "-mask-origin-content",
      "-mask-origin-fill",
      "-mask-origin-stroke",
      "-mask-origin-view",
      "mask-origin-border/foo",
      "mask-origin-padding/foo",
      "mask-origin-content/foo",
      "mask-origin-fill/foo",
      "mask-origin-stroke/foo",
      "mask-origin-view/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "backgrounds",
    "name": "bg-blend",
    "css": "@tailwind utilities;",
    "candidates": [
      "bg-blend-normal",
      "bg-blend-multiply",
      "bg-blend-screen",
      "bg-blend-overlay",
      "bg-blend-darken",
      "bg-blend-lighten",
      "bg-blend-color-dodge",
      "bg-blend-color-burn",
      "bg-blend-hard-light",
      "bg-blend-soft-light",
      "bg-blend-difference",
      "bg-blend-exclusion",
      "bg-blend-hue",
      "bg-blend-saturation",
      "bg-blend-color",
      "bg-blend-luminosity"
    ],
    "invalidCandidates": [
      "bg-blend",
      "-bg-blend-normal",
      "-bg-blend-multiply",
      "-bg-blend-screen",
      "-bg-blend-overlay",
      "-bg-blend-darken",
      "-bg-blend-lighten",
      "-bg-blend-color-dodge",
      "-bg-blend-color-burn",
      "-bg-blend-hard-light",
      "-bg-blend-soft-light",
      "-bg-blend-difference",
      "-bg-blend-exclusion",
      "-bg-blend-hue",
      "-bg-blend-saturation",
      "-bg-blend-color",
      "-bg-blend-luminosity",
      "bg-blend-normal/foo",
      "bg-blend-multiply/foo",
      "bg-blend-screen/foo",
      "bg-blend-overlay/foo",
      "bg-blend-darken/foo",
      "bg-blend-lighten/foo",
      "bg-blend-color-dodge/foo",
      "bg-blend-color-burn/foo",
      "bg-blend-hard-light/foo",
      "bg-blend-soft-light/foo",
      "bg-blend-difference/foo",
      "bg-blend-exclusion/foo",
      "bg-blend-hue/foo",
      "bg-blend-saturation/foo",
      "bg-blend-color/foo",
      "bg-blend-luminosity/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "effects",
    "name": "mix-blend",
    "css": "@tailwind utilities;",
    "candidates": [
      "mix-blend-normal",
      "mix-blend-multiply",
      "mix-blend-screen",
      "mix-blend-overlay",
      "mix-blend-darken",
      "mix-blend-lighten",
      "mix-blend-color-dodge",
      "mix-blend-color-burn",
      "mix-blend-hard-light",
      "mix-blend-soft-light",
      "mix-blend-difference",
      "mix-blend-exclusion",
      "mix-blend-hue",
      "mix-blend-saturation",
      "mix-blend-color",
      "mix-blend-luminosity",
      "mix-blend-plus-darker",
      "mix-blend-plus-lighter"
    ],
    "invalidCandidates": [
      "mix-blend",
      "-mix-blend-normal",
      "-mix-blend-multiply",
      "-mix-blend-screen",
      "-mix-blend-overlay",
      "-mix-blend-darken",
      "-mix-blend-lighten",
      "-mix-blend-color-dodge",
      "-mix-blend-color-burn",
      "-mix-blend-hard-light",
      "-mix-blend-soft-light",
      "-mix-blend-difference",
      "-mix-blend-exclusion",
      "-mix-blend-hue",
      "-mix-blend-saturation",
      "-mix-blend-color",
      "-mix-blend-luminosity",
      "-mix-blend-plus-lighter",
      "mix-blend-normal/foo",
      "mix-blend-multiply/foo",
      "mix-blend-screen/foo",
      "mix-blend-overlay/foo",
      "mix-blend-darken/foo",
      "mix-blend-lighten/foo",
      "mix-blend-color-dodge/foo",
      "mix-blend-color-burn/foo",
      "mix-blend-hard-light/foo",
      "mix-blend-soft-light/foo",
      "mix-blend-difference/foo",
      "mix-blend-exclusion/foo",
      "mix-blend-hue/foo",
      "mix-blend-saturation/foo",
      "mix-blend-color/foo",
      "mix-blend-luminosity/foo",
      "mix-blend-plus-darker/foo",
      "mix-blend-plus-lighter/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "svg",
    "name": "fill (#1)",
    "css": "@theme {\n  --color-red-500: #ef4444;\n  --fill-blue-500: #3b82f6;\n}\n@tailwind utilities;",
    "candidates": [
      "fill-red-500",
      "fill-red-500/50",
      "fill-red-500/2.25",
      "fill-red-500/2.5",
      "fill-red-500/2.75",
      "fill-red-500/[0.5]",
      "fill-red-500/[50%]",
      "fill-blue-500",
      "fill-current",
      "fill-current/50",
      "fill-current/[0.5]",
      "fill-current/[50%]",
      "fill-inherit",
      "fill-transparent",
      "fill-[#0088cc]",
      "fill-[#0088cc]/50",
      "fill-[#0088cc]/[0.5]",
      "fill-[#0088cc]/[50%]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "svg",
    "name": "fill (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "fill",
      "fill-unknown",
      "-fill-red-500",
      "-fill-red-500/50",
      "-fill-red-500/[0.5]",
      "-fill-red-500/[50%]",
      "-fill-current",
      "-fill-current/50",
      "-fill-current/[0.5]",
      "-fill-current/[50%]",
      "-fill-inherit",
      "-fill-transparent",
      "-fill-[#0088cc]",
      "-fill-[#0088cc]/50",
      "-fill-[#0088cc]/[0.5]",
      "-fill-[#0088cc]/[50%]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "svg",
    "name": "stroke (#1)",
    "css": "@theme {\n  --color-red-500: #ef4444;\n  --stroke-blue-500: #3b82f6;\n}\n@tailwind utilities;",
    "candidates": [
      "stroke-red-500",
      "stroke-red-500/50",
      "stroke-red-500/2.25",
      "stroke-red-500/2.5",
      "stroke-red-500/2.75",
      "stroke-red-500/[0.5]",
      "stroke-red-500/[50%]",
      "stroke-blue-500",
      "stroke-current",
      "stroke-current/50",
      "stroke-current/[0.5]",
      "stroke-current/[50%]",
      "stroke-inherit",
      "stroke-transparent",
      "stroke-[#0088cc]",
      "stroke-[#0088cc]/50",
      "stroke-[#0088cc]/[0.5]",
      "stroke-[#0088cc]/[50%]",
      "stroke-[var(--my-color)]",
      "stroke-[var(--my-color)]/50",
      "stroke-[var(--my-color)]/[0.5]",
      "stroke-[var(--my-color)]/[50%]",
      "stroke-[color:var(--my-color)]",
      "stroke-[color:var(--my-color)]/50",
      "stroke-[color:var(--my-color)]/[0.5]",
      "stroke-[color:var(--my-color)]/[50%]",
      "stroke-none",
      "stroke-0",
      "stroke-1",
      "stroke-2",
      "stroke-[1.5]",
      "stroke-[12px]",
      "stroke-[50%]",
      "stroke-[number:var(--my-width)]",
      "stroke-[length:var(--my-width)]",
      "stroke-[percentage:var(--my-width)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "svg",
    "name": "stroke (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "stroke",
      "stroke-unknown",
      "-stroke-red-500",
      "-stroke-red-500/50",
      "-stroke-red-500/[0.5]",
      "-stroke-red-500/[50%]",
      "-stroke-current",
      "-stroke-current/50",
      "-stroke-current/[0.5]",
      "-stroke-current/[50%]",
      "-stroke-inherit",
      "-stroke-transparent",
      "-stroke-[#0088cc]",
      "-stroke-[#0088cc]/50",
      "-stroke-[#0088cc]/[0.5]",
      "-stroke-[#0088cc]/[50%]",
      "-stroke-0",
      "stroke--1"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "object (#1)",
    "css": "@tailwind utilities;",
    "candidates": [
      "object-contain",
      "object-cover",
      "object-fill",
      "object-none",
      "object-scale-down",
      "object-[var(--value)]",
      "object-top",
      "object-top-left",
      "object-top-right",
      "object-bottom",
      "object-bottom-left",
      "object-bottom-right",
      "object-left",
      "object-right",
      "object-center",
      "object-left-bottom",
      "object-left-top",
      "object-right-bottom",
      "object-right-top"
    ],
    "invalidCandidates": [
      "object",
      "-object-contain",
      "-object-cover",
      "-object-fill",
      "-object-none",
      "-object-scale-down",
      "-object-[var(--value)]",
      "-object-bottom",
      "object-contain/foo",
      "object-cover/foo",
      "object-fill/foo",
      "object-none/foo",
      "object-scale-down/foo",
      "object-[var(--value)]/foo",
      "object-bottom/foo",
      "object-center/foo",
      "object-left/foo",
      "object-left-bottom/foo",
      "object-left-top/foo",
      "object-right/foo",
      "object-right-bottom/foo",
      "object-right-top/foo",
      "object-top/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "object (#2)",
    "css": "@theme {\n  --object-position-center: top left;\n}\n@tailwind utilities;",
    "candidates": [
      "object-center"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "p (#1)",
    "css": "@theme {\n  --spacing: 0.25rem;\n  --spacing-big: 100rem;\n}\n@tailwind utilities;",
    "candidates": [
      "p-1",
      "p-4",
      "p-99",
      "p-big",
      "p-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "p (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "p",
      "-p-4",
      "-p-[4px]",
      "p-4/foo",
      "p-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "px (#1)",
    "css": "@theme {\n  --spacing: 0.25rem;\n  --spacing-big: 100rem;\n}\n@tailwind utilities;",
    "candidates": [
      "px-1",
      "px-99",
      "px-2.5",
      "px-big",
      "px-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "px (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "px",
      "-px-4",
      "-px-[4px]",
      "px-4/foo",
      "px-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "py (#1)",
    "css": "@theme {\n  --spacing: 0.25rem;\n  --spacing-big: 100rem;\n}\n@tailwind utilities;",
    "candidates": [
      "py-1",
      "py-4",
      "py-99",
      "py-big",
      "py-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "py (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "py",
      "-py-4",
      "-py-[4px]",
      "py-4/foo",
      "py-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "pt (#1)",
    "css": "@theme {\n  --spacing: 0.25rem;\n  --spacing-big: 100rem;\n}\n@tailwind utilities;",
    "candidates": [
      "pt-1",
      "pt-4",
      "pt-99",
      "pt-big",
      "pt-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "pt (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "pt",
      "-pt-4",
      "-pt-[4px]",
      "pt-4/foo",
      "pt-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "ps (#1)",
    "css": "@theme {\n  --spacing: 0.25rem;\n  --spacing-big: 100rem;\n}\n@tailwind utilities;",
    "candidates": [
      "ps-1",
      "ps-4",
      "ps-99",
      "ps-big",
      "ps-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "ps (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "ps",
      "-ps-4",
      "-ps-[4px]",
      "ps-4/foo",
      "ps-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "pe (#1)",
    "css": "@theme {\n  --spacing: 0.25rem;\n  --spacing-big: 100rem;\n}\n@tailwind utilities;",
    "candidates": [
      "pe-1",
      "pe-4",
      "pe-99",
      "pe-big",
      "pe-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "pe (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "pe",
      "-pe-4",
      "-pe-[4px]",
      "pe-4/foo",
      "pe-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "pr (#1)",
    "css": "@theme {\n  --spacing: 0.25rem;\n  --spacing-big: 100rem;\n}\n@tailwind utilities;",
    "candidates": [
      "pr-1",
      "pr-4",
      "pr-99",
      "pr-big",
      "pr-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "pr (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "pr",
      "-pr-4",
      "-pr-[4px]",
      "pr-4/foo",
      "pr-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "pb (#1)",
    "css": "@theme {\n  --spacing: 0.25rem;\n  --spacing-big: 100rem;\n}\n@tailwind utilities;",
    "candidates": [
      "pb-1",
      "pb-4",
      "pb-99",
      "pb-big",
      "pb-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "pb (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "pb",
      "-pb-4",
      "-pb-[4px]",
      "pb-4/foo",
      "pb-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "pl (#1)",
    "css": "@theme {\n  --spacing: 0.25rem;\n  --spacing-big: 100rem;\n}\n@tailwind utilities;",
    "candidates": [
      "pl-1",
      "pl-4",
      "pl-99",
      "pl-big",
      "pl-[4px]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "pl (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "pl",
      "-pl-4",
      "-pl-[4px]",
      "pl-4/foo",
      "pl-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "text-align",
    "css": "@tailwind utilities;",
    "candidates": [
      "text-left",
      "text-center",
      "text-right",
      "text-justify",
      "text-start",
      "text-end"
    ],
    "invalidCandidates": [
      "-text-left",
      "-text-center",
      "-text-right",
      "-text-justify",
      "-text-start",
      "-text-end",
      "text-left/foo",
      "text-center/foo",
      "text-right/foo",
      "text-justify/foo",
      "text-start/foo",
      "text-end/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "indent",
    "css": "@tailwind utilities;",
    "candidates": [
      "indent-[4px]",
      "-indent-[4px]"
    ],
    "invalidCandidates": [
      "indent",
      "indent-[4px]/foo",
      "-indent-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "align",
    "css": "@tailwind utilities;",
    "candidates": [
      "align-baseline",
      "align-top",
      "align-middle",
      "align-bottom",
      "align-text-top",
      "align-text-bottom",
      "align-sub",
      "align-super",
      "align-[var(--value)]"
    ],
    "invalidCandidates": [
      "align",
      "-align-baseline",
      "-align-top",
      "-align-middle",
      "-align-bottom",
      "-align-text-top",
      "-align-text-bottom",
      "-align-sub",
      "-align-super",
      "-align-[var(--value)]",
      "align-baseline/foo",
      "align-top/foo",
      "align-middle/foo",
      "align-bottom/foo",
      "align-text-top/foo",
      "align-text-bottom/foo",
      "align-sub/foo",
      "align-super/foo",
      "align-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "font (#1)",
    "css": "@theme {\n  --font-sans:\n    ui-sans-serif, system-ui, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji',\n    'Segoe UI Symbol', 'Noto Color Emoji';\n  --font-weight-bold: 650;\n}\n@tailwind utilities;",
    "candidates": [
      "font-sans",
      "font-[\"arial_rounded\"]",
      "font-[ui-sans-serif]",
      "font-[var(--my-family)]",
      "font-[family-name:var(--my-family)]",
      "font-[generic-name:var(--my-family)]",
      "font-bold",
      "font-[100]",
      "font-[number:var(--my-weight)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "font (#2)",
    "css": "@theme reference {\n  --font-sans:\n    ui-sans-serif, system-ui, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji',\n    'Segoe UI Symbol', 'Noto Color Emoji';\n  --font-weight-bold: 650;\n}\n@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "font",
      "-font-sans",
      "-font-bold",
      "font-weight-bold",
      "font-sans/foo",
      "font-[\"arial_rounded\"]/foo",
      "font-[ui-sans-serif]/foo",
      "font-[var(--my-family)]/foo",
      "font-[family-name:var(--my-family)]/foo",
      "font-[generic-name:var(--my-family)]/foo",
      "font-bold/foo",
      "font-[100]/foo",
      "font-[number:var(--my-weight)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "text-transform",
    "css": "@tailwind utilities;",
    "candidates": [
      "uppercase",
      "lowercase",
      "capitalize",
      "normal-case"
    ],
    "invalidCandidates": [
      "-uppercase",
      "-lowercase",
      "-capitalize",
      "-normal-case",
      "uppercase/foo",
      "lowercase/foo",
      "capitalize/foo",
      "normal-case/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "font-style",
    "css": "@tailwind utilities;",
    "candidates": [
      "italic",
      "not-italic"
    ],
    "invalidCandidates": [
      "-italic",
      "-not-italic",
      "italic/foo",
      "not-italic/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "font-stretch",
    "css": "@tailwind utilities;",
    "candidates": [
      "font-stretch-ultra-expanded",
      "font-stretch-50%",
      "font-stretch-200%"
    ],
    "invalidCandidates": [
      "font-stretch",
      "font-stretch-20%",
      "font-stretch-50",
      "font-stretch-400%",
      "font-stretch-50.5%",
      "font-stretch-potato",
      "font-stretch-ultra-expanded/foo",
      "font-stretch-50%/foo",
      "font-stretch-200%/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "text-decoration-line",
    "css": "@tailwind utilities;",
    "candidates": [
      "underline",
      "overline",
      "line-through",
      "no-underline"
    ],
    "invalidCandidates": [
      "-underline",
      "-overline",
      "-line-through",
      "-no-underline",
      "underline/foo",
      "overline/foo",
      "line-through/foo",
      "no-underline/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "placeholder (#1)",
    "css": "@theme {\n  --color-red-500: #ef4444;\n}\n@tailwind utilities;",
    "candidates": [
      "placeholder-red-500",
      "placeholder-red-500/50",
      "placeholder-red-500/2.25",
      "placeholder-red-500/2.5",
      "placeholder-red-500/2.75",
      "placeholder-red-500/[0.5]",
      "placeholder-red-500/[50%]",
      "placeholder-current",
      "placeholder-current/50",
      "placeholder-current/[0.5]",
      "placeholder-current/[50%]",
      "placeholder-inherit",
      "placeholder-transparent",
      "placeholder-[#0088cc]",
      "placeholder-[#0088cc]/50",
      "placeholder-[#0088cc]/[0.5]",
      "placeholder-[#0088cc]/[50%]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "spacing",
    "name": "placeholder (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "placeholder",
      "-placeholder-red-500",
      "-placeholder-red-500/50",
      "-placeholder-red-500/[0.5]",
      "-placeholder-red-500/[50%]",
      "-placeholder-current",
      "-placeholder-current/50",
      "-placeholder-current/[0.5]",
      "-placeholder-current/[50%]",
      "-placeholder-inherit",
      "-placeholder-transparent",
      "-placeholder-[#0088cc]",
      "-placeholder-[#0088cc]/50",
      "-placeholder-[#0088cc]/[0.5]",
      "-placeholder-[#0088cc]/[50%]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "decoration (#1)",
    "css": "@theme {\n  --color-red-500: #ef4444;\n  --text-decoration-color-blue-500: #3b82f6;\n}\n@tailwind utilities;",
    "candidates": [
      "decoration-red-500",
      "decoration-red-500/50",
      "decoration-red-500/[0.5]",
      "decoration-red-500/[50%]",
      "decoration-blue-500",
      "decoration-current",
      "decoration-current/50",
      "decoration-current/[0.5]",
      "decoration-current/[50%]",
      "decoration-inherit",
      "decoration-transparent",
      "decoration-[#0088cc]",
      "decoration-[#0088cc]/50",
      "decoration-[#0088cc]/[0.5]",
      "decoration-[#0088cc]/[50%]",
      "decoration-[var(--my-color)]",
      "decoration-[var(--my-color)]/50",
      "decoration-[var(--my-color)]/[0.5]",
      "decoration-[var(--my-color)]/[50%]",
      "decoration-[color:var(--my-color)]",
      "decoration-[color:var(--my-color)]/50",
      "decoration-[color:var(--my-color)]/[0.5]",
      "decoration-[color:var(--my-color)]/[50%]",
      "decoration-solid",
      "decoration-double",
      "decoration-dotted",
      "decoration-dashed",
      "decoration-wavy",
      "decoration-auto",
      "decoration-from-font",
      "decoration-0",
      "decoration-1",
      "decoration-2",
      "decoration-4",
      "decoration-123",
      "decoration-[12px]",
      "decoration-[50%]",
      "decoration-[length:var(--my-thickness)]",
      "decoration-[percentage:var(--my-thickness)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "decoration (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "decoration",
      "-decoration-red-500",
      "-decoration-red-500/50",
      "-decoration-red-500/[0.5]",
      "-decoration-red-500/[50%]",
      "-decoration-current",
      "-decoration-current/50",
      "-decoration-current/[0.5]",
      "-decoration-current/[50%]",
      "-decoration-transparent",
      "-decoration-[#0088cc]",
      "-decoration-[#0088cc]/50",
      "-decoration-[#0088cc]/[0.5]",
      "-decoration-[#0088cc]/[50%]",
      "-decoration-solid",
      "-decoration-double",
      "-decoration-dotted",
      "-decoration-dashed",
      "-decoration-wavy",
      "decoration--2",
      "-decoration-auto",
      "-decoration-from-font",
      "-decoration-0",
      "-decoration-1",
      "-decoration-2",
      "-decoration-4",
      "-decoration-123",
      "decoration-solid/foo",
      "decoration-double/foo",
      "decoration-dotted/foo",
      "decoration-dashed/foo",
      "decoration-wavy/foo",
      "decoration-auto/foo",
      "decoration-from-font/foo",
      "decoration-0/foo",
      "decoration-1/foo",
      "decoration-2/foo",
      "decoration-4/foo",
      "decoration-123/foo",
      "decoration-[12px]/foo",
      "decoration-[50%]/foo",
      "decoration-[length:var(--my-thickness)]/foo",
      "decoration-[percentage:var(--my-thickness)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transitions-and-animation",
    "name": "animate (#1)",
    "css": "@theme {\n  --animate-spin: spin 1s linear infinite;\n}\n@tailwind utilities;",
    "candidates": [
      "animate-spin",
      "animate-none",
      "animate-[bounce_1s_infinite]",
      "animate-not-found"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transitions-and-animation",
    "name": "animate (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "animate",
      "-animate-spin",
      "-animate-none",
      "-animate-[bounce_1s_infinite]",
      "-animate-not-found",
      "animate-spin/foo",
      "animate-none/foo",
      "animate-[bounce_1s_infinite]/foo",
      "animate-not-found/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transitions-and-animation",
    "name": "animate (#3)",
    "css": "@theme {\n  --animate-none: bounce 1s infinite;\n}\n@tailwind utilities;",
    "candidates": [
      "animate-none"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "filters",
    "name": "filter (#1)",
    "css": "@theme {\n  --blur-xl: 24px;\n  --color-red-500: #ef4444;\n  --drop-shadow: 0 1px 1px rgb(0 0 0 / 0.05);\n  --drop-shadow-xl: 0 9px 7px rgb(0 0 0 / 0.1);\n}\n@theme inline {\n  --drop-shadow-multi: 0 1px 1px rgb(0 0 0 / 0.05), 0 9px 7px rgb(0 0 0 / 0.1);\n}\n@tailwind utilities;",
    "candidates": [
      "filter",
      "filter-none",
      "filter-[var(--value)]",
      "blur-xl",
      "blur-none",
      "blur-[4px]",
      "brightness-50",
      "brightness-[1.23]",
      "contrast-50",
      "contrast-[1.23]",
      "grayscale",
      "grayscale-0",
      "grayscale-[var(--value)]",
      "hue-rotate-15",
      "hue-rotate-[45deg]",
      "-hue-rotate-15",
      "-hue-rotate-[45deg]",
      "invert",
      "invert-0",
      "invert-[var(--value)]",
      "drop-shadow",
      "drop-shadow/25",
      "drop-shadow-xl",
      "drop-shadow-multi",
      "drop-shadow-[0_0_red]",
      "drop-shadow-red-500",
      "drop-shadow-red-500/50",
      "drop-shadow-none",
      "drop-shadow-inherit",
      "saturate-0",
      "saturate-[1.75]",
      "saturate-[var(--value)]",
      "sepia",
      "sepia-0",
      "sepia-[50%]",
      "sepia-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "filters",
    "name": "filter (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "-filter",
      "-filter-none",
      "-filter-[var(--value)]",
      "-blur-xl",
      "-blur-[4px]",
      "brightness--50",
      "-brightness-50",
      "-brightness-[1.23]",
      "brightness-unknown",
      "contrast--50",
      "-contrast-50",
      "-contrast-[1.23]",
      "contrast-unknown",
      "-grayscale",
      "-grayscale-0",
      "grayscale--1",
      "-grayscale-[var(--value)]",
      "grayscale-unknown",
      "hue-rotate--5",
      "hue-rotate-unknown",
      "-invert",
      "invert--5",
      "-invert-0",
      "-invert-[var(--value)]",
      "invert-unknown",
      "-drop-shadow-xl",
      "-drop-shadow-[0_0_red]",
      "drop-shadow/foo",
      "-drop-shadow/foo",
      "-drop-shadow/25",
      "-drop-shadow-red-500",
      "drop-shadow-red-500/foo",
      "-drop-shadow-red-500/foo",
      "-drop-shadow-red-500/50",
      "-saturate-0",
      "saturate--5",
      "-saturate-[1.75]",
      "-saturate-[var(--value)]",
      "saturate-saturate",
      "-sepia",
      "sepia--50",
      "-sepia-0",
      "-sepia-[50%]",
      "-sepia-[var(--value)]",
      "sepia-unknown",
      "filter/foo",
      "filter-none/foo",
      "filter-[var(--value)]/foo",
      "blur-xl/foo",
      "blur-none/foo",
      "blur-[4px]/foo",
      "brightness-50/foo",
      "brightness-[1.23]/foo",
      "contrast-50/foo",
      "contrast-[1.23]/foo",
      "grayscale/foo",
      "grayscale-0/foo",
      "grayscale-[var(--value)]/foo",
      "hue-rotate-15/foo",
      "hue-rotate-[45deg]/foo",
      "invert/foo",
      "invert-0/foo",
      "invert-[var(--value)]/foo",
      "drop-shadow-xl/foo",
      "drop-shadow-[0_0_red]/foo",
      "saturate-0/foo",
      "saturate-[1.75]/foo",
      "saturate-[var(--value)]/foo",
      "sepia/foo",
      "sepia-0/foo",
      "sepia-[50%]/foo",
      "sepia-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "filters",
    "name": "filter (#3)",
    "css": "@theme {\n  --blur-none: 2px;\n}\n@tailwind utilities;",
    "candidates": [
      "blur-none"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "filters",
    "name": "backdrop-filter (#1)",
    "css": "@theme {\n  --blur-xl: 24px;\n}\n@tailwind utilities;",
    "candidates": [
      "backdrop-filter",
      "backdrop-filter-none",
      "backdrop-filter-[var(--value)]",
      "backdrop-blur-none",
      "backdrop-blur-xl",
      "backdrop-blur-[4px]",
      "backdrop-brightness-50",
      "backdrop-brightness-[1.23]",
      "backdrop-contrast-50",
      "backdrop-contrast-[1.23]",
      "backdrop-grayscale",
      "backdrop-grayscale-0",
      "backdrop-grayscale-[var(--value)]",
      "backdrop-hue-rotate-15",
      "backdrop-hue-rotate-[45deg]",
      "-backdrop-hue-rotate-15",
      "-backdrop-hue-rotate-[45deg]",
      "backdrop-invert",
      "backdrop-invert-0",
      "backdrop-invert-[var(--value)]",
      "backdrop-opacity-50",
      "backdrop-opacity-71",
      "backdrop-opacity-1.25",
      "backdrop-opacity-2.5",
      "backdrop-opacity-3.75",
      "backdrop-opacity-[0.5]",
      "backdrop-saturate-0",
      "backdrop-saturate-[1.75]",
      "backdrop-saturate-[var(--value)]",
      "backdrop-sepia",
      "backdrop-sepia-0",
      "backdrop-sepia-[50%]",
      "backdrop-sepia-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "filters",
    "name": "backdrop-filter (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "-backdrop-filter",
      "-backdrop-filter-none",
      "-backdrop-filter-[var(--value)]",
      "-backdrop-blur-xl",
      "-backdrop-blur-[4px]",
      "backdrop-brightness--50",
      "-backdrop-brightness-50",
      "-backdrop-brightness-[1.23]",
      "backdrop-brightness-unknown",
      "backdrop-contrast--50",
      "-backdrop-contrast-50",
      "-backdrop-contrast-[1.23]",
      "backdrop-contrast-unknown",
      "-backdrop-grayscale",
      "backdrop-grayscale--1",
      "-backdrop-grayscale-0",
      "-backdrop-grayscale-[var(--value)]",
      "backdrop-grayscale-unknown",
      "backdrop-hue-rotate-unknown",
      "-backdrop-invert",
      "backdrop-invert--1",
      "-backdrop-invert-0",
      "-backdrop-invert-[var(--value)]",
      "backdrop-invert-unknown",
      "backdrop-opacity--50",
      "-backdrop-opacity-50",
      "-backdrop-opacity-[0.5]",
      "backdrop-opacity-unknown",
      "-backdrop-saturate-0",
      "backdrop-saturate--50",
      "-backdrop-saturate-[1.75]",
      "-backdrop-saturate-[var(--value)]",
      "backdrop-saturate-unknown",
      "-backdrop-sepia",
      "backdrop-sepia--50",
      "-backdrop-sepia-0",
      "-backdrop-sepia-[50%]",
      "-backdrop-sepia-[var(--value)]",
      "backdrop-sepia-unknown",
      "backdrop-filter/foo",
      "backdrop-filter-none/foo",
      "backdrop-filter-[var(--value)]/foo",
      "backdrop-blur-none/foo",
      "backdrop-blur-xl/foo",
      "backdrop-blur-[4px]/foo",
      "backdrop-brightness-50/foo",
      "backdrop-brightness-[1.23]/foo",
      "backdrop-contrast-50/foo",
      "backdrop-contrast-[1.23]/foo",
      "backdrop-grayscale/foo",
      "backdrop-grayscale-0/foo",
      "backdrop-grayscale-[var(--value)]/foo",
      "backdrop-hue-rotate--15",
      "backdrop-hue-rotate-15/foo",
      "backdrop-hue-rotate-[45deg]/foo",
      "backdrop-invert/foo",
      "backdrop-invert-0/foo",
      "backdrop-invert-[var(--value)]/foo",
      "backdrop-opacity-50/foo",
      "backdrop-opacity-71/foo",
      "backdrop-opacity-[0.5]/foo",
      "backdrop-saturate-0/foo",
      "backdrop-saturate-[1.75]/foo",
      "backdrop-saturate-[var(--value)]/foo",
      "backdrop-sepia/foo",
      "backdrop-sepia-0/foo",
      "backdrop-sepia-[50%]/foo",
      "backdrop-sepia-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "filters",
    "name": "backdrop-filter (#3)",
    "css": "@theme {\n  --backdrop-blur-none: 2px;\n}\n@tailwind utilities;",
    "candidates": [
      "backdrop-blur-none"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transitions-and-animation",
    "name": "transition (#1)",
    "css": "@theme {\n  --default-transition-timing-function: ease;\n  --default-transition-duration: 100ms;\n  --transition-property:\n    color, background-color, border-color, text-decoration-color, fill, stroke, opacity,\n    box-shadow, transform, filter, backdrop-filter;\n  --transition-property-opacity: opacity;\n}\n@tailwind utilities;",
    "candidates": [
      "transition",
      "transition-none",
      "transition-all",
      "transition-transform",
      "transition-shadow",
      "transition-colors",
      "transition-opacity",
      "transition-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transitions-and-animation",
    "name": "transition (#2)",
    "css": "@theme inline {\n  --default-transition-timing-function: ease;\n  --default-transition-duration: 100ms;\n}\n@tailwind utilities;",
    "candidates": [
      "transition",
      "transition-all",
      "transition-colors"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transitions-and-animation",
    "name": "transition (#3)",
    "css": "@tailwind utilities;",
    "candidates": [
      "transition-all"
    ],
    "invalidCandidates": [
      "-transition",
      "-transition-none",
      "-transition-all",
      "-transition-opacity",
      "-transition-[var(--value)]",
      "transition/foo",
      "transition-none/foo",
      "transition-all/foo",
      "transition-transform/foo",
      "transition-shadow/foo",
      "transition-colors/foo",
      "transition-opacity/foo",
      "transition-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transitions-and-animation",
    "name": "transition (#4)",
    "css": "@theme {\n  --transition-property-colors: transform;\n}\n@tailwind utilities;",
    "candidates": [
      "transition-colors"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transitions-and-animation",
    "name": "transition-behavior",
    "css": "@tailwind utilities;",
    "candidates": [
      "transition-discrete",
      "transition-normal"
    ],
    "invalidCandidates": [
      "-transition-discrete",
      "-transition-normal"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transitions-and-animation",
    "name": "delay",
    "css": "@tailwind utilities;",
    "candidates": [
      "delay-123",
      "delay-200",
      "delay-[300ms]"
    ],
    "invalidCandidates": [
      "delay",
      "delay--200",
      "-delay-200",
      "-delay-[300ms]",
      "delay-unknown",
      "delay-123/foo",
      "delay-200/foo",
      "delay-[300ms]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transitions-and-animation",
    "name": "duration",
    "css": "@tailwind utilities;",
    "candidates": [
      "duration-123",
      "duration-200",
      "duration-[300ms]"
    ],
    "invalidCandidates": [
      "duration",
      "duration--200",
      "-duration-200",
      "-duration-[300ms]",
      "duration-123/foo",
      "duration-200/foo",
      "duration-[300ms]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transitions-and-animation",
    "name": "ease (#1)",
    "css": "@theme {\n  --ease-in: cubic-bezier(0.4, 0, 1, 1);\n  --ease-out: cubic-bezier(0, 0, 0.2, 1);\n}\n@tailwind utilities;",
    "candidates": [
      "ease-in",
      "ease-out",
      "ease-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transitions-and-animation",
    "name": "ease (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "-ease-in",
      "-ease-out",
      "-ease-[var(--value)]",
      "ease-in/foo",
      "ease-out/foo",
      "ease-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "transitions-and-animation",
    "name": "ease (#3)",
    "css": "@theme {\n  --ease-linear: steps(4);\n}\n@tailwind utilities;",
    "candidates": [
      "ease-linear"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "interactivity",
    "name": "will-change",
    "css": "@tailwind utilities;",
    "candidates": [
      "will-change-auto",
      "will-change-contents",
      "will-change-transform",
      "will-change-scroll",
      "will-change-[var(--value)]"
    ],
    "invalidCandidates": [
      "will-change",
      "-will-change-auto",
      "-will-change-contents",
      "-will-change-transform",
      "-will-change-scroll",
      "-will-change-[var(--value)]",
      "will-change-auto/foo",
      "will-change-contents/foo",
      "will-change-transform/foo",
      "will-change-scroll/foo",
      "will-change-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "contain",
    "css": "@tailwind utilities;",
    "candidates": [
      "contain-none",
      "contain-content",
      "contain-strict",
      "contain-size",
      "contain-inline-size",
      "contain-layout",
      "contain-paint",
      "contain-style",
      "contain-[unset]"
    ],
    "invalidCandidates": [
      "contain-none/foo",
      "contain-content/foo",
      "contain-strict/foo",
      "contain-size/foo",
      "contain-inline-size/foo",
      "contain-layout/foo",
      "contain-paint/foo",
      "contain-style/foo",
      "contain-[unset]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "content (#1)",
    "css": "@theme {\n  --content-slash: '/';\n}\n@tailwind utilities;",
    "candidates": [
      "content-slash",
      "content-[\"hello_world\"]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "content (#2)",
    "css": "@tailwind utilities;",
    "candidates": [
      "content",
      "-content-[\"hello_world\"]",
      "content-[\"hello_world\"]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "accessibility",
    "name": "forced-color-adjust",
    "css": "@tailwind utilities;",
    "candidates": [
      "forced-color-adjust-none",
      "forced-color-adjust-auto"
    ],
    "invalidCandidates": [
      "forced",
      "forced-color",
      "forced-color-adjust",
      "-forced-color-adjust-none",
      "-forced-color-adjust-auto",
      "forced-color-adjust-none/foo",
      "forced-color-adjust-auto/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "leading (#1)",
    "css": "@theme {\n  --leading-tight: 1.25;\n  --leading-6: 1.5rem;\n}\n@tailwind utilities;",
    "candidates": [
      "leading-tight",
      "leading-6",
      "leading-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "leading (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "leading",
      "-leading-tight",
      "-leading-6",
      "-leading-[var(--value)]",
      "leading-tight/foo",
      "leading-6/foo",
      "leading-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "leading (#3)",
    "css": "@theme {\n  --leading-none: 2;\n}\n@tailwind utilities;",
    "candidates": [
      "leading-none"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "tracking (#1)",
    "css": "@theme {\n  --tracking-normal: 0em;\n  --tracking-wide: 0.025em;\n}\n@tailwind utilities;",
    "candidates": [
      "tracking-normal",
      "tracking-wide",
      "tracking-[var(--value)]",
      "-tracking-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "tracking (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "tracking",
      "tracking-normal/foo",
      "tracking-wide/foo",
      "tracking-[var(--value)]/foo",
      "-tracking-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "font-smoothing",
    "css": "@tailwind utilities;",
    "candidates": [
      "antialiased",
      "subpixel-antialiased"
    ],
    "invalidCandidates": [
      "-antialiased",
      "-subpixel-antialiased",
      "antialiased/foo",
      "subpixel-antialiased/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "font-variant-numeric",
    "css": "@tailwind utilities;",
    "candidates": [
      "normal-nums",
      "ordinal",
      "slashed-zero",
      "lining-nums",
      "oldstyle-nums",
      "proportional-nums",
      "tabular-nums",
      "diagonal-fractions",
      "stacked-fractions"
    ],
    "invalidCandidates": [
      "-normal-nums",
      "-ordinal",
      "-slashed-zero",
      "-lining-nums",
      "-oldstyle-nums",
      "-proportional-nums",
      "-tabular-nums",
      "-diagonal-fractions",
      "-stacked-fractions",
      "normal-nums/foo",
      "ordinal/foo",
      "slashed-zero/foo",
      "lining-nums/foo",
      "oldstyle-nums/foo",
      "proportional-nums/foo",
      "tabular-nums/foo",
      "diagonal-fractions/foo",
      "stacked-fractions/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "outline (#1)",
    "css": "@theme {\n  --color-red-500: #ef4444;\n  --outline-color-blue-500: #3b82f6;\n}\n@tailwind utilities;",
    "candidates": [
      "outline",
      "outline-hidden",
      "outline-none",
      "outline-solid",
      "outline-dashed",
      "outline-dotted",
      "outline-double",
      "outline-red-500",
      "outline-red-500/50",
      "outline-red-500/[0.5]",
      "outline-red-500/[50%]",
      "outline-blue-500",
      "outline-current",
      "outline-current/50",
      "outline-current/[0.5]",
      "outline-current/[50%]",
      "outline-inherit",
      "outline-transparent",
      "outline-[#0088cc]",
      "outline-[#0088cc]/50",
      "outline-[#0088cc]/[0.5]",
      "outline-[#0088cc]/[50%]",
      "outline-[black]",
      "outline-[black]/50",
      "outline-[black]/[0.5]",
      "outline-[black]/[50%]",
      "outline-[var(--value)]",
      "outline-[var(--value)]/50",
      "outline-[var(--value)]/[0.5]",
      "outline-[var(--value)]/[50%]",
      "outline-[color:var(--value)]",
      "outline-[color:var(--value)]/50",
      "outline-[color:var(--value)]/[0.5]",
      "outline-[color:var(--value)]/[50%]",
      "outline-0",
      "outline-[1.5]",
      "outline-[12px]",
      "outline-[50%]",
      "outline-[number:var(--my-width)]",
      "outline-[length:var(--my-width)]",
      "outline-[percentage:var(--my-width)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "outline (#2)",
    "css": "@theme {\n  --default-outline-width: 2px;\n}\n@tailwind utilities;",
    "candidates": [
      "outline"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "outline (#3)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "-outline",
      "-outline-none",
      "-outline-dashed",
      "-outline-dotted",
      "-outline-double",
      "-outline-red-500",
      "-outline-red-500/50",
      "-outline-red-500/[0.5]",
      "-outline-red-500/[50%]",
      "-outline-current",
      "-outline-current/50",
      "-outline-current/[0.5]",
      "-outline-current/[50%]",
      "-outline-inherit",
      "-outline-transparent",
      "-outline-[#0088cc]",
      "-outline-[#0088cc]/50",
      "-outline-[#0088cc]/[0.5]",
      "-outline-[#0088cc]/[50%]",
      "-outline-[black]",
      "-outline-0",
      "outline--10",
      "outline/foo",
      "outline-none/foo",
      "outline-solid/foo",
      "outline-dashed/foo",
      "outline-dotted/foo",
      "outline-double/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "outline-offset",
    "css": "@tailwind utilities;",
    "candidates": [
      "outline-offset-4",
      "-outline-offset-4",
      "outline-offset-[var(--value)]",
      "-outline-offset-[var(--value)]"
    ],
    "invalidCandidates": [
      "outline-offset",
      "outline-offset--4",
      "outline-offset-unknown",
      "outline-offset-4/foo",
      "-outline-offset-4/foo",
      "outline-offset-[var(--value)]/foo",
      "-outline-offset-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "effects",
    "name": "opacity",
    "css": "@tailwind utilities;",
    "candidates": [
      "opacity-15",
      "opacity-2.5",
      "opacity-3.25",
      "opacity-4.75",
      "opacity-[var(--value)]"
    ],
    "invalidCandidates": [
      "opacity",
      "opacity--15",
      "opacity-1.125",
      "-opacity-15",
      "-opacity-[var(--value)]",
      "opacity-unknown",
      "opacity-15/foo",
      "opacity-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "underline-offset (#1)",
    "css": "@theme {\n}\n@tailwind utilities;",
    "candidates": [
      "underline-offset-auto",
      "underline-offset-4",
      "-underline-offset-4",
      "underline-offset-123",
      "-underline-offset-123",
      "underline-offset-[var(--value)]",
      "-underline-offset-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "underline-offset (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "underline-offset",
      "underline-offset--4",
      "-underline-offset-auto",
      "underline-offset-unknown",
      "underline-offset-auto/foo",
      "underline-offset-4/foo",
      "-underline-offset-4/foo",
      "underline-offset-123/foo",
      "-underline-offset-123/foo",
      "underline-offset-[var(--value)]/foo",
      "-underline-offset-[var(--value)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "underline-offset (#3)",
    "css": "@theme {\n  --text-underline-offset-auto: 4px;\n}\n@tailwind utilities;",
    "candidates": [
      "underline-offset-auto"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "text (#1)",
    "css": "@theme {\n  --spacing: 0.25rem;\n  --color-red-500: #ef4444;\n  --text-color-blue-500: #3b82f6;\n  --text-sm: 0.875rem;\n  --text-sm--line-height: 1.25rem;\n  --leading-snug: 1.375;\n}\n@tailwind utilities;",
    "candidates": [
      "text-red-500",
      "text-red-500/50",
      "text-red-500/2.25",
      "text-red-500/2.5",
      "text-red-500/2.75",
      "text-red-500/[0.5]",
      "text-red-500/[50%]",
      "text-blue-500",
      "text-current",
      "text-current/50",
      "text-current/[0.5]",
      "text-current/[50%]",
      "text-inherit",
      "text-transparent",
      "text-[#0088cc]",
      "text-[#0088cc]/50",
      "text-[#0088cc]/[0.5]",
      "text-[#0088cc]/[50%]",
      "text-[var(--my-color)]",
      "text-[var(--my-color)]/50",
      "text-[var(--my-color)]/[0.5]",
      "text-[var(--my-color)]/[50%]",
      "text-[color:var(--my-color)]",
      "text-[color:var(--my-color)]/50",
      "text-[color:var(--my-color)]/[0.5]",
      "text-[color:var(--my-color)]/[50%]",
      "text-sm",
      "text-sm/6",
      "text-sm/none",
      "text-[10px]/none",
      "text-sm/snug",
      "text-sm/[4px]",
      "text-[12px]",
      "text-[12px]/6",
      "text-[50%]",
      "text-[50%]/6",
      "text-[xx-large]",
      "text-[xx-large]/6",
      "text-[larger]",
      "text-[larger]/6",
      "text-[length:var(--my-size)]",
      "text-[percentage:var(--my-size)]",
      "text-[absolute-size:var(--my-size)]",
      "text-[relative-size:var(--my-size)]",
      "text-[clamp(1rem,2rem,3rem)]",
      "text-[clamp(1rem,var(--size),3rem)]",
      "text-[clamp(1rem,var(--size),3rem)]/9"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "text (#2)",
    "css": "@theme inline reference {\n  --text-sm: 0.875rem;\n}\n@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "text",
      "-text-red-500",
      "-text-red-500/50",
      "-text-red-500/[0.5]",
      "-text-red-500/[50%]",
      "-text-current",
      "-text-current/50",
      "-text-current/[0.5]",
      "-text-current/[50%]",
      "-text-inherit",
      "-text-transparent",
      "-text-[#0088cc]",
      "-text-[#0088cc]/50",
      "-text-[#0088cc]/[0.5]",
      "-text-[#0088cc]/[50%]",
      "-text-sm",
      "-text-sm/6",
      "text-sm/foo",
      "-text-sm/[4px]",
      "text-[10px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "text-shadow (#1)",
    "css": "@theme {\n  --color-red-500: #ef4444;\n  --text-shadow-2xs: 0px 1px 0px rgb(0 0 0 / 0.1);\n  --text-shadow-sm: 0px 1px 2px rgb(0 0 0 / 0.06), 0px 2px 2px rgb(0 0 0 / 0.06);\n}\n@tailwind utilities;",
    "candidates": [
      "text-shadow-2xs",
      "text-shadow-sm",
      "text-shadow-none",
      "text-shadow-[12px_12px_#0088cc]",
      "text-shadow-[12px_12px_var(--value)]",
      "text-shadow-[10px_10px]",
      "text-shadow-[var(--value)]",
      "text-shadow-[shadow:var(--value)]",
      "text-shadow-sm/25",
      "text-shadow-[12px_12px_#0088cc]/25",
      "text-shadow-[12px_12px_var(--value)]/25",
      "text-shadow-[10px_10px]/25",
      "text-shadow-red-500",
      "text-shadow-red-500/50",
      "text-shadow-red-500/2.25",
      "text-shadow-red-500/2.5",
      "text-shadow-red-500/2.75",
      "text-shadow-red-500/[0.5]",
      "text-shadow-red-500/[50%]",
      "text-shadow-current",
      "text-shadow-current/50",
      "text-shadow-current/[0.5]",
      "text-shadow-current/[50%]",
      "text-shadow-inherit",
      "text-shadow-transparent",
      "text-shadow-[#0088cc]",
      "text-shadow-[#0088cc]/50",
      "text-shadow-[#0088cc]/[0.5]",
      "text-shadow-[#0088cc]/[50%]",
      "text-shadow-[color:var(--value)]",
      "text-shadow-[color:var(--value)]/50",
      "text-shadow-[color:var(--value)]/[0.5]",
      "text-shadow-[color:var(--value)]/[50%]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "typography",
    "name": "text-shadow (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "-shadow-xl",
      "-shadow-none",
      "-shadow-red-500",
      "-shadow-red-500/50",
      "-shadow-red-500/[0.5]",
      "-shadow-red-500/[50%]",
      "-shadow-current",
      "-shadow-current/50",
      "-shadow-current/[0.5]",
      "-shadow-current/[50%]",
      "-shadow-inherit",
      "-shadow-transparent",
      "-shadow-[#0088cc]",
      "-shadow-[#0088cc]/50",
      "-shadow-[#0088cc]/[0.5]",
      "-shadow-[#0088cc]/[50%]",
      "-shadow-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "effects",
    "name": "shadow (#1)",
    "css": "@theme {\n  --color-red-500: #ef4444;\n  --box-shadow-color-blue-500: #3b82f6;\n  --shadow-sm: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);\n  --shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);\n}\n@tailwind utilities;",
    "candidates": [
      "shadow-sm",
      "shadow-xl",
      "shadow-none",
      "shadow-[12px_12px_#0088cc]",
      "shadow-[12px_12px_var(--value)]",
      "shadow-[10px_10px]",
      "shadow-[var(--value)]",
      "shadow-[shadow:var(--value)]",
      "shadow-sm/25",
      "shadow-[12px_12px_#0088cc]/25",
      "shadow-[12px_12px_var(--value)]/25",
      "shadow-[10px_10px]/25",
      "shadow-red-500",
      "shadow-red-500/50",
      "shadow-red-500/2.25",
      "shadow-red-500/2.5",
      "shadow-red-500/2.75",
      "shadow-red-500/[0.5]",
      "shadow-red-500/[50%]",
      "shadow-blue-500",
      "shadow-current",
      "shadow-current/50",
      "shadow-current/[0.5]",
      "shadow-current/[50%]",
      "shadow-inherit",
      "shadow-transparent",
      "shadow-[#0088cc]",
      "shadow-[#0088cc]/50",
      "shadow-[#0088cc]/[0.5]",
      "shadow-[#0088cc]/[50%]",
      "shadow-[color:var(--value)]",
      "shadow-[color:var(--value)]/50",
      "shadow-[color:var(--value)]/[0.5]",
      "shadow-[color:var(--value)]/[50%]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "effects",
    "name": "shadow (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "-shadow-xl",
      "-shadow-none",
      "-shadow-red-500",
      "-shadow-red-500/50",
      "-shadow-red-500/[0.5]",
      "-shadow-red-500/[50%]",
      "-shadow-current",
      "-shadow-current/50",
      "-shadow-current/[0.5]",
      "-shadow-current/[50%]",
      "-shadow-inherit",
      "-shadow-transparent",
      "-shadow-[#0088cc]",
      "-shadow-[#0088cc]/50",
      "-shadow-[#0088cc]/[0.5]",
      "-shadow-[#0088cc]/[50%]",
      "-shadow-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "inset-shadow (#1)",
    "css": "@theme {\n  --color-red-500: #ef4444;\n  --inset-shadow: inset 0 2px 4px rgb(0 0 0 / 0.05);\n  --inset-shadow-sm: inset 0 1px 1px rgb(0 0 0 / 0.05);\n}\n@tailwind utilities;",
    "candidates": [
      "inset-shadow",
      "inset-shadow-sm",
      "inset-shadow-none",
      "inset-shadow-[12px_12px_#0088cc]",
      "inset-shadow-[12px_12px_var(--value)]",
      "inset-shadow-[10px_10px]",
      "inset-shadow-[var(--value)]",
      "inset-shadow-[shadow:var(--value)]",
      "inset-shadow-[12px_12px_#0088cc,12px_12px_var(--value,#0088cc)]",
      "inset-shadow-sm/25",
      "inset-shadow-[12px_12px_#0088cc]/25",
      "inset-shadow-[12px_12px_var(--value)]/25",
      "inset-shadow-[10px_10px]/25",
      "inset-shadow-[12px_12px_#0088cc,12px_12px_var(--value,#0088cc)]/25",
      "inset-shadow-red-500",
      "inset-shadow-red-500/50",
      "inset-shadow-red-500/2.25",
      "inset-shadow-red-500/2.5",
      "inset-shadow-red-500/2.75",
      "inset-shadow-red-500/[0.5]",
      "inset-shadow-red-500/[50%]",
      "inset-shadow-current",
      "inset-shadow-current/50",
      "inset-shadow-current/[0.5]",
      "inset-shadow-current/[50%]",
      "inset-shadow-inherit",
      "inset-shadow-transparent",
      "inset-shadow-[#0088cc]",
      "inset-shadow-[#0088cc]/50",
      "inset-shadow-[#0088cc]/[0.5]",
      "inset-shadow-[#0088cc]/[50%]",
      "inset-shadow-[color:var(--value)]",
      "inset-shadow-[color:var(--value)]/50",
      "inset-shadow-[color:var(--value)]/[0.5]",
      "inset-shadow-[color:var(--value)]/[50%]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "inset-shadow (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "-inset-shadow-sm",
      "-inset-shadow-none",
      "-inset-shadow-red-500",
      "-inset-shadow-red-500/50",
      "-inset-shadow-red-500/[0.5]",
      "-inset-shadow-red-500/[50%]",
      "-inset-shadow-current",
      "-inset-shadow-current/50",
      "-inset-shadow-current/[0.5]",
      "-inset-shadow-current/[50%]",
      "-inset-shadow-inherit",
      "-inset-shadow-transparent",
      "-inset-shadow-[#0088cc]",
      "-inset-shadow-[#0088cc]/50",
      "-inset-shadow-[#0088cc]/[0.5]",
      "-inset-shadow-[#0088cc]/[50%]",
      "-inset-shadow-[var(--value)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "ring (#1)",
    "css": "@theme {\n  --color-red-500: #ef4444;\n  --ring-color-blue-500: #3b82f6;\n}\n@tailwind utilities;",
    "candidates": [
      "ring-inset",
      "ring-red-500",
      "ring-red-500/50",
      "ring-red-500/2.25",
      "ring-red-500/2.5",
      "ring-red-500/2.75",
      "ring-red-500/[0.5]",
      "ring-red-500/[50%]",
      "ring-blue-500",
      "ring-current",
      "ring-current/50",
      "ring-current/[0.5]",
      "ring-current/[50%]",
      "ring-inherit",
      "ring-transparent",
      "ring-[#0088cc]",
      "ring-[#0088cc]/50",
      "ring-[#0088cc]/[0.5]",
      "ring-[#0088cc]/[50%]",
      "ring-[var(--my-color)]",
      "ring-[var(--my-color)]/50",
      "ring-[var(--my-color)]/[0.5]",
      "ring-[var(--my-color)]/[50%]",
      "ring-[color:var(--my-color)]",
      "ring-[color:var(--my-color)]/50",
      "ring-[color:var(--my-color)]/[0.5]",
      "ring-[color:var(--my-color)]/[50%]",
      "ring",
      "ring-0",
      "ring-1",
      "ring-2",
      "ring-4",
      "ring-[12px]",
      "ring-[length:var(--my-width)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "ring (#2)",
    "css": "@theme {\n  --default-ring-width: 2px;\n}\n@tailwind utilities;",
    "candidates": [
      "ring"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "ring (#3)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "-ring-inset",
      "-ring-red-500",
      "-ring-red-500/50",
      "-ring-red-500/[0.5]",
      "-ring-red-500/[50%]",
      "-ring-current",
      "-ring-current/50",
      "-ring-current/[0.5]",
      "-ring-current/[50%]",
      "-ring-inherit",
      "-ring-transparent",
      "-ring-[#0088cc]",
      "-ring-[#0088cc]/50",
      "-ring-[#0088cc]/[0.5]",
      "-ring-[#0088cc]/[50%]",
      "-ring",
      "ring--1",
      "-ring-0",
      "-ring-1",
      "-ring-2",
      "-ring-4",
      "ring/foo",
      "ring-0/foo",
      "ring-1/foo",
      "ring-2/foo",
      "ring-4/foo",
      "ring-[12px]/foo",
      "ring-[length:var(--my-width)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "inset-ring (#1)",
    "css": "@theme {\n  --color-red-500: #ef4444;\n}\n@tailwind utilities;",
    "candidates": [
      "inset-ring-red-500",
      "inset-ring-red-500/50",
      "inset-ring-red-500/2.25",
      "inset-ring-red-500/2.5",
      "inset-ring-red-500/2.75",
      "inset-ring-red-500/[0.5]",
      "inset-ring-red-500/[50%]",
      "inset-ring-current",
      "inset-ring-current/50",
      "inset-ring-current/[0.5]",
      "inset-ring-current/[50%]",
      "inset-ring-inherit",
      "inset-ring-transparent",
      "inset-ring-[#0088cc]",
      "inset-ring-[#0088cc]/50",
      "inset-ring-[#0088cc]/[0.5]",
      "inset-ring-[#0088cc]/[50%]",
      "inset-ring-[var(--my-color)]",
      "inset-ring-[var(--my-color)]/50",
      "inset-ring-[var(--my-color)]/[0.5]",
      "inset-ring-[var(--my-color)]/[50%]",
      "inset-ring-[color:var(--my-color)]",
      "inset-ring-[color:var(--my-color)]/50",
      "inset-ring-[color:var(--my-color)]/[0.5]",
      "inset-ring-[color:var(--my-color)]/[50%]",
      "inset-ring",
      "inset-ring-0",
      "inset-ring-1",
      "inset-ring-2",
      "inset-ring-4",
      "inset-ring-[12px]",
      "inset-ring-[length:var(--my-width)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "inset-ring (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "-inset-ring-red-500",
      "-inset-ring-red-500/50",
      "-inset-ring-red-500/[0.5]",
      "-inset-ring-red-500/[50%]",
      "-inset-ring-current",
      "-inset-ring-current/50",
      "-inset-ring-current/[0.5]",
      "-inset-ring-current/[50%]",
      "-inset-ring-inherit",
      "-inset-ring-transparent",
      "-inset-ring-[#0088cc]",
      "-inset-ring-[#0088cc]/50",
      "-inset-ring-[#0088cc]/[0.5]",
      "-inset-ring-[#0088cc]/[50%]",
      "-inset-ring",
      "inset-ring--1",
      "-inset-ring-0",
      "-inset-ring-1",
      "-inset-ring-2",
      "-inset-ring-4",
      "inset-ring/foo",
      "inset-ring-0/foo",
      "inset-ring-1/foo",
      "inset-ring-2/foo",
      "inset-ring-4/foo",
      "inset-ring-[12px]/foo",
      "inset-ring-[length:var(--my-width)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "ring-offset (#1)",
    "css": "@theme {\n  --color-red-500: #ef4444;\n  --ring-offset-color-blue-500: #3b82f6;\n}\n@tailwind utilities;",
    "candidates": [
      "ring-offset-inset",
      "ring-offset-red-500",
      "ring-offset-red-500/50",
      "ring-offset-red-500/[0.5]",
      "ring-offset-red-500/[50%]",
      "ring-offset-blue-500",
      "ring-offset-current",
      "ring-offset-current/50",
      "ring-offset-current/[0.5]",
      "ring-offset-current/[50%]",
      "ring-offset-inherit",
      "ring-offset-transparent",
      "ring-offset-[#0088cc]",
      "ring-offset-[#0088cc]/50",
      "ring-offset-[#0088cc]/[0.5]",
      "ring-offset-[#0088cc]/[50%]",
      "ring-offset-[var(--my-color)]",
      "ring-offset-[var(--my-color)]/50",
      "ring-offset-[var(--my-color)]/[0.5]",
      "ring-offset-[var(--my-color)]/[50%]",
      "ring-offset-[color:var(--my-color)]",
      "ring-offset-[color:var(--my-color)]/50",
      "ring-offset-[color:var(--my-color)]/[0.5]",
      "ring-offset-[color:var(--my-color)]/[50%]",
      "ring-offset-0",
      "ring-offset-1",
      "ring-offset-2",
      "ring-offset-4",
      "ring-offset-[12px]",
      "ring-offset-[length:var(--my-width)]"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "ring-offset (#2)",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "ring-offset",
      "-ring-offset-inset",
      "-ring-offset-red-500",
      "-ring-offset-red-500/50",
      "-ring-offset-red-500/[0.5]",
      "-ring-offset-red-500/[50%]",
      "-ring-offset-current",
      "-ring-offset-current/50",
      "-ring-offset-current/[0.5]",
      "-ring-offset-current/[50%]",
      "-ring-offset-inherit",
      "-ring-offset-transparent",
      "-ring-offset-[#0088cc]",
      "-ring-offset-[#0088cc]/50",
      "-ring-offset-[#0088cc]/[0.5]",
      "-ring-offset-[#0088cc]/[50%]",
      "ring-offset--1",
      "-ring-offset-0",
      "-ring-offset-1",
      "-ring-offset-2",
      "-ring-offset-4",
      "ring-offset-0/foo",
      "ring-offset-1/foo",
      "ring-offset-2/foo",
      "ring-offset-4/foo",
      "ring-offset-[12px]/foo",
      "ring-offset-[length:var(--my-width)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "layout",
    "name": "@container",
    "css": "@tailwind utilities;",
    "candidates": [
      "@container",
      "@container-normal",
      "@container/sidebar",
      "@container-normal/sidebar",
      "@container-size",
      "@container-size/sidebar"
    ],
    "invalidCandidates": [
      "-@container",
      "-@container-normal",
      "-@container/sidebar",
      "-@container-normal/sidebar",
      "-@container-size",
      "-@container-size/sidebar"
    ],
    "batchable": false,
    "checkTheme": true
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "border-*",
    "css": "@theme {\n  --radius-none: 0px;\n  --radius-full: 9999px;\n  --radius-sm: 0.125rem;\n  --color-red-500: #ef4444;\n  --border-color-blue-500: #3b82f6;\n}\n@tailwind utilities;",
    "candidates": [
      "border",
      "border-0",
      "border-2",
      "border-4",
      "border-123",
      "border-[thin]",
      "border-[medium]",
      "border-[thick]",
      "border-[12px]",
      "border-[12px_8px]",
      "border-[0_2px_0_2px]",
      "border-[0_1]",
      "border-[thin_2px]",
      "border-[length:var(--my-width)]",
      "border-[line-width:var(--my-width)]",
      "border-red-500",
      "border-red-500/50",
      "border-red-500/2.25",
      "border-red-500/2.5",
      "border-red-500/2.75",
      "border-blue-500",
      "border-[#0088cc]",
      "border-[#0088cc]/50",
      "border-current",
      "border-current/50",
      "border-inherit",
      "border-transparent",
      "border-[var(--my-color)]",
      "border-[var(--my-color)]/50",
      "border-[color:var(--my-color)]",
      "border-[color:var(--my-color)]/50"
    ],
    "invalidCandidates": [
      "-border",
      "-border-0",
      "-border-2",
      "-border-4",
      "-border-123",
      "-border-[thin]",
      "-border-[medium]",
      "-border-[thick]",
      "-border-[12px]",
      "-border-[12px_8px]",
      "-border-[0_2px_0_2px]",
      "-border-[0_1]",
      "-border-[thin_2px]",
      "-border-[length:var(--my-width)]",
      "-border-[line-width:var(--my-width)]",
      "-border-red-500",
      "-border-red-500/50",
      "-border-red-500/2.25",
      "-border-red-500/2.5",
      "-border-red-500/2.75",
      "-border-blue-500",
      "-border-[#0088cc]",
      "-border-[#0088cc]/50",
      "-border-current",
      "-border-current/50",
      "-border-inherit",
      "-border-transparent",
      "-border-[var(--my-color)]",
      "-border-[var(--my-color)]/50",
      "-border-[color:var(--my-color)]",
      "-border-[color:var(--my-color)]/50",
      "border/foo",
      "border-0/foo",
      "border-2/foo",
      "border-4/foo",
      "border-123/foo",
      "border-[thin]/foo",
      "border-[medium]/foo",
      "border-[thick]/foo",
      "border-[12px]/foo",
      "border-[length:var(--my-width)]/foo",
      "border-[line-width:var(--my-width)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "border-x-*",
    "css": "@theme {\n  --radius-none: 0px;\n  --radius-full: 9999px;\n  --radius-sm: 0.125rem;\n  --color-red-500: #ef4444;\n  --border-color-blue-500: #3b82f6;\n}\n@tailwind utilities;",
    "candidates": [
      "border-x",
      "border-x-0",
      "border-x-2",
      "border-x-4",
      "border-x-123",
      "border-x-[thin]",
      "border-x-[medium]",
      "border-x-[thick]",
      "border-x-[12px]",
      "border-x-[12px_8px]",
      "border-x-[0_2px_0_2px]",
      "border-x-[0_1]",
      "border-x-[thin_2px]",
      "border-x-[length:var(--my-width)]",
      "border-x-[line-width:var(--my-width)]",
      "border-x-red-500",
      "border-x-red-500/50",
      "border-x-red-500/2.25",
      "border-x-red-500/2.5",
      "border-x-red-500/2.75",
      "border-x-blue-500",
      "border-x-[#0088cc]",
      "border-x-[#0088cc]/50",
      "border-x-current",
      "border-x-current/50",
      "border-x-inherit",
      "border-x-transparent",
      "border-x-[var(--my-color)]",
      "border-x-[var(--my-color)]/50",
      "border-x-[color:var(--my-color)]",
      "border-x-[color:var(--my-color)]/50"
    ],
    "invalidCandidates": [
      "-border-x",
      "-border-x-0",
      "-border-x-2",
      "-border-x-4",
      "-border-x-123",
      "-border-x-[thin]",
      "-border-x-[medium]",
      "-border-x-[thick]",
      "-border-x-[12px]",
      "-border-x-[12px_8px]",
      "-border-x-[0_2px_0_2px]",
      "-border-x-[0_1]",
      "-border-x-[thin_2px]",
      "-border-x-[length:var(--my-width)]",
      "-border-x-[line-width:var(--my-width)]",
      "-border-x-red-500",
      "-border-x-red-500/50",
      "-border-x-red-500/2.25",
      "-border-x-red-500/2.5",
      "-border-x-red-500/2.75",
      "-border-x-blue-500",
      "-border-x-[#0088cc]",
      "-border-x-[#0088cc]/50",
      "-border-x-current",
      "-border-x-current/50",
      "-border-x-inherit",
      "-border-x-transparent",
      "-border-x-[var(--my-color)]",
      "-border-x-[var(--my-color)]/50",
      "-border-x-[color:var(--my-color)]",
      "-border-x-[color:var(--my-color)]/50",
      "border-x/foo",
      "border-x-0/foo",
      "border-x-2/foo",
      "border-x-4/foo",
      "border-x-123/foo",
      "border-x-[thin]/foo",
      "border-x-[medium]/foo",
      "border-x-[thick]/foo",
      "border-x-[12px]/foo",
      "border-x-[length:var(--my-width)]/foo",
      "border-x-[line-width:var(--my-width)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "border-y-*",
    "css": "@theme {\n  --radius-none: 0px;\n  --radius-full: 9999px;\n  --radius-sm: 0.125rem;\n  --color-red-500: #ef4444;\n  --border-color-blue-500: #3b82f6;\n}\n@tailwind utilities;",
    "candidates": [
      "border-y",
      "border-y-0",
      "border-y-2",
      "border-y-4",
      "border-y-123",
      "border-y-[thin]",
      "border-y-[medium]",
      "border-y-[thick]",
      "border-y-[12px]",
      "border-y-[12px_8px]",
      "border-y-[0_2px_0_2px]",
      "border-y-[0_1]",
      "border-y-[thin_2px]",
      "border-y-[length:var(--my-width)]",
      "border-y-[line-width:var(--my-width)]",
      "border-y-red-500",
      "border-y-red-500/50",
      "border-y-red-500/2.25",
      "border-y-red-500/2.5",
      "border-y-red-500/2.75",
      "border-y-blue-500",
      "border-y-[#0088cc]",
      "border-y-[#0088cc]/50",
      "border-y-current",
      "border-y-current/50",
      "border-y-inherit",
      "border-y-transparent",
      "border-y-[var(--my-color)]",
      "border-y-[var(--my-color)]/50",
      "border-y-[color:var(--my-color)]",
      "border-y-[color:var(--my-color)]/50"
    ],
    "invalidCandidates": [
      "-border-y",
      "-border-y-0",
      "-border-y-2",
      "-border-y-4",
      "-border-y-123",
      "-border-y-[thin]",
      "-border-y-[medium]",
      "-border-y-[thick]",
      "-border-y-[12px]",
      "-border-y-[12px_8px]",
      "-border-y-[0_2px_0_2px]",
      "-border-y-[0_1]",
      "-border-y-[thin_2px]",
      "-border-y-[length:var(--my-width)]",
      "-border-y-[line-width:var(--my-width)]",
      "-border-y-red-500",
      "-border-y-red-500/50",
      "-border-y-red-500/2.25",
      "-border-y-red-500/2.5",
      "-border-y-red-500/2.75",
      "-border-y-blue-500",
      "-border-y-[#0088cc]",
      "-border-y-[#0088cc]/50",
      "-border-y-current",
      "-border-y-current/50",
      "-border-y-inherit",
      "-border-y-transparent",
      "-border-y-[var(--my-color)]",
      "-border-y-[var(--my-color)]/50",
      "-border-y-[color:var(--my-color)]",
      "-border-y-[color:var(--my-color)]/50",
      "border-y/foo",
      "border-y-0/foo",
      "border-y-2/foo",
      "border-y-4/foo",
      "border-y-123/foo",
      "border-y-[thin]/foo",
      "border-y-[medium]/foo",
      "border-y-[thick]/foo",
      "border-y-[12px]/foo",
      "border-y-[length:var(--my-width)]/foo",
      "border-y-[line-width:var(--my-width)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "border-s-*",
    "css": "@theme {\n  --radius-none: 0px;\n  --radius-full: 9999px;\n  --radius-sm: 0.125rem;\n  --color-red-500: #ef4444;\n  --border-color-blue-500: #3b82f6;\n}\n@tailwind utilities;",
    "candidates": [
      "border-s",
      "border-s-0",
      "border-s-2",
      "border-s-4",
      "border-s-123",
      "border-s-[thin]",
      "border-s-[medium]",
      "border-s-[thick]",
      "border-s-[12px]",
      "border-s-[12px_8px]",
      "border-s-[0_2px_0_2px]",
      "border-s-[0_1]",
      "border-s-[thin_2px]",
      "border-s-[length:var(--my-width)]",
      "border-s-[line-width:var(--my-width)]",
      "border-s-red-500",
      "border-s-red-500/50",
      "border-s-red-500/2.25",
      "border-s-red-500/2.5",
      "border-s-red-500/2.75",
      "border-s-blue-500",
      "border-s-[#0088cc]",
      "border-s-[#0088cc]/50",
      "border-s-current",
      "border-s-current/50",
      "border-s-inherit",
      "border-s-transparent",
      "border-s-[var(--my-color)]",
      "border-s-[var(--my-color)]/50",
      "border-s-[color:var(--my-color)]",
      "border-s-[color:var(--my-color)]/50"
    ],
    "invalidCandidates": [
      "-border-s",
      "-border-s-0",
      "-border-s-2",
      "-border-s-4",
      "-border-s-123",
      "-border-s-[thin]",
      "-border-s-[medium]",
      "-border-s-[thick]",
      "-border-s-[12px]",
      "-border-s-[12px_8px]",
      "-border-s-[0_2px_0_2px]",
      "-border-s-[0_1]",
      "-border-s-[thin_2px]",
      "-border-s-[length:var(--my-width)]",
      "-border-s-[line-width:var(--my-width)]",
      "-border-s-red-500",
      "-border-s-red-500/50",
      "-border-s-red-500/2.25",
      "-border-s-red-500/2.5",
      "-border-s-red-500/2.75",
      "-border-s-blue-500",
      "-border-s-[#0088cc]",
      "-border-s-[#0088cc]/50",
      "-border-s-current",
      "-border-s-current/50",
      "-border-s-inherit",
      "-border-s-transparent",
      "-border-s-[var(--my-color)]",
      "-border-s-[var(--my-color)]/50",
      "-border-s-[color:var(--my-color)]",
      "-border-s-[color:var(--my-color)]/50",
      "border-s/foo",
      "border-s-0/foo",
      "border-s-2/foo",
      "border-s-4/foo",
      "border-s-123/foo",
      "border-s-[thin]/foo",
      "border-s-[medium]/foo",
      "border-s-[thick]/foo",
      "border-s-[12px]/foo",
      "border-s-[length:var(--my-width)]/foo",
      "border-s-[line-width:var(--my-width)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "border-e-*",
    "css": "@theme {\n  --radius-none: 0px;\n  --radius-full: 9999px;\n  --radius-sm: 0.125rem;\n  --color-red-500: #ef4444;\n  --border-color-blue-500: #3b82f6;\n}\n@tailwind utilities;",
    "candidates": [
      "border-e",
      "border-e-0",
      "border-e-2",
      "border-e-4",
      "border-e-123",
      "border-e-[thin]",
      "border-e-[medium]",
      "border-e-[thick]",
      "border-e-[12px]",
      "border-e-[12px_8px]",
      "border-e-[0_2px_0_2px]",
      "border-e-[0_1]",
      "border-e-[thin_2px]",
      "border-e-[length:var(--my-width)]",
      "border-e-[line-width:var(--my-width)]",
      "border-e-red-500",
      "border-e-red-500/50",
      "border-e-red-500/2.25",
      "border-e-red-500/2.5",
      "border-e-red-500/2.75",
      "border-e-blue-500",
      "border-e-[#0088cc]",
      "border-e-[#0088cc]/50",
      "border-e-current",
      "border-e-current/50",
      "border-e-inherit",
      "border-e-transparent",
      "border-e-[var(--my-color)]",
      "border-e-[var(--my-color)]/50",
      "border-e-[color:var(--my-color)]",
      "border-e-[color:var(--my-color)]/50"
    ],
    "invalidCandidates": [
      "-border-e",
      "-border-e-0",
      "-border-e-2",
      "-border-e-4",
      "-border-e-123",
      "-border-e-[thin]",
      "-border-e-[medium]",
      "-border-e-[thick]",
      "-border-e-[12px]",
      "-border-e-[12px_8px]",
      "-border-e-[0_2px_0_2px]",
      "-border-e-[0_1]",
      "-border-e-[thin_2px]",
      "-border-e-[length:var(--my-width)]",
      "-border-e-[line-width:var(--my-width)]",
      "-border-e-red-500",
      "-border-e-red-500/50",
      "-border-e-red-500/2.25",
      "-border-e-red-500/2.5",
      "-border-e-red-500/2.75",
      "-border-e-blue-500",
      "-border-e-[#0088cc]",
      "-border-e-[#0088cc]/50",
      "-border-e-current",
      "-border-e-current/50",
      "-border-e-inherit",
      "-border-e-transparent",
      "-border-e-[var(--my-color)]",
      "-border-e-[var(--my-color)]/50",
      "-border-e-[color:var(--my-color)]",
      "-border-e-[color:var(--my-color)]/50",
      "border-e/foo",
      "border-e-0/foo",
      "border-e-2/foo",
      "border-e-4/foo",
      "border-e-123/foo",
      "border-e-[thin]/foo",
      "border-e-[medium]/foo",
      "border-e-[thick]/foo",
      "border-e-[12px]/foo",
      "border-e-[length:var(--my-width)]/foo",
      "border-e-[line-width:var(--my-width)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "border-t-*",
    "css": "@theme {\n  --radius-none: 0px;\n  --radius-full: 9999px;\n  --radius-sm: 0.125rem;\n  --color-red-500: #ef4444;\n  --border-color-blue-500: #3b82f6;\n}\n@tailwind utilities;",
    "candidates": [
      "border-t",
      "border-t-0",
      "border-t-2",
      "border-t-4",
      "border-t-123",
      "border-t-[thin]",
      "border-t-[medium]",
      "border-t-[thick]",
      "border-t-[12px]",
      "border-t-[12px_8px]",
      "border-t-[0_2px_0_2px]",
      "border-t-[0_1]",
      "border-t-[thin_2px]",
      "border-t-[length:var(--my-width)]",
      "border-t-[line-width:var(--my-width)]",
      "border-t-red-500",
      "border-t-red-500/50",
      "border-t-red-500/2.25",
      "border-t-red-500/2.5",
      "border-t-red-500/2.75",
      "border-t-blue-500",
      "border-t-[#0088cc]",
      "border-t-[#0088cc]/50",
      "border-t-current",
      "border-t-current/50",
      "border-t-inherit",
      "border-t-transparent",
      "border-t-[var(--my-color)]",
      "border-t-[var(--my-color)]/50",
      "border-t-[color:var(--my-color)]",
      "border-t-[color:var(--my-color)]/50"
    ],
    "invalidCandidates": [
      "-border-t",
      "-border-t-0",
      "-border-t-2",
      "-border-t-4",
      "-border-t-123",
      "-border-t-[thin]",
      "-border-t-[medium]",
      "-border-t-[thick]",
      "-border-t-[12px]",
      "-border-t-[12px_8px]",
      "-border-t-[0_2px_0_2px]",
      "-border-t-[0_1]",
      "-border-t-[thin_2px]",
      "-border-t-[length:var(--my-width)]",
      "-border-t-[line-width:var(--my-width)]",
      "-border-t-red-500",
      "-border-t-red-500/50",
      "-border-t-red-500/2.25",
      "-border-t-red-500/2.5",
      "-border-t-red-500/2.75",
      "-border-t-blue-500",
      "-border-t-[#0088cc]",
      "-border-t-[#0088cc]/50",
      "-border-t-current",
      "-border-t-current/50",
      "-border-t-inherit",
      "-border-t-transparent",
      "-border-t-[var(--my-color)]",
      "-border-t-[var(--my-color)]/50",
      "-border-t-[color:var(--my-color)]",
      "-border-t-[color:var(--my-color)]/50",
      "border-t/foo",
      "border-t-0/foo",
      "border-t-2/foo",
      "border-t-4/foo",
      "border-t-123/foo",
      "border-t-[thin]/foo",
      "border-t-[medium]/foo",
      "border-t-[thick]/foo",
      "border-t-[12px]/foo",
      "border-t-[length:var(--my-width)]/foo",
      "border-t-[line-width:var(--my-width)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "border-r-*",
    "css": "@theme {\n  --radius-none: 0px;\n  --radius-full: 9999px;\n  --radius-sm: 0.125rem;\n  --color-red-500: #ef4444;\n  --border-color-blue-500: #3b82f6;\n}\n@tailwind utilities;",
    "candidates": [
      "border-r",
      "border-r-0",
      "border-r-2",
      "border-r-4",
      "border-r-123",
      "border-r-[thin]",
      "border-r-[medium]",
      "border-r-[thick]",
      "border-r-[12px]",
      "border-r-[12px_8px]",
      "border-r-[0_2px_0_2px]",
      "border-r-[0_1]",
      "border-r-[thin_2px]",
      "border-r-[length:var(--my-width)]",
      "border-r-[line-width:var(--my-width)]",
      "border-r-red-500",
      "border-r-red-500/50",
      "border-r-red-500/2.25",
      "border-r-red-500/2.5",
      "border-r-red-500/2.75",
      "border-r-blue-500",
      "border-r-[#0088cc]",
      "border-r-[#0088cc]/50",
      "border-r-current",
      "border-r-current/50",
      "border-r-inherit",
      "border-r-transparent",
      "border-r-[var(--my-color)]",
      "border-r-[var(--my-color)]/50",
      "border-r-[color:var(--my-color)]",
      "border-r-[color:var(--my-color)]/50"
    ],
    "invalidCandidates": [
      "-border-r",
      "-border-r-0",
      "-border-r-2",
      "-border-r-4",
      "-border-r-123",
      "-border-r-[thin]",
      "-border-r-[medium]",
      "-border-r-[thick]",
      "-border-r-[12px]",
      "-border-r-[12px_8px]",
      "-border-r-[0_2px_0_2px]",
      "-border-r-[0_1]",
      "-border-r-[thin_2px]",
      "-border-r-[length:var(--my-width)]",
      "-border-r-[line-width:var(--my-width)]",
      "-border-r-red-500",
      "-border-r-red-500/50",
      "-border-r-red-500/2.25",
      "-border-r-red-500/2.5",
      "-border-r-red-500/2.75",
      "-border-r-blue-500",
      "-border-r-[#0088cc]",
      "-border-r-[#0088cc]/50",
      "-border-r-current",
      "-border-r-current/50",
      "-border-r-inherit",
      "-border-r-transparent",
      "-border-r-[var(--my-color)]",
      "-border-r-[var(--my-color)]/50",
      "-border-r-[color:var(--my-color)]",
      "-border-r-[color:var(--my-color)]/50",
      "border-r/foo",
      "border-r-0/foo",
      "border-r-2/foo",
      "border-r-4/foo",
      "border-r-123/foo",
      "border-r-[thin]/foo",
      "border-r-[medium]/foo",
      "border-r-[thick]/foo",
      "border-r-[12px]/foo",
      "border-r-[length:var(--my-width)]/foo",
      "border-r-[line-width:var(--my-width)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "border-b-*",
    "css": "@theme {\n  --radius-none: 0px;\n  --radius-full: 9999px;\n  --radius-sm: 0.125rem;\n  --color-red-500: #ef4444;\n  --border-color-blue-500: #3b82f6;\n}\n@tailwind utilities;",
    "candidates": [
      "border-b",
      "border-b-0",
      "border-b-2",
      "border-b-4",
      "border-b-123",
      "border-b-[thin]",
      "border-b-[medium]",
      "border-b-[thick]",
      "border-b-[12px]",
      "border-b-[12px_8px]",
      "border-b-[0_2px_0_2px]",
      "border-b-[0_1]",
      "border-b-[thin_2px]",
      "border-b-[length:var(--my-width)]",
      "border-b-[line-width:var(--my-width)]",
      "border-b-red-500",
      "border-b-red-500/50",
      "border-b-red-500/2.25",
      "border-b-red-500/2.5",
      "border-b-red-500/2.75",
      "border-b-blue-500",
      "border-b-[#0088cc]",
      "border-b-[#0088cc]/50",
      "border-b-current",
      "border-b-current/50",
      "border-b-inherit",
      "border-b-transparent",
      "border-b-[var(--my-color)]",
      "border-b-[var(--my-color)]/50",
      "border-b-[color:var(--my-color)]",
      "border-b-[color:var(--my-color)]/50"
    ],
    "invalidCandidates": [
      "-border-b",
      "-border-b-0",
      "-border-b-2",
      "-border-b-4",
      "-border-b-123",
      "-border-b-[thin]",
      "-border-b-[medium]",
      "-border-b-[thick]",
      "-border-b-[12px]",
      "-border-b-[12px_8px]",
      "-border-b-[0_2px_0_2px]",
      "-border-b-[0_1]",
      "-border-b-[thin_2px]",
      "-border-b-[length:var(--my-width)]",
      "-border-b-[line-width:var(--my-width)]",
      "-border-b-red-500",
      "-border-b-red-500/50",
      "-border-b-red-500/2.25",
      "-border-b-red-500/2.5",
      "-border-b-red-500/2.75",
      "-border-b-blue-500",
      "-border-b-[#0088cc]",
      "-border-b-[#0088cc]/50",
      "-border-b-current",
      "-border-b-current/50",
      "-border-b-inherit",
      "-border-b-transparent",
      "-border-b-[var(--my-color)]",
      "-border-b-[var(--my-color)]/50",
      "-border-b-[color:var(--my-color)]",
      "-border-b-[color:var(--my-color)]/50",
      "border-b/foo",
      "border-b-0/foo",
      "border-b-2/foo",
      "border-b-4/foo",
      "border-b-123/foo",
      "border-b-[thin]/foo",
      "border-b-[medium]/foo",
      "border-b-[thick]/foo",
      "border-b-[12px]/foo",
      "border-b-[length:var(--my-width)]/foo",
      "border-b-[line-width:var(--my-width)]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "borders-and-rings",
    "name": "border-l-*",
    "css": "@theme {\n  --radius-none: 0px;\n  --radius-full: 9999px;\n  --radius-sm: 0.125rem;\n  --color-red-500: #ef4444;\n  --border-color-blue-500: #3b82f6;\n}\n@tailwind utilities;",
    "candidates": [
      "border-l",
      "border-l-0",
      "border-l-2",
      "border-l-4",
      "border-l-123",
      "border-l-[thin]",
      "border-l-[medium]",
      "border-l-[thick]",
      "border-l-[12px]",
      "border-l-[12px_8px]",
      "border-l-[0_2px_0_2px]",
      "border-l-[0_1]",
      "border-l-[thin_2px]",
      "border-l-[length:var(--my-width)]",
      "border-l-[line-width:var(--my-width)]",
      "border-l-red-500",
      "border-l-red-500/50",
      "border-l-red-500/2.25",
      "border-l-red-500/2.5",
      "border-l-red-500/2.75",
      "border-l-blue-500",
      "border-l-[#0088cc]",
      "border-l-[#0088cc]/50",
      "border-l-current",
      "border-l-current/50",
      "border-l-inherit",
      "border-l-transparent",
      "border-l-[var(--my-color)]",
      "border-l-[var(--my-color)]/50",
      "border-l-[color:var(--my-color)]",
      "border-l-[color:var(--my-color)]/50"
    ],
    "invalidCandidates": [
      "-border-l",
      "-border-l-0",
      "-border-l-2",
      "-border-l-4",
      "-border-l-123",
      "-border-l-[thin]",
      "-border-l-[medium]",
      "-border-l-[thick]",
      "-border-l-[12px]",
      "-border-l-[12px_8px]",
      "-border-l-[0_2px_0_2px]",
      "-border-l-[0_1]",
      "-border-l-[thin_2px]",
      "-border-l-[length:var(--my-width)]",
      "-border-l-[line-width:var(--my-width)]",
      "-border-l-red-500",
      "-border-l-red-500/50",
      "-border-l-red-500/2.25",
      "-border-l-red-500/2.5",
      "-border-l-red-500/2.75",
      "-border-l-blue-500",
      "-border-l-[#0088cc]",
      "-border-l-[#0088cc]/50",
      "-border-l-current",
      "-border-l-current/50",
      "-border-l-inherit",
      "-border-l-transparent",
      "-border-l-[var(--my-color)]",
      "-border-l-[var(--my-color)]/50",
      "-border-l-[color:var(--my-color)]",
      "-border-l-[color:var(--my-color)]/50",
      "border-l/foo",
      "border-l-0/foo",
      "border-l-2/foo",
      "border-l-4/foo",
      "border-l-123/foo",
      "border-l-[thin]/foo",
      "border-l-[medium]/foo",
      "border-l-[thick]/foo",
      "border-l-[12px]/foo",
      "border-l-[length:var(--my-width)]/foo",
      "border-l-[line-width:var(--my-width)]/foo"
    ]
  },
  {
    "kind": "expect-error",
    "group": "custom-utilities",
    "name": "custom utilities must use a valid name definitions",
    "css": "@utility push-| {\n  right: 100%;\n}",
    "candidates": []
  },
  {
    "kind": "expect-error",
    "group": "custom-utilities",
    "name": "custom utilities must use a valid name definitions (#2)",
    "css": "@utility ~push {\n  right: 100%;\n}",
    "candidates": []
  },
  {
    "kind": "expect-error",
    "group": "custom-utilities",
    "name": "custom utilities must use a valid name definitions (#3)",
    "css": "@utility @push {\n  right: 100%;\n}",
    "candidates": []
  },
  {
    "kind": "full-css",
    "group": "custom-utilities",
    "name": "custom utilities work with `@apply`",
    "css": "@utility foo {\n  @apply flex flex-col underline;\n}\n\n@utility bar {\n  @apply z-10;\n\n  .baz {\n    @apply z-20;\n  }\n}\n\n@tailwind utilities;",
    "candidates": [
      "foo",
      "hover:foo",
      "bar"
    ]
  },
  {
    "kind": "full-css",
    "group": "custom-utilities",
    "name": "referencing custom utilities in custom utilities via `@apply` should work",
    "css": "@utility foo {\n  @apply flex flex-col underline;\n}\n\n@utility bar {\n  @apply dark:foo flex-wrap;\n}\n\n@tailwind utilities;",
    "candidates": [
      "bar"
    ]
  },
  {
    "kind": "expect-error",
    "group": "custom-utilities",
    "name": "custom utilities with `@apply` causing circular dependencies should error",
    "css": "@utility foo {\n  @apply flex-wrap hover:bar;\n}\n\n@utility bar {\n  @apply flex dark:foo;\n}\n\n@tailwind utilities;",
    "candidates": [
      "foo",
      "bar"
    ]
  },
  {
    "kind": "expect-error",
    "group": "custom-utilities",
    "name": "custom utilities with `@apply` causing circular dependencies should error (deeply nesting)",
    "css": "@utility foo {\n  .bar {\n    .baz {\n      .qux {\n        @apply flex-wrap hover:bar;\n      }\n    }\n  }\n}\n\n@utility bar {\n  .baz {\n    .qux {\n      @apply flex dark:foo;\n    }\n  }\n}\n\n@tailwind utilities;",
    "candidates": [
      "foo",
      "bar"
    ]
  },
  {
    "kind": "expect-error",
    "group": "custom-utilities",
    "name": "custom utilities with `@apply` causing circular dependencies should error (multiple levels)",
    "css": "body {\n  @apply foo;\n}\n\n@utility foo {\n  @apply flex-wrap hover:bar;\n}\n\n@utility bar {\n  @apply flex dark:baz;\n}\n\n@utility baz {\n  @apply flex-wrap hover:foo;\n}\n\n@tailwind utilities;",
    "candidates": [
      "foo",
      "bar"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "legacy-compat",
    "name": "legacy: bg-gradient-*",
    "css": "@tailwind utilities;",
    "candidates": [
      "bg-gradient-to-t",
      "bg-gradient-to-tr",
      "bg-gradient-to-r",
      "bg-gradient-to-br",
      "bg-gradient-to-b",
      "bg-gradient-to-bl",
      "bg-gradient-to-l",
      "bg-gradient-to-tl"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "legacy-compat",
    "name": "legacy: max-w-screen",
    "css": "@theme {\n  --breakpoint-sm: 40rem;\n  --breakpoint-md: 48rem;\n  --breakpoint-lg: 64rem;\n  --breakpoint-xl: 80rem;\n  --breakpoint-2xl: 96rem;\n}\n@tailwind utilities;",
    "candidates": [
      "max-w-screen-sm",
      "max-w-screen-md",
      "max-w-screen-lg",
      "max-w-screen-xl",
      "max-w-screen-2xl"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "legacy-compat",
    "name": "legacy: max-w-screen",
    "css": "@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "max-w-screen-oh",
      "max-w-screen-4",
      "max-w-screen-[4px]",
      "-max-w-screen-sm",
      "-max-w-screen-[4px]",
      "max-w-screen-none/foo",
      "max-w-screen-full/foo",
      "max-w-screen-max/foo",
      "max-w-screen-max/foo",
      "max-w-screen-fit/foo",
      "max-w-screen-4/foo",
      "max-w-screen-xl/foo",
      "max-w-screen-[4px]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "legacy-compat",
    "name": "legacy: box-decoration",
    "css": "@tailwind utilities;",
    "candidates": [
      "decoration-slice",
      "decoration-clone"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "legacy-compat",
    "name": "legacy: overflow-ellipsis",
    "css": "@tailwind utilities;",
    "candidates": [
      "overflow-ellipsis"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "legacy-compat",
    "name": "legacy: flex-grow",
    "css": "@tailwind utilities;",
    "candidates": [
      "flex-grow",
      "flex-grow-0",
      "flex-grow-[123]"
    ],
    "invalidCandidates": [
      "-flex-grow",
      "flex-grow--1",
      "flex-grow-1.5",
      "-flex-grow-0",
      "-flex-grow-[123]",
      "flex-grow-unknown",
      "flex-grow/foo",
      "flex-grow-0/foo",
      "flex-grow-[123]/foo"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "legacy-compat",
    "name": "legacy: flex-shrink",
    "css": "@tailwind utilities;",
    "candidates": [
      "flex-shrink",
      "flex-shrink-0",
      "flex-shrink-[123]"
    ],
    "invalidCandidates": [
      "-flex-shrink",
      "flex-shrink--1",
      "flex-shrink-1.5",
      "-flex-shrink-0",
      "-flex-shrink-[123]",
      "flex-shrink-unknown",
      "flex-shrink/foo",
      "flex-shrink-0/foo",
      "flex-shrink-[123]/foo"
    ]
  }
],
};

export default suite;
