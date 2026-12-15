// Differential parity harness: compares tailwindcss-clever.exe against official tailwindcss@4.1.18
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, unlinkSync, mkdtempSync, rmdirSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { pathToFileURL } from "node:url";

const twPath = "F:\\Dev\\bnjcodex\\node_modules\\tailwindcss\\dist\\lib.mjs";
const twDir = "F:\\Dev\\bnjcodex\\node_modules\\tailwindcss";
const cleverExe = "F:\\Dev\\tailwindcss-clever\\build\\tailwindcss-clever.exe";

const tw = await import(pathToFileURL(twPath).href);

async function compileOfficial(css, candidates) {
  const compiler = await tw.compile(css, {
    loadStylesheet: async (id) => {
      if (id === "tailwindcss") return { path: join(twDir, "index.css"), base: twDir, content: readFileSync(join(twDir, "index.css"), "utf8") };
      if (id === "tailwindcss/theme" || id === "tailwindcss/theme.css") return { path: join(twDir, "theme.css"), base: twDir, content: readFileSync(join(twDir, "theme.css"), "utf8") };
      if (id === "tailwindcss/preflight" || id === "tailwindcss/preflight.css") return { path: join(twDir, "preflight.css"), base: twDir, content: readFileSync(join(twDir, "preflight.css"), "utf8") };
      if (id === "tailwindcss/utilities" || id === "tailwindcss/utilities.css") return { path: join(twDir, "utilities.css"), base: twDir, content: readFileSync(join(twDir, "utilities.css"), "utf8") };
      throw new Error(`Unknown stylesheet: ${id}`);
    },
  });
  return compiler.build(candidates);
}

function compileClever(css, candidates) {
  const dir = mkdtempSync(join(tmpdir(), "tw-clvr-"));
  const cssFile = join(dir, "in.css");
  const htmlFile = join(dir, "in.html");
  writeFileSync(cssFile, css, "utf8");
  writeFileSync(htmlFile, candidates.join(" "), "utf8");
  try {
    return execFileSync(cleverExe, ["-i", cssFile, "-c", htmlFile, "--no-license"], { encoding: "utf8" });
  } finally {
    unlinkSync(cssFile);
    unlinkSync(htmlFile);
    rmdirSync(dir);
  }
}

function stripBanner(s) {
  return s.replace(/^\/\*![\s\S]*?\*\/\s*/m, "").replace(/\r\n/g, "\n").trim();
}

// Parse top-level CSS blocks (unwrapping `@layer utilities { ... }` if present)
function parseTopBlocks(css) {
  const blocks = [];
  let i = 0;
  while (i < css.length) {
    while (i < css.length && /\s/.test(css[i])) i++;
    if (i >= css.length) break;
    // Scan until `{` or `;`
    let j = i;
    while (j < css.length && css[j] !== "{" && css[j] !== ";") j++;
    if (j >= css.length) break;
    if (css[j] === ";") {
      blocks.push({ kind: "stmt", head: css.slice(i, j).trim(), body: "" });
      i = j + 1;
      continue;
    }
    const head = css.slice(i, j).trim();
    let depth = 1, k = j + 1;
    while (k < css.length && depth > 0) {
      if (css[k] === "{") depth++;
      else if (css[k] === "}") depth--;
      k++;
    }
    const body = css.slice(j + 1, k - 1).trim();
    blocks.push({ kind: "block", head, body });
    i = k;
  }
  return blocks;
}

function extractClassRules(css) {
  const map = new Map();
  const order = [];
  const top = parseTopBlocks(css);
  const scan = (blocks) => {
    for (const b of blocks) {
      if (b.kind === "block" && b.head === "@layer utilities") {
        scan(parseTopBlocks(b.body));
      } else if (b.kind === "block" && b.head.startsWith(".")) {
        const normBody = b.body.replace(/\s+/g, " ").trim();
        map.set(b.head, normBody);
        order.push(b.head);
      }
    }
  };
  scan(top);
  return { map, order };
}

const cases = [
  {
    name: "Core layout, spacing, sizing, colors & typography",
    css: '@import "tailwindcss/theme.css";\n@import "tailwindcss/utilities.css";',
    candidates: [
      "flex", "inline-flex", "grid", "grid-cols-3", "items-center", "justify-between", "gap-4",
      "p-4", "px-2", "pt-1", "m-auto", "-mt-2", "w-1/2", "h-screen", "max-w-md", "size-8",
      "bg-blue-500", "text-white", "text-lg/7", "font-semibold", "tracking-tight", "leading-relaxed",
      "rounded-xl", "border", "border-slate-200", "opacity-75", "z-50", "relative", "inset-0",
      "overflow-hidden", "cursor-pointer", "select-none", "sr-only",
    ],
  },
  {
    name: "Arbitrary values, opacity modifiers, important & custom properties",
    css: '@import "tailwindcss/theme.css";\n@import "tailwindcss/utilities.css";',
    candidates: [
      "bg-[#1da1f2]", "w-[calc(100%-2rem)]", "grid-cols-[1fr_minmax(100px,1fr)]",
      "bg-blue-500/50", "text-red-600/80", "[mask-type:luminance]", "p-8!",
      "text-(--my-color)", "bg-[var(--card-bg)]",
    ],
  },
  {
    name: "Variants: pseudo, responsive, dark, compound (group/peer/not/has/in), container, aria/data/nth",
    css: '@import "tailwindcss/theme.css";\n@import "tailwindcss/utilities.css";',
    candidates: [
      "hover:bg-blue-600", "focus:outline-none", "active:scale-95", "disabled:opacity-50",
      "first:mt-0", "last:mb-0", "odd:bg-gray-50", "before:content-['*']", "*:px-2",
      "sm:p-2", "md:grid", "lg:p-8", "max-lg:hidden", "dark:bg-zinc-900",
      "group-hover:text-red-500", "group-hover/card:opacity-50", "peer-checked:block",
      "not-first:mt-4", "has-[>img]:p-0", "in-[.open]:flex",
      "@container/card", "@md/card:flex-row",
      "aria-expanded:rotate-180", "data-[state=open]:visible", "nth-2:bg-amber-200",
      "supports-[display:grid]:grid",
    ],
  },
  {
    name: "Gradients, transforms, filters, shadows, rings, transitions & animations",
    css: '@import "tailwindcss/theme.css";\n@import "tailwindcss/utilities.css";',
    candidates: [
      "bg-linear-to-r/oklch", "from-indigo-500", "via-purple-500", "to-pink-500",
      "translate-x-4", "-rotate-45", "scale-105", "skew-x-6",
      "shadow-lg", "ring-2", "ring-blue-400",
      "blur-md", "backdrop-blur-sm", "drop-shadow-md",
      "animate-spin", "transition-colors", "duration-300", "ease-in-out",
      "divide-y", "divide-gray-200", "space-x-4", "mask-b-from-50%",
    ],
  },
  {
    name: "Directives: @theme, @utility, @custom-variant, @variant, @apply, @source inline, functions",
    css: [
      '@import "tailwindcss/theme.css";',
      '@import "tailwindcss/utilities.css";',
      '@theme {',
      '  --color-brand: oklch(65% 0.22 260);',
      '  --spacing-18: 4.5rem;',
      '}',
      '@custom-variant dark (&:where(.dark, .dark *));',
      '@utility btn-reset {',
      '  appearance: none;',
      '  cursor: pointer;',
      '}',
      '@utility tab-* {',
      '  tab-size: --value(integer, [integer]);',
      '}',
      '@source inline("bg-brand p-18 tab-{2,4} btn-reset");',
      '.card {',
      '  @apply flex flex-col gap-4 rounded-lg bg-brand;',
      '  padding: --spacing(6);',
      '  border-color: --alpha(var(--color-brand) / 25%);',
      '  @variant dark {',
      '    background-color: --theme(--color-zinc-900);',
      '  }',
      '}',
    ].join("\n"),
    candidates: ["dark:bg-brand"],
  },
];

let totalChecked = 0;
let exactMatches = 0;
const diffs = [];

for (const tc of cases) {
  const t0 = performance.now();
  const official = stripBanner(await compileOfficial(tc.css, tc.candidates));
  const tOfficial = performance.now() - t0;

  const t1 = performance.now();
  const clever = stripBanner(compileClever(tc.css, tc.candidates));
  const tClever = performance.now() - t1;

  const offU = extractClassRules(official);
  const clvU = extractClassRules(clever);

  const allSels = new Set([...offU.order, ...clvU.order]);
  let caseExact = 0;
  for (const sel of allSels) {
    totalChecked++;
    const ob = offU.map.get(sel);
    const cb = clvU.map.get(sel);
    if (ob === cb) {
      exactMatches++;
      caseExact++;
    } else {
      diffs.push({ case: tc.name, sel, official: ob, clever: cb });
    }
  }
  const orderSame = JSON.stringify(offU.order) === JSON.stringify(clvU.order);
  console.log(`\n=== ${tc.name} ===`);
  console.log(`Official: ${official.length}B (${tOfficial.toFixed(1)}ms) | Clever: ${clever.length}B (${tClever.toFixed(1)}ms)`);
  console.log(`Class rules matched: ${caseExact}/${allSels.size} exact | Sort order identical: ${orderSame}`);
  if (!orderSame) {
    console.log("  Official order:", offU.order.join(", "));
    console.log("  Clever   order:", clvU.order.join(", "));
  }
}

console.log(`\n========================================`);
console.log(`TOTAL CLASS RULE PARITY: ${exactMatches}/${totalChecked} exact`);
if (diffs.length > 0) {
  console.log(`\nReal differences (${diffs.length}):`);
  for (const d of diffs) {
    console.log(`  [${d.case}] ${d.sel}`);
    console.log(`    official: ${d.official}`);
    console.log(`    clever:   ${d.clever}`);
  }
}
