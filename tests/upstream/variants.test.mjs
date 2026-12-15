// Replicated from official tailwindlabs/tailwindcss v4.1.18:
// - packages/tailwindcss/src/variants.test.ts (all 90 built-in variant blocks, compound variants, breakpoints, container queries, sorting)
// Verified live against official tailwindcss@4.1.18 compile().build() oracle.
// Total test entries: 100 (498 positive candidates, 167 negative candidates).

export const suite = {
  id: "variants",
  title: "Upstream Tailwind CSS v4.1.18 Variants",
  tests: [
  {
    "kind": "utility-batch",
    "group": "pseudo-elements",
    "name": "*",
    "css": "@tailwind utilities;",
    "candidates": [
      "*:flex"
    ],
    "invalidCandidates": [
      "*/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-elements",
    "name": "**",
    "css": "@tailwind utilities;",
    "candidates": [
      "**:flex"
    ],
    "invalidCandidates": [
      "**/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-elements",
    "name": "first-letter",
    "css": "@tailwind utilities;",
    "candidates": [
      "first-letter:flex"
    ],
    "invalidCandidates": [
      "first-letter/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-elements",
    "name": "first-line",
    "css": "@tailwind utilities;",
    "candidates": [
      "first-line:flex"
    ],
    "invalidCandidates": [
      "first-line/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-elements",
    "name": "marker",
    "css": "@tailwind utilities;",
    "candidates": [
      "marker:flex"
    ],
    "invalidCandidates": [
      "marker/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-elements",
    "name": "selection",
    "css": "@tailwind utilities;",
    "candidates": [
      "selection:flex"
    ],
    "invalidCandidates": [
      "selection/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-elements",
    "name": "file",
    "css": "@tailwind utilities;",
    "candidates": [
      "file:flex"
    ],
    "invalidCandidates": [
      "file/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-elements",
    "name": "placeholder",
    "css": "@tailwind utilities;",
    "candidates": [
      "placeholder:flex"
    ],
    "invalidCandidates": [
      "placeholder/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-elements",
    "name": "backdrop",
    "css": "@tailwind utilities;",
    "candidates": [
      "backdrop:flex"
    ],
    "invalidCandidates": [
      "backdrop/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-elements",
    "name": "details-content",
    "css": "@tailwind utilities;",
    "candidates": [
      "details-content:flex"
    ],
    "invalidCandidates": [
      "details-content/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-elements",
    "name": "before",
    "css": "@tailwind utilities;",
    "candidates": [
      "before:flex"
    ],
    "invalidCandidates": [
      "before/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-elements",
    "name": "after",
    "css": "@tailwind utilities;",
    "candidates": [
      "after:flex"
    ],
    "invalidCandidates": [
      "after/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "first",
    "css": "@tailwind utilities;",
    "candidates": [
      "first:flex",
      "group-first:flex",
      "peer-first:flex"
    ],
    "invalidCandidates": [
      "first/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "last",
    "css": "@tailwind utilities;",
    "candidates": [
      "last:flex",
      "group-last:flex",
      "peer-last:flex"
    ],
    "invalidCandidates": [
      "last/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "only",
    "css": "@tailwind utilities;",
    "candidates": [
      "only:flex",
      "group-only:flex",
      "peer-only:flex"
    ],
    "invalidCandidates": [
      "only/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "odd",
    "css": "@tailwind utilities;",
    "candidates": [
      "odd:flex",
      "group-odd:flex",
      "peer-odd:flex"
    ],
    "invalidCandidates": [
      "odd/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "even",
    "css": "@tailwind utilities;",
    "candidates": [
      "even:flex",
      "group-even:flex",
      "peer-even:flex"
    ],
    "invalidCandidates": [
      "even/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "first-of-type",
    "css": "@tailwind utilities;",
    "candidates": [
      "first-of-type:flex",
      "group-first-of-type:flex",
      "peer-first-of-type:flex"
    ],
    "invalidCandidates": [
      "first-of-type/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "last-of-type",
    "css": "@tailwind utilities;",
    "candidates": [
      "last-of-type:flex",
      "group-last-of-type:flex",
      "peer-last-of-type:flex"
    ],
    "invalidCandidates": [
      "last-of-type/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "only-of-type",
    "css": "@tailwind utilities;",
    "candidates": [
      "only-of-type:flex",
      "group-only-of-type:flex",
      "peer-only-of-type:flex"
    ],
    "invalidCandidates": [
      "only-of-type/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "visited",
    "css": "@tailwind utilities;",
    "candidates": [
      "visited:flex",
      "group-visited:flex",
      "peer-visited:flex"
    ],
    "invalidCandidates": [
      "visited/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "target",
    "css": "@tailwind utilities;",
    "candidates": [
      "target:flex",
      "group-target:flex",
      "peer-target:flex"
    ],
    "invalidCandidates": [
      "target/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "open",
    "css": "@tailwind utilities;",
    "candidates": [
      "open:flex",
      "group-open:flex",
      "peer-open:flex",
      "not-open:flex"
    ],
    "invalidCandidates": [
      "open/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "default",
    "css": "@tailwind utilities;",
    "candidates": [
      "default:flex",
      "group-default:flex",
      "peer-default:flex"
    ],
    "invalidCandidates": [
      "default/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "checked",
    "css": "@tailwind utilities;",
    "candidates": [
      "checked:flex",
      "group-checked:flex",
      "peer-checked:flex"
    ],
    "invalidCandidates": [
      "checked/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "compound",
    "name": "indeterminate",
    "css": "@tailwind utilities;",
    "candidates": [
      "indeterminate:flex",
      "group-indeterminate:flex",
      "peer-indeterminate:flex"
    ],
    "invalidCandidates": [
      "indeterminate/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "placeholder-shown",
    "css": "@tailwind utilities;",
    "candidates": [
      "placeholder-shown:flex",
      "group-placeholder-shown:flex",
      "peer-placeholder-shown:flex"
    ],
    "invalidCandidates": [
      "placeholder-shown/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "autofill",
    "css": "@tailwind utilities;",
    "candidates": [
      "autofill:flex",
      "group-autofill:flex",
      "peer-autofill:flex"
    ],
    "invalidCandidates": [
      "autofill/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "optional",
    "css": "@tailwind utilities;",
    "candidates": [
      "optional:flex",
      "group-optional:flex",
      "peer-optional:flex"
    ],
    "invalidCandidates": [
      "optional/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "required",
    "css": "@tailwind utilities;",
    "candidates": [
      "required:flex",
      "group-required:flex",
      "peer-required:flex"
    ],
    "invalidCandidates": [
      "required/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "valid",
    "css": "@tailwind utilities;",
    "candidates": [
      "valid:flex",
      "group-valid:flex",
      "peer-valid:flex"
    ],
    "invalidCandidates": [
      "valid/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "compound",
    "name": "invalid",
    "css": "@tailwind utilities;",
    "candidates": [
      "invalid:flex",
      "group-invalid:flex",
      "peer-invalid:flex"
    ],
    "invalidCandidates": [
      "invalid/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "user-valid",
    "css": "@tailwind utilities;",
    "candidates": [
      "user-valid:flex",
      "group-user-valid:flex",
      "peer-user-valid:flex"
    ],
    "invalidCandidates": [
      "user-valid/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "user-invalid",
    "css": "@tailwind utilities;",
    "candidates": [
      "user-invalid:flex",
      "group-user-invalid:flex",
      "peer-user-invalid:flex"
    ],
    "invalidCandidates": [
      "invalid/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "compound",
    "name": "in-range",
    "css": "@tailwind utilities;",
    "candidates": [
      "in-range:flex",
      "group-in-range:flex",
      "peer-in-range:flex"
    ],
    "invalidCandidates": [
      "in-range/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "out-of-range",
    "css": "@tailwind utilities;",
    "candidates": [
      "out-of-range:flex",
      "group-out-of-range:flex",
      "peer-out-of-range:flex"
    ],
    "invalidCandidates": [
      "out-of-range/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "read-only",
    "css": "@tailwind utilities;",
    "candidates": [
      "read-only:flex",
      "group-read-only:flex",
      "peer-read-only:flex"
    ],
    "invalidCandidates": [
      "read-only/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "empty",
    "css": "@tailwind utilities;",
    "candidates": [
      "empty:flex",
      "group-empty:flex",
      "peer-empty:flex"
    ],
    "invalidCandidates": [
      "empty/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "focus-within",
    "css": "@tailwind utilities;",
    "candidates": [
      "focus-within:flex",
      "group-focus-within:flex",
      "peer-focus-within:flex"
    ],
    "invalidCandidates": [
      "focus-within/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "hover",
    "css": "@tailwind utilities;",
    "candidates": [
      "hover:flex",
      "group-hover:flex",
      "peer-hover:flex"
    ],
    "invalidCandidates": [
      "hover/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "focus",
    "css": "@tailwind utilities;",
    "candidates": [
      "focus:flex",
      "group-focus:flex",
      "peer-focus:flex"
    ],
    "invalidCandidates": [
      "focus/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "compound",
    "name": "group-hover group-focus sorting",
    "css": "@tailwind utilities;",
    "candidates": [
      "group-hover:flex",
      "group-focus:flex",
      "group-focus:flex",
      "group-hover:flex"
    ],
    "batchable": false
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "focus-visible",
    "css": "@tailwind utilities;",
    "candidates": [
      "focus-visible:flex",
      "group-focus-visible:flex",
      "peer-focus-visible:flex"
    ],
    "invalidCandidates": [
      "focus-visible/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "active",
    "css": "@tailwind utilities;",
    "candidates": [
      "active:flex",
      "group-active:flex",
      "peer-active:flex"
    ],
    "invalidCandidates": [
      "active/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "enabled",
    "css": "@tailwind utilities;",
    "candidates": [
      "enabled:flex",
      "group-enabled:flex",
      "peer-enabled:flex"
    ],
    "invalidCandidates": [
      "enabled/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "disabled",
    "css": "@tailwind utilities;",
    "candidates": [
      "disabled:flex",
      "group-disabled:flex",
      "peer-disabled:flex"
    ],
    "invalidCandidates": [
      "disabled/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "compound",
    "name": "inert",
    "css": "@tailwind utilities;",
    "candidates": [
      "inert:flex",
      "group-inert:flex",
      "peer-inert:flex"
    ],
    "invalidCandidates": [
      "inert/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "compound",
    "name": "group-[...]",
    "css": "@tailwind utilities;",
    "candidates": [
      "group-[&_p]:flex",
      "group-[&_p]:hover:flex",
      "hover:group-[&_p]:flex",
      "hover:group-[&_p]:hover:flex",
      "group-[&:hover]:group-[&_p]:flex"
    ],
    "invalidCandidates": [
      "group-[]:flex",
      "group-hover/[]:flex",
      "group-[@media_foo]:flex",
      "group-[>img]:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "compound",
    "name": "group-* (#1)",
    "css": "@custom-variant hocus {\n  &:hover,\n  &:focus {\n    @slot;\n  }\n}\n@tailwind utilities;",
    "candidates": [
      "group-hover:flex",
      "group-focus:flex",
      "group-hocus:flex",
      "group-hover:group-focus:flex",
      "group-focus:group-hover:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "compound",
    "name": "group-* (#2)",
    "css": "@custom-variant custom-at-rule (@media foo);\n@custom-variant nested-selectors {\n  &:hover {\n    &:focus {\n      @slot;\n    }\n  }\n}\n@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "group-custom-at-rule:flex",
      "group-nested-selectors:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "compound",
    "name": "peer-[...]",
    "css": "@tailwind utilities;",
    "candidates": [
      "peer-[&_p]:flex",
      "peer-[&_p]:hover:flex",
      "hover:peer-[&_p]:flex",
      "hover:peer-[&_p]:focus:flex",
      "peer-[&:hover]:peer-[&_p]:flex"
    ],
    "invalidCandidates": [
      "peer-[]:flex",
      "peer-hover/[]:flex",
      "peer-[@media_foo]:flex",
      "peer-[>img]:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "compound",
    "name": "peer-* (#1)",
    "css": "@custom-variant hocus {\n  &:hover,\n  &:focus {\n    @slot;\n  }\n}\n@tailwind utilities;",
    "candidates": [
      "peer-hover:flex",
      "peer-focus:flex",
      "peer-hocus:flex",
      "peer-hover:peer-focus:flex",
      "peer-focus:peer-hover:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "compound",
    "name": "peer-* (#2)",
    "css": "@custom-variant custom-at-rule (@media foo);\n@custom-variant nested-selectors {\n  &:hover {\n    &:focus {\n      @slot;\n    }\n  }\n}\n@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "peer-custom-at-rule:flex",
      "peer-nested-selectors:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "media-and-feature",
    "name": "ltr",
    "css": "@tailwind utilities;",
    "candidates": [
      "ltr:flex"
    ],
    "invalidCandidates": [
      "ltr/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "media-and-feature",
    "name": "rtl",
    "css": "@tailwind utilities;",
    "candidates": [
      "rtl:flex"
    ],
    "invalidCandidates": [
      "rtl/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "media-and-feature",
    "name": "motion-safe",
    "css": "@tailwind utilities;",
    "candidates": [
      "motion-safe:flex"
    ],
    "invalidCandidates": [
      "motion-safe/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "media-and-feature",
    "name": "motion-reduce",
    "css": "@tailwind utilities;",
    "candidates": [
      "motion-reduce:flex"
    ],
    "invalidCandidates": [
      "motion-reduce/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "media-and-feature",
    "name": "dark",
    "css": "@tailwind utilities;",
    "candidates": [
      "dark:flex"
    ],
    "invalidCandidates": [
      "dark/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "media-and-feature",
    "name": "starting",
    "css": "@tailwind utilities;",
    "candidates": [
      "starting:opacity-0"
    ],
    "invalidCandidates": [
      "starting/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "media-and-feature",
    "name": "print",
    "css": "@tailwind utilities;",
    "candidates": [
      "print:flex"
    ],
    "invalidCandidates": [
      "print/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "breakpoints",
    "name": "default breakpoints (#1)",
    "css": "@theme {\n  /* Breakpoints */\n  --breakpoint-sm: 640px;\n  --breakpoint-md: 768px;\n  --breakpoint-lg: 1024px;\n  --breakpoint-xl: 1280px;\n  --breakpoint-2xl: 1536px;\n}\n@tailwind utilities;",
    "candidates": [
      "sm:flex",
      "md:flex",
      "lg:flex",
      "xl:flex",
      "2xl:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "breakpoints",
    "name": "default breakpoints (#2)",
    "css": "@theme reference {\n  /* Breakpoints */\n  --breakpoint-sm: 640px;\n  --breakpoint-md: 768px;\n  --breakpoint-lg: 1024px;\n  --breakpoint-xl: 1280px;\n  --breakpoint-2xl: 1536px;\n}\n@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "sm/foo:flex",
      "md/foo:flex",
      "lg/foo:flex",
      "xl/foo:flex",
      "2xl/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "breakpoints",
    "name": "custom breakpoint",
    "css": "@theme {\n  --breakpoint-10xl: 5000px;\n}\n@tailwind utilities;",
    "candidates": [
      "10xl:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "breakpoints",
    "name": "max-* (#1)",
    "css": "@theme {\n  /* Explicitly ordered in a strange way */\n  --breakpoint-sm: 640px;\n  --breakpoint-lg: 1024px;\n  --breakpoint-md: 768px;\n}\n@tailwind utilities;",
    "candidates": [
      "max-lg:flex",
      "max-sm:flex",
      "max-md:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "breakpoints",
    "name": "max-* (#2)",
    "css": "@theme reference {\n  /* Explicitly ordered in a strange way */\n  --breakpoint-sm: 640px;\n  --breakpoint-lg: 1024px;\n  --breakpoint-md: 768px;\n}\n@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "max-lg/foo:flex",
      "max-sm/foo:flex",
      "max-md/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "breakpoints",
    "name": "min-* (#1)",
    "css": "@theme {\n  /* Explicitly ordered in a strange way */\n  --breakpoint-sm: 640px;\n  --breakpoint-lg: 1024px;\n  --breakpoint-md: 768px;\n}\n@tailwind utilities;",
    "candidates": [
      "min-lg:flex",
      "min-sm:flex",
      "min-md:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "breakpoints",
    "name": "min-* (#2)",
    "css": "@theme reference {\n  /* Explicitly ordered in a strange way */\n  --breakpoint-sm: 640px;\n  --breakpoint-lg: 1024px;\n  --breakpoint-md: 768px;\n}\n@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "min-lg/foo:flex",
      "min-sm/foo:flex",
      "min-md/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "breakpoints",
    "name": "sorting stacked min-* and max-* variants",
    "css": "@theme {\n  /* Explicitly ordered in a strange way */\n  --breakpoint-sm: 640px;\n  --breakpoint-lg: 1024px;\n  --breakpoint-md: 768px;\n  --breakpoint-xl: 1280px;\n  --breakpoint-xs: 280px;\n}\n@tailwind utilities;",
    "candidates": [
      "min-sm:max-lg:flex",
      "min-sm:max-xl:flex",
      "min-md:max-lg:flex",
      "min-xs:max-sm:flex"
    ],
    "batchable": false
  },
  {
    "kind": "utility-batch",
    "group": "breakpoints",
    "name": "stacked min-* and max-* variants should come after unprefixed variants",
    "css": "@theme {\n  /* Explicitly ordered in a strange way */\n  --breakpoint-sm: 640px;\n  --breakpoint-lg: 1024px;\n  --breakpoint-md: 768px;\n}\n@tailwind utilities;",
    "candidates": [
      "sm:flex",
      "min-sm:max-lg:flex",
      "md:flex",
      "min-md:max-lg:flex"
    ],
    "batchable": false
  },
  {
    "kind": "utility-batch",
    "group": "breakpoints",
    "name": "min, max and unprefixed breakpoints",
    "css": "@theme {\n  /* Explicitly ordered in a strange way */\n  --breakpoint-sm: 640px;\n  --breakpoint-lg: 1024px;\n  --breakpoint-md: 768px;\n}\n@tailwind utilities;",
    "candidates": [
      "max-lg-sm-potato:flex",
      "min-lg-sm-potato:flex",
      "lg-sm-potato:flex",
      "max-lg:flex",
      "max-sm:flex",
      "min-lg:flex",
      "max-[1000px]:flex",
      "md:flex",
      "min-md:flex",
      "min-[700px]:flex",
      "max-md:flex",
      "min-sm:flex",
      "sm:flex",
      "lg:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "pseudo-classes",
    "name": "sorting `min` and `max` should sort by unit, then by value, then alphabetically",
    "css": "@tailwind utilities;",
    "candidates": [
      "min-[10px]:flex",
      "min-[12px]:flex",
      "min-[10em]:flex",
      "min-[12em]:flex",
      "min-[10rem]:flex",
      "min-[12rem]:flex",
      "max-[10px]:flex",
      "max-[12px]:flex",
      "max-[10em]:flex",
      "max-[12em]:flex",
      "max-[10rem]:flex",
      "max-[12rem]:flex",
      "min-[calc(1000px+12em)]:flex",
      "max-[calc(1000px+12em)]:flex",
      "min-[calc(50vh+12em)]:flex",
      "max-[calc(50vh+12em)]:flex",
      "min-[10vh]:flex",
      "min-[12vh]:flex",
      "max-[10vh]:flex",
      "max-[12vh]:flex"
    ],
    "batchable": false
  },
  {
    "kind": "utility-batch",
    "group": "aria-data-supports-nth",
    "name": "supports",
    "css": "@tailwind utilities;",
    "candidates": [
      "supports-gap:grid",
      "supports-[display:grid]:flex",
      "supports-[selector(A_>_B)]:flex",
      "supports-[font-format(opentype)]:grid",
      "supports-[(display:grid)_and_font-format(opentype)]:grid",
      "supports-[font-tech(color-COLRv1)]:flex",
      "supports-[var(--test)]:flex",
      "supports-[--test]:flex"
    ],
    "invalidCandidates": [
      "supports-gap/foo:grid",
      "supports-[display:grid]/foo:flex",
      "supports-[selector(A_>_B)]/foo:flex",
      "supports-[font-format(opentype)]/foo:grid",
      "supports-[(display:grid)_and_font-format(opentype)]/foo:grid",
      "supports-[font-tech(color-COLRv1)]/foo:flex",
      "supports-[var(--test)]/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "compound",
    "name": "not (#1)",
    "css": "@custom-variant hocus {\n  &:hover,\n  &:focus {\n    @slot;\n  }\n}\n\n@custom-variant device-hocus {\n  @media (hover: hover) {\n    &:hover,\n    &:focus {\n      @slot;\n    }\n  }\n}\n\n@theme {\n  --breakpoint-sm: 640px;\n}\n\n@tailwind utilities;",
    "candidates": [
      "not-[:checked]:flex",
      "not-[@media_print]:flex",
      "not-[@media(orientation:portrait)]:flex",
      "not-[@media_(orientation:landscape)]:flex",
      "not-[@media_not_(orientation:portrait)]:flex",
      "not-hocus:flex",
      "not-device-hocus:flex",
      "group-not-[:checked]:flex",
      "group-not-[:checked]/parent-name:flex",
      "group-not-checked:flex",
      "group-not-hocus:flex",
      "group-not-hocus/parent-name:flex",
      "peer-not-[:checked]:flex",
      "peer-not-[:checked]/sibling-name:flex",
      "peer-not-checked:flex",
      "peer-not-hocus:flex",
      "peer-not-hocus/sibling-name:flex",
      "not-first:flex",
      "not-last:flex",
      "not-only:flex",
      "not-odd:flex",
      "not-even:flex",
      "not-first-of-type:flex",
      "not-last-of-type:flex",
      "not-only-of-type:flex",
      "not-visited:flex",
      "not-target:flex",
      "not-open:flex",
      "not-default:flex",
      "not-checked:flex",
      "not-indeterminate:flex",
      "not-placeholder-shown:flex",
      "not-autofill:flex",
      "not-optional:flex",
      "not-required:flex",
      "not-valid:flex",
      "not-invalid:flex",
      "not-in-range:flex",
      "not-out-of-range:flex",
      "not-read-only:flex",
      "not-empty:flex",
      "not-focus-within:flex",
      "not-hover:flex",
      "not-focus:flex",
      "not-focus-visible:flex",
      "not-active:flex",
      "not-enabled:flex",
      "not-disabled:flex",
      "not-inert:flex",
      "not-ltr:flex",
      "not-rtl:flex",
      "not-motion-safe:flex",
      "not-motion-reduce:flex",
      "not-dark:flex",
      "not-print:flex",
      "not-supports-grid:flex",
      "not-has-checked:flex",
      "not-aria-selected:flex",
      "not-data-foo:flex",
      "not-portrait:flex",
      "not-landscape:flex",
      "not-contrast-more:flex",
      "not-contrast-less:flex",
      "not-forced-colors:flex",
      "not-nth-2:flex",
      "not-noscript:flex",
      "not-sm:flex",
      "not-min-sm:flex",
      "not-min-[130px]:flex",
      "not-max-sm:flex",
      "not-max-[130px]:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "compound",
    "name": "not (#2)",
    "css": "@custom-variant nested-at-rules {\n  @media foo {\n    @media bar {\n      @slot;\n    }\n  }\n}\n@custom-variant multiple-media-conditions {\n  @media foo, bar {\n    @slot;\n  }\n}\n@custom-variant nested-style-rules {\n  &:hover {\n    &:focus {\n      @slot;\n    }\n  }\n}\n@custom-variant parallel-style-rules {\n  &:hover {\n    @slot;\n  }\n  &:focus {\n    @slot;\n  }\n}\n@custom-variant parallel-at-rules {\n  @media foo {\n    @slot;\n  }\n  @media bar {\n    @slot;\n  }\n}\n@custom-variant parallel-mixed-rules {\n  &:hover {\n    @slot;\n  }\n  @media bar {\n    @slot;\n  }\n}\n@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "not-[>img]:flex",
      "not-[+img]:flex",
      "not-[~img]:flex",
      "not-[:checked]/foo:flex",
      "not-[@media_screen,print]:flex",
      "not-[@media_not_screen,print]:flex",
      "not-[@media_not_screen,not_print]:flex",
      "not-nested-at-rules:flex",
      "not-nested-style-rules:flex",
      "not-multiple-media-conditions:flex",
      "not-starting:flex",
      "not-parallel-style-rules:flex",
      "not-parallel-at-rules:flex",
      "not-parallel-mixed-rules:flex",
      "not-force:flex",
      "not-*:flex",
      "not-first-letter:flex",
      "not-first-line:flex",
      "not-marker:flex",
      "not-selection:flex",
      "not-file:flex",
      "not-placeholder:flex",
      "not-backdrop:flex",
      "not-before:flex",
      "not-after:flex",
      "not-starting:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "compound",
    "name": "in",
    "css": "@tailwind utilities;",
    "candidates": [
      "in-[p]:flex",
      "in-[.group]:flex",
      "not-in-[p]:flex",
      "not-in-[.group]:flex",
      "in-data-visible:flex"
    ],
    "invalidCandidates": [
      "in-p:flex",
      "in-foo-bar:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "compound",
    "name": "has (#1)",
    "css": "@custom-variant hocus {\n  &:hover,\n  &:focus {\n    @slot;\n  }\n}\n@tailwind utilities;",
    "candidates": [
      "has-checked:flex",
      "has-[:checked]:flex",
      "has-[>img]:flex",
      "has-[+img]:flex",
      "has-[~img]:flex",
      "has-[&>img]:flex",
      "has-hocus:flex",
      "group-has-[:checked]:flex",
      "group-has-[:checked]/parent-name:flex",
      "group-has-checked:flex",
      "group-has-checked/parent-name:flex",
      "group-has-[>img]:flex",
      "group-has-[>img]/parent-name:flex",
      "group-has-[+img]:flex",
      "group-has-[~img]:flex",
      "group-has-[&>img]:flex",
      "group-has-[&>img]/parent-name:flex",
      "group-has-hocus:flex",
      "group-has-hocus/parent-name:flex",
      "peer-has-[:checked]:flex",
      "peer-has-[:checked]/sibling-name:flex",
      "peer-has-checked:flex",
      "peer-has-checked/sibling-name:flex",
      "peer-has-[>img]:flex",
      "peer-has-[>img]/sibling-name:flex",
      "peer-has-[+img]:flex",
      "peer-has-[~img]:flex",
      "peer-has-[&>img]:flex",
      "peer-has-[&>img]/sibling-name:flex",
      "peer-has-hocus:flex",
      "peer-has-hocus/sibling-name:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "compound",
    "name": "has (#2)",
    "css": "@custom-variant custom-at-rule (@media foo);\n@custom-variant nested-selectors {\n  &:hover {\n    &:focus {\n      @slot;\n    }\n  }\n}\n@tailwind utilities;",
    "candidates": [],
    "invalidCandidates": [
      "has-[:checked]/foo:flex",
      "has-[@media_print]:flex",
      "has-custom-at-rule:flex",
      "has-nested-selectors:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "aria-data-supports-nth",
    "name": "aria",
    "css": "@tailwind utilities;",
    "candidates": [
      "aria-checked:flex",
      "aria-[invalid=spelling]:flex",
      "aria-[valuenow=1]:flex",
      "aria-[valuenow_=_\"1\"]:flex",
      "group-aria-[modal]:flex",
      "group-aria-checked:flex",
      "group-aria-[valuenow=1]:flex",
      "group-aria-[modal]/parent-name:flex",
      "group-aria-checked/parent-name:flex",
      "group-aria-[valuenow=1]/parent-name:flex",
      "peer-aria-[modal]:flex",
      "peer-aria-checked:flex",
      "peer-aria-[valuenow=1]:flex",
      "peer-aria-[modal]/sibling-name:flex",
      "peer-aria-checked/sibling-name:flex",
      "peer-aria-[valuenow=1]/sibling-name:flex"
    ],
    "invalidCandidates": [
      "aria-checked/foo:flex",
      "aria-[invalid=spelling]/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "aria-data-supports-nth",
    "name": "data",
    "css": "@tailwind utilities;",
    "candidates": [
      "data-disabled:flex",
      "data-[potato=salad]:flex",
      "data-[potato_=_\"salad\"]:flex",
      "data-[potato_^=_\"salad\"]:flex",
      "data-[potato=\"^_=\"]:flex",
      "data-[foo=1]:flex",
      "data-[foo=bar_baz]:flex",
      "data-[foo$='bar'_i]:flex",
      "data-[foo$=bar_baz_i]:flex",
      "group-data-[disabled]:flex",
      "group-data-[disabled]/parent-name:flex",
      "group-data-[foo=1]:flex",
      "group-data-[foo=1]/parent-name:flex",
      "group-data-[foo=bar_baz]/parent-name:flex",
      "group-data-[foo$='bar'_i]/parent-name:flex",
      "group-data-[foo$=bar_baz_i]/parent-name:flex",
      "peer-data-[disabled]:flex",
      "peer-data-[disabled]/sibling-name:flex",
      "peer-data-[foo=1]:flex",
      "peer-data-[foo=1]/sibling-name:flex",
      "peer-data-[foo=bar_baz]/sibling-name:flex",
      "peer-data-[foo$='bar'_i]/sibling-name:flex",
      "peer-data-[foo$=bar_baz_i]/sibling-name:flex",
      "data-[foo_^_=_\"bar\"]:flex"
    ],
    "invalidCandidates": [
      "data-[]:flex",
      "data-disabled/foo:flex",
      "data-[potato=salad]/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "media-and-feature",
    "name": "portrait",
    "css": "@tailwind utilities;",
    "candidates": [
      "portrait:flex"
    ],
    "invalidCandidates": [
      "portrait/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "media-and-feature",
    "name": "landscape",
    "css": "@tailwind utilities;",
    "candidates": [
      "landscape:flex"
    ],
    "invalidCandidates": [
      "landscape/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "media-and-feature",
    "name": "contrast-more",
    "css": "@tailwind utilities;",
    "candidates": [
      "contrast-more:flex"
    ],
    "invalidCandidates": [
      "contrast-more/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "media-and-feature",
    "name": "contrast-less",
    "css": "@tailwind utilities;",
    "candidates": [
      "contrast-less:flex"
    ],
    "invalidCandidates": [
      "contrast-less/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "media-and-feature",
    "name": "forced-colors",
    "css": "@tailwind utilities;",
    "candidates": [
      "forced-colors:flex"
    ],
    "invalidCandidates": [
      "forced-colors/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "media-and-feature",
    "name": "inverted-colors",
    "css": "@tailwind utilities;",
    "candidates": [
      "inverted-colors:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "media-and-feature",
    "name": "pointer-none",
    "css": "@tailwind utilities;",
    "candidates": [
      "pointer-none:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "media-and-feature",
    "name": "pointer-coarse",
    "css": "@tailwind utilities;",
    "candidates": [
      "pointer-coarse:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "media-and-feature",
    "name": "pointer-fine",
    "css": "@tailwind utilities;",
    "candidates": [
      "pointer-fine:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "media-and-feature",
    "name": "any-pointer-none",
    "css": "@tailwind utilities;",
    "candidates": [
      "any-pointer-none:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "media-and-feature",
    "name": "any-pointer-coarse",
    "css": "@tailwind utilities;",
    "candidates": [
      "any-pointer-coarse:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "media-and-feature",
    "name": "any-pointer-fine",
    "css": "@tailwind utilities;",
    "candidates": [
      "any-pointer-fine:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "media-and-feature",
    "name": "scripting-none",
    "css": "@tailwind utilities;",
    "candidates": [
      "noscript:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "aria-data-supports-nth",
    "name": "nth",
    "css": "@tailwind utilities;",
    "candidates": [
      "nth-3:flex",
      "nth-[2n+1]:flex",
      "nth-[2n+1_of_.foo]:flex",
      "nth-last-3:flex",
      "nth-last-[2n+1]:flex",
      "nth-last-[2n+1_of_.foo]:flex",
      "nth-of-type-3:flex",
      "nth-of-type-[2n+1]:flex",
      "nth-last-of-type-3:flex",
      "nth-last-of-type-[2n+1]:flex"
    ],
    "invalidCandidates": [
      "nth-foo:flex",
      "nth-of-type-foo:flex",
      "nth-last-foo:flex",
      "nth-last-of-type-foo:flex",
      "nth--3:flex",
      "nth-3/foo:flex",
      "nth-[2n+1]/foo:flex",
      "nth-[2n+1_of_.foo]/foo:flex",
      "nth-last--3:flex",
      "nth-last-3/foo:flex",
      "nth-last-[2n+1]/foo:flex",
      "nth-last-[2n+1_of_.foo]/foo:flex",
      "nth-of-type--3:flex",
      "nth-of-type-3/foo:flex",
      "nth-of-type-[2n+1]/foo:flex",
      "nth-last-of-type--3:flex",
      "nth-last-of-type-3/foo:flex",
      "nth-last-of-type-[2n+1]/foo:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "container-queries",
    "name": "container queries",
    "css": "@theme {\n  --container-lg: 1024px;\n  --container-foo-bar: 1440px;\n}\n@tailwind utilities;",
    "candidates": [
      "@lg:flex",
      "@lg/name:flex",
      "@[123px]:flex",
      "@[456px]/name:flex",
      "@foo-bar:flex",
      "@foo-bar/name:flex",
      "@min-lg:flex",
      "@min-lg/name:flex",
      "@min-[123px]:flex",
      "@min-[456px]/name:flex",
      "@min-foo-bar:flex",
      "@min-foo-bar/name:flex",
      "@max-lg:flex",
      "@max-lg/name:flex",
      "@max-[123px]:flex",
      "@max-[456px]/name:flex",
      "@max-foo-bar:flex",
      "@max-foo-bar/name:flex"
    ],
    "invalidCandidates": [
      "@-lg:flex",
      "@-lg/name:flex",
      "@-[123px]:flex",
      "@-[456px]/name:flex",
      "@-foo-bar:flex",
      "@-foo-bar/name:flex",
      "@-min-lg:flex",
      "@-min-lg/name:flex",
      "@-min-[123px]:flex",
      "@-min-[456px]/name:flex",
      "@-min-foo-bar:flex",
      "@-min-foo-bar/name:flex",
      "@-max-lg:flex",
      "@-max-lg/name:flex",
      "@-max-[123px]:flex",
      "@-max-[456px]/name:flex",
      "@-max-foo-bar:flex",
      "@-max-foo-bar/name:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "sorting",
    "name": "variant order",
    "css": "@theme {\n  --breakpoint-sm: 640px;\n  --breakpoint-md: 768px;\n  --breakpoint-lg: 1024px;\n  --breakpoint-xl: 1280px;\n  --breakpoint-2xl: 1536px;\n}\n@tailwind utilities;",
    "candidates": [
      "[&_p]:flex",
      "2xl:flex",
      "active:flex",
      "after:flex",
      "aria-[custom=true]:flex",
      "aria-busy:flex",
      "aria-checked:flex",
      "aria-disabled:flex",
      "aria-expanded:flex",
      "aria-hidden:flex",
      "aria-pressed:flex",
      "aria-readonly:flex",
      "aria-required:flex",
      "aria-selected:flex",
      "autofill:flex",
      "backdrop:flex",
      "before:flex",
      "checked:flex",
      "contrast-less:flex",
      "contrast-more:flex",
      "dark:flex",
      "data-custom:flex",
      "data-[custom=true]:flex",
      "default:flex",
      "details-content:flex",
      "disabled:flex",
      "empty:flex",
      "enabled:flex",
      "even:flex",
      "file:flex",
      "first-letter:flex",
      "first-line:flex",
      "first-of-type:flex",
      "first:flex",
      "focus-visible:flex",
      "focus-within:flex",
      "focus:flex",
      "forced-colors:flex",
      "group-hover:flex",
      "has-[:hover]:flex",
      "hover:flex",
      "in-range:flex",
      "indeterminate:flex",
      "invalid:flex",
      "landscape:flex",
      "last-of-type:flex",
      "last:flex",
      "lg:flex",
      "ltr:flex",
      "marker:flex",
      "md:flex",
      "motion-reduce:flex",
      "motion-safe:flex",
      "odd:flex",
      "only-of-type:flex",
      "only:flex",
      "open:flex",
      "optional:flex",
      "out-of-range:flex",
      "peer-hover:flex",
      "placeholder-shown:flex",
      "placeholder:flex",
      "portrait:flex",
      "print:flex",
      "read-only:flex",
      "required:flex",
      "rtl:flex",
      "selection:flex",
      "sm:flex",
      "supports-[display:flex]:flex",
      "target:flex",
      "valid:flex",
      "visited:flex",
      "xl:flex"
    ],
    "batchable": false
  },
  {
    "kind": "sort-order",
    "group": "sorting",
    "name": "variants with same root sorted deterministically (perm 1)",
    "css": "@tailwind utilities;",
    "candidates": [
      "data-hover:flex",
      "data-focus:flex",
      "data-active:flex",
      "data-[foo]:flex",
      "data-[bar]:flex",
      "data-[baz]:flex"
    ]
  },
  {
    "kind": "sort-order",
    "group": "sorting",
    "name": "variants with same root sorted deterministically (perm 2)",
    "css": "@tailwind utilities;",
    "candidates": [
      "data-[baz]:flex",
      "data-[bar]:flex",
      "data-[foo]:flex",
      "data-active:flex",
      "data-focus:flex",
      "data-hover:flex"
    ]
  },
  {
    "kind": "sort-order",
    "group": "sorting",
    "name": "variants with same root sorted deterministically (perm 3)",
    "css": "@tailwind utilities;",
    "candidates": [
      "data-[foo]:flex",
      "data-active:flex",
      "data-[baz]:flex",
      "data-hover:flex",
      "data-[bar]:flex",
      "data-focus:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "compound",
    "name": "move modifier of compound variant to sub-variant if its also a compound variant",
    "css": "@tailwind utilities;",
    "candidates": [
      "not-group-focus/name:flex",
      "has-group-focus/name:flex",
      "in-group-focus/name:flex",
      "group-peer-focus/name:flex"
    ]
  },
  {
    "kind": "utility-batch",
    "group": "compound",
    "name": "custom-variant compounding rules (style rules, at-rules, non-compoundable pseudo-elements & @starting-style)",
    "css": "@custom-variant cv-style (&:is(.foo));\n@custom-variant cv-media (@media (min-width: 10px));\n@custom-variant cv-pseudo (&::before);\n@custom-variant cv-starting (@starting-style);\n@tailwind utilities;",
    "candidates": [
      "cv-style:flex",
      "group-cv-style:flex",
      "not-cv-style:flex",
      "cv-media:flex",
      "not-cv-media:flex",
      "cv-pseudo:flex",
      "cv-starting:flex"
    ],
    "invalidCandidates": [
      "group-cv-media:flex",
      "group-cv-pseudo:flex",
      "not-cv-pseudo:flex",
      "group-cv-starting:flex",
      "not-cv-starting:flex"
    ],
    "batchable": false
  }
],
};

export default suite;
