#!/usr/bin/env node
// Comprehensive verification suite for LightningCSS-style `--optimize` and `--minify`
// browser-lowering passes in `build/tailwindcss-clever.exe`, including differential
// checks against official `tailwindcss.exe --optimize` and full multi-file project
// validation.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const CLEVER_EXE = process.env.TW_CLEVER_EXE || join(__dirname, "..", "build", "tailwindcss-clever.exe");
const OFFICIAL_EXE = process.env.TW_OFFICIAL_EXE || "C:\\Users\\benji\\scoop\\shims\\tailwindcss.exe";

const BASE_CSS = '@import "tailwindcss/theme.css";\n@import "tailwindcss/utilities.css";\n';

// ---- CLI runners ----

function runClever(css, candidates = [], extraArgs = []) {
  const dir = mkdtempSync(join(tmpdir(), "tw-opt-clvr-"));
  try {
    const cssFile = join(dir, "in.css");
    const htmlFile = join(dir, "in.html");
    writeFileSync(cssFile, css, "utf8");
    writeFileSync(htmlFile, Array.isArray(candidates) ? candidates.join("\n") : candidates, "utf8");
    const args = ["-i", cssFile, "-c", htmlFile, "--no-license", ...extraArgs];
    return execFileSync(CLEVER_EXE, args, {
      encoding: "utf8",
      stdio: ["pipe", "pipe", "pipe"],
      maxBuffer: 32 * 1024 * 1024,
    }).replace(/\r\n/g, "\n");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function runOfficial(css, candidates = [], extraArgs = ["--optimize"]) {
  const dir = mkdtempSync(join(tmpdir(), "tw-opt-off-"));
  try {
    const cssFile = join(dir, "in.css");
    const htmlFile = join(dir, "in.html");
    writeFileSync(cssFile, css, "utf8");
    writeFileSync(htmlFile, Array.isArray(candidates) ? candidates.join(" ") : candidates, "utf8");
    const out = execFileSync(
      OFFICIAL_EXE,
      ["-i", cssFile, "--cwd", dir, ...extraArgs],
      {
        encoding: "utf8",
        stdio: ["pipe", "pipe", "pipe"],
        maxBuffer: 32 * 1024 * 1024,
      },
    );
    return out.replace(/^\/\*![\s\S]*?\*\/\s*/m, "").replace(/\r\n/g, "\n");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

// ---- Escape- and string-aware CSS syntax & AST helpers ----

/**
 * Verify balanced `{}` braces, `()` parens, `[]` brackets, strings, and comments
 * across the entire CSS string, properly respecting CSS `\` escapes.
 */
function assertCssSyntaxBalanced(css, label = "CSS") {
  const stack = [];
  let i = 0;
  const n = css.length;
  let inString = null;
  while (i < n) {
    const ch = css[i];
    if (inString) {
      if (ch === "\\") {
        i += 2;
        continue;
      }
      if (ch === inString) {
        inString = null;
      }
      i++;
      continue;
    }
    if (ch === "/" && i + 1 < n && css[i + 1] === "*") {
      const end = css.indexOf("*/", i + 2);
      if (end === -1) {
        throw new Error(`[${label}] Unclosed block comment starting at offset ${i}`);
      }
      i = end + 2;
      continue;
    }
    if (ch === "\\") {
      i += 2;
      continue;
    }
    if (ch === '"' || ch === "'") {
      inString = ch;
      i++;
      continue;
    }
    if (ch === "{" || ch === "(" || ch === "[") {
      stack.push({ ch, pos: i });
    } else if (ch === "}" || ch === ")" || ch === "]") {
      const expected = ch === "}" ? "{" : ch === ")" ? "(" : "[";
      if (stack.length === 0 || stack[stack.length - 1].ch !== expected) {
        const ctx = css.slice(Math.max(0, i - 40), Math.min(n, i + 40));
        throw new Error(`[${label}] Unmatched '${ch}' at offset ${i} near: ${JSON.stringify(ctx)}`);
      }
      stack.pop();
    }
    i++;
  }
  if (inString) {
    throw new Error(`[${label}] Unterminated ${inString} string`);
  }
  if (stack.length > 0) {
    const top = stack[stack.length - 1];
    const ctx = css.slice(Math.max(0, top.pos - 30), Math.min(n, top.pos + 50));
    throw new Error(
      `[${label}] Unclosed '${top.ch}' at offset ${top.pos} (${stack.length} unclosed) near: ${JSON.stringify(ctx)}`,
    );
  }
}

/**
 * Lightweight escape/string-aware recursive CSS AST parser for structural assertions.
 * Returns array of nodes:
 *   { kind: "atrule", name, params, header, children }  (block at-rule)
 *   { kind: "atstmt", header }                          (statement at-rule ending in `;`)
 *   { kind: "rule", selector, children }                (style rule)
 *   { kind: "decl", prop, value, important, raw }       (declaration inside a rule)
 */
function parseCssNodes(css, insideRule = false) {
  const nodes = [];
  let i = 0;
  const n = css.length;

  function skipWsAndComments() {
    while (i < n) {
      if (/\s/.test(css[i])) {
        i++;
      } else if (css[i] === "/" && i + 1 < n && css[i + 1] === "*") {
        const end = css.indexOf("*/", i + 2);
        i = end === -1 ? n : end + 2;
      } else {
        break;
      }
    }
  }

  function scanUntil(stopChars) {
    const start = i;
    let paren = 0;
    let bracket = 0;
    let inStr = null;
    while (i < n) {
      const ch = css[i];
      if (inStr) {
        if (ch === "\\") {
          i += 2;
          continue;
        }
        if (ch === inStr) inStr = null;
        i++;
        continue;
      }
      if (ch === "/" && i + 1 < n && css[i + 1] === "*") {
        const end = css.indexOf("*/", i + 2);
        i = end === -1 ? n : end + 2;
        continue;
      }
      if (ch === "\\") {
        i += 2;
        continue;
      }
      if (ch === '"' || ch === "'") {
        inStr = ch;
        i++;
        continue;
      }
      if (ch === "(") paren++;
      else if (ch === ")" && paren > 0) paren--;
      else if (ch === "[") bracket++;
      else if (ch === "]" && bracket > 0) bracket--;
      else if (paren === 0 && bracket === 0 && stopChars.includes(ch)) {
        return { text: css.slice(start, i), stop: ch };
      }
      i++;
    }
    return { text: css.slice(start, i), stop: "" };
  }

  function extractBlockBody() {
    // Assumes css[i] === '{'
    i++;
    const start = i;
    let depth = 1;
    let inStr = null;
    while (i < n && depth > 0) {
      const ch = css[i];
      if (inStr) {
        if (ch === "\\") {
          i += 2;
          continue;
        }
        if (ch === inStr) inStr = null;
        i++;
        continue;
      }
      if (ch === "/" && i + 1 < n && css[i + 1] === "*") {
        const end = css.indexOf("*/", i + 2);
        i = end === -1 ? n : end + 2;
        continue;
      }
      if (ch === "\\") {
        i += 2;
        continue;
      }
      if (ch === '"' || ch === "'") {
        inStr = ch;
        i++;
        continue;
      }
      if (ch === "{") depth++;
      else if (ch === "}") depth--;
      i++;
    }
    return css.slice(start, i - 1);
  }

  while (i < n) {
    skipWsAndComments();
    if (i >= n) break;
    if (css[i] === ";") {
      i++;
      continue;
    }
    const { text, stop } = scanUntil(["{", ";"]);
    const head = text.trim();
    if (stop === "{") {
      const body = extractBlockBody();
      if (head.startsWith("@")) {
        const m = head.match(/^(@[a-zA-Z0-9_-]+)\s*([\s\S]*)$/);
        const name = m ? m[1] : head;
        const params = m ? m[2].trim() : "";
        const bodyInsideRule = name === "@property";
        nodes.push({
          kind: "atrule",
          name,
          params,
          header: head,
          children: parseCssNodes(body, bodyInsideRule),
        });
      } else {
        nodes.push({
          kind: "rule",
          selector: head,
          children: parseCssNodes(body, true),
        });
      }
    } else {
      if (stop === ";") i++;
      if (!head) continue;
      if (head.startsWith("@")) {
        nodes.push({ kind: "atstmt", header: head });
      } else if (insideRule) {
        const colon = head.indexOf(":");
        if (colon !== -1) {
          const prop = head.slice(0, colon).trim();
          let value = head.slice(colon + 1).trim();
          let important = false;
          if (/\s*!important$/i.test(value)) {
            important = true;
            value = value.replace(/\s*!important$/i, "").trim();
          }
          nodes.push({ kind: "decl", prop, value, important, raw: head });
        }
      }
    }
  }
  return nodes;
}

function walkNodes(nodes, fn, ancestors = []) {
  for (const node of nodes) {
    fn(node, ancestors);
    if (node.children) {
      walkNodes(node.children, fn, [...ancestors, node]);
    }
  }
}

function findRules(nodes, pred) {
  const out = [];
  walkNodes(nodes, (node, ancestors) => {
    if (node.kind === "rule" && pred(node, ancestors)) {
      out.push({ node, ancestors });
    }
  });
  return out;
}

function findAtRules(nodes, name, paramsPred = null) {
  const out = [];
  walkNodes(nodes, (node, ancestors) => {
    if (node.kind === "atrule" && node.name === name) {
      if (!paramsPred || paramsPred(node.params, node, ancestors)) {
        out.push({ node, ancestors });
      }
    }
  });
  return out;
}

function getDecls(ruleNode) {
  return ruleNode.children.filter((c) => c.kind === "decl");
}

function normWs(s) {
  return s.replace(/\s+/g, " ").trim();
}

function hasUnquotedAmpersand(selector) {
  let inStr = null;
  for (let i = 0; i < selector.length; i++) {
    const ch = selector[i];
    if (inStr) {
      if (ch === "\\") {
        i++;
        continue;
      }
      if (ch === inStr) inStr = null;
      continue;
    }
    if (ch === "\\") {
      i++;
      continue;
    }
    if (ch === '"' || ch === "'") {
      inStr = ch;
      continue;
    }
    if (ch === "&") return true;
  }
  return false;
}

function assertNoNestedRulesOrAmpersands(nodes, label) {
  const conditionalAtRules = new Set(["@media", "@supports", "@container", "@starting-style"]);
  walkNodes(nodes, (node, ancestors) => {
    if (ancestors.some((a) => a.kind === "atrule" && a.name === "@keyframes")) return;
    if (node.kind === "atrule" && conditionalAtRules.has(node.name)) {
      const parentRule = ancestors.find((a) => a.kind === "rule");
      if (parentRule) {
        throw new Error(
          `[${label}] Unbubbled nested ${node.header} inside rule ${JSON.stringify(parentRule.selector)}`,
        );
      }
      return;
    }
    if (node.kind !== "rule") return;
    if (hasUnquotedAmpersand(node.selector)) {
      throw new Error(`[${label}] Leftover '&' in selector: ${JSON.stringify(node.selector)}`);
    }
    const parentRule = ancestors.find((a) => a.kind === "rule");
    if (parentRule) {
      throw new Error(
        `[${label}] Unflattened nested rule ${JSON.stringify(node.selector)} inside ${JSON.stringify(parentRule.selector)}`,
      );
    }
  });
}

function assertNoMediaRangeSyntax(nodes, label) {
  walkNodes(nodes, (node) => {
    if (node.kind === "atrule" && node.name === "@media") {
      if (/\(\s*(?:width|height)\s*(?:<=|>=|<|>)/.test(node.params)) {
        throw new Error(`[${label}] Unlowered media query range syntax in: @media ${node.params}`);
      }
    }
  });
}

function assertPrefixedBefore(ruleNode, prefixedProp, unprefixedProp, opts = {}) {
  const decls = getDecls(ruleNode);
  const preIndices = [];
  const stdIndices = [];
  decls.forEach((d, idx) => {
    if (d.prop === prefixedProp) preIndices.push(idx);
    if (d.prop === unprefixedProp) stdIndices.push(idx);
  });
  if (preIndices.length !== 1) {
    throw new Error(
      `Expected exactly 1 '${prefixedProp}' in ${ruleNode.selector}, found ${preIndices.length}: ${JSON.stringify(decls.map((d) => d.raw))}`,
    );
  }
  if (stdIndices.length !== 1) {
    throw new Error(
      `Expected exactly 1 '${unprefixedProp}' in ${ruleNode.selector}, found ${stdIndices.length}: ${JSON.stringify(decls.map((d) => d.raw))}`,
    );
  }
  if (preIndices[0] >= stdIndices[0]) {
    throw new Error(
      `Expected '${prefixedProp}' (idx ${preIndices[0]}) before '${unprefixedProp}' (idx ${stdIndices[0]}) in ${ruleNode.selector}`,
    );
  }
  const preDecl = decls[preIndices[0]];
  const stdDecl = decls[stdIndices[0]];
  if (opts.prefixedValue !== undefined && preDecl.value !== opts.prefixedValue) {
    throw new Error(
      `Expected '${prefixedProp}: ${opts.prefixedValue}' in ${ruleNode.selector}, got '${preDecl.value}'`,
    );
  }
  if (opts.unprefixedValue !== undefined && stdDecl.value !== opts.unprefixedValue) {
    throw new Error(
      `Expected '${unprefixedProp}: ${opts.unprefixedValue}' in ${ruleNode.selector}, got '${stdDecl.value}'`,
    );
  }
  if (opts.important !== undefined) {
    if (preDecl.important !== opts.important || stdDecl.important !== opts.important) {
      throw new Error(
        `Expected important=${opts.important} on both '${prefixedProp}' and '${unprefixedProp}' in ${ruleNode.selector}, got pre=${preDecl.important}, std=${stdDecl.important}`,
      );
    }
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

// ---- Test runner ----

let passed = 0;
let failed = 0;
const failures = [];

function test(name, fn) {
  const t0 = performance.now();
  try {
    fn();
    const dt = (performance.now() - t0).toFixed(1);
    passed++;
    console.log(`  PASS  ${name} (${dt}ms)`);
  } catch (err) {
    const dt = (performance.now() - t0).toFixed(1);
    failed++;
    failures.push({ name, err });
    console.log(`  FAIL  ${name} (${dt}ms)\n        ${err.message}`);
  }
}

// ============================================================================
// 1. CSS Nesting Flattening
// ============================================================================
console.log("\n[1] CSS Nesting Flattening");

test("pseudo-classes flatten cleanly with zero leftover &: and hover media bubbling", () => {
  const css = runClever(
    BASE_CSS,
    ["hover:bg-blue-500", "focus:outline-none", "active:scale-95", "first:mt-0", "disabled:opacity-50"],
    ["--optimize"],
  );
  assertCssSyntaxBalanced(css, "pseudo-classes");
  const ast = parseCssNodes(css);
  assertNoNestedRulesOrAmpersands(ast, "pseudo-classes");

  const hoverRules = findRules(ast, (r) => r.selector === ".hover\\:bg-blue-500:hover");
  assert(hoverRules.length === 1, `Expected 1 .hover\\:bg-blue-500:hover rule, got ${hoverRules.length}`);
  assert(
    hoverRules[0].ancestors.some((a) => a.kind === "atrule" && a.name === "@media" && normWs(a.params) === "(hover: hover)"),
    "Expected .hover\\:bg-blue-500:hover to be wrapped inside @media (hover: hover)",
  );

  assert(findRules(ast, (r) => r.selector === ".focus\\:outline-none:focus").length === 1, "Missing .focus\\:outline-none:focus");
  assert(findRules(ast, (r) => r.selector === ".active\\:scale-95:active").length === 1, "Missing .active\\:scale-95:active");
  assert(findRules(ast, (r) => r.selector === ".first\\:mt-0:first-child").length === 1, "Missing .first\\:mt-0:first-child");
  assert(findRules(ast, (r) => r.selector === ".disabled\\:opacity-50:disabled").length === 1, "Missing .disabled\\:opacity-50:disabled");
});

test("pseudo-elements flatten cleanly (before, after, placeholder, file)", () => {
  const css = runClever(
    BASE_CSS,
    ["before:content-['*']", "after:block", "placeholder:text-gray-400", "file:mr-3"],
    ["--optimize"],
  );
  assertCssSyntaxBalanced(css, "pseudo-elements");
  const ast = parseCssNodes(css);
  assertNoNestedRulesOrAmpersands(ast, "pseudo-elements");

  assert(
    findRules(ast, (r) => r.selector === ".before\\:content-\\[\\'\\*\\'\\]::before" || r.selector === ".before\\:content-\\[\\'\\*\\'\\]:before").length === 1,
    `Missing flattened before:content-['*'] rule in:\n${css}`,
  );
  assert(
    findRules(ast, (r) => r.selector === ".after\\:block::after" || r.selector === ".after\\:block:after").length === 1,
    "Missing flattened .after\\:block::after rule",
  );
  assert(
    findRules(ast, (r) => r.selector === ".placeholder\\:text-gray-400::placeholder").length === 1,
    "Missing flattened .placeholder\\:text-gray-400::placeholder rule",
  );
  assert(
    findRules(ast, (r) => r.selector === ".file\\:mr-3::file-selector-button").length === 1,
    "Missing flattened .file\\:mr-3::file-selector-button rule",
  );
});

test("child & sibling combinators flatten (space-y-4, divide-y, *:px-2)", () => {
  const css = runClever(BASE_CSS, ["space-y-4", "divide-y", "*:px-2"], ["--optimize"]);
  assertCssSyntaxBalanced(css, "combinators");
  const ast = parseCssNodes(css);
  assertNoNestedRulesOrAmpersands(ast, "combinators");

  assert(
    findRules(ast, (r) => normWs(r.selector) === ":where(.space-y-4 > :not(:last-child))").length === 1,
    `Missing :where(.space-y-4 > :not(:last-child)) in:\n${css}`,
  );
  assert(
    findRules(ast, (r) => normWs(r.selector) === ":where(.divide-y > :not(:last-child))").length === 1,
    `Missing :where(.divide-y > :not(:last-child)) in:\n${css}`,
  );
  assert(
    findRules(ast, (r) => normWs(r.selector) === ":is(.\\*\\:px-2 > *)").length === 1,
    `Missing :is(.\\*\\:px-2 > *) in:\n${css}`,
  );
});

test("compound variants flatten with no bare & (group, peer, not-first, has, in, custom dark)", () => {
  const customCss = BASE_CSS + "@custom-variant dark (&:is(.dark *));\n";
  const css = runClever(
    customCss,
    ["group-hover:opacity-50", "peer-checked:block", "not-first:mt-4", "has-[>img]:p-0", "in-[.open]:flex", "dark:bg-zinc-900"],
    ["--optimize"],
  );
  assertCssSyntaxBalanced(css, "compound-variants");
  const ast = parseCssNodes(css);
  assertNoNestedRulesOrAmpersands(ast, "compound-variants");

  assert(
    findRules(ast, (r) => {
      const s = normWs(r.selector);
      return s === ":is(:where(.group):hover .group-hover\\:opacity-50)" ||
        s === ".group-hover\\:opacity-50:is(:where(.group):hover *)";
    }).length === 1,
    `Missing flattened group-hover:opacity-50 rule in:\n${css}`,
  );
  assert(
    findRules(ast, (r) => {
      const s = normWs(r.selector);
      return s === ":is(:where(.peer):checked ~ .peer-checked\\:block)" ||
        s === ".peer-checked\\:block:is(:where(.peer):checked ~ *)";
    }).length === 1,
    `Missing flattened peer-checked:block rule in:\n${css}`,
  );
  assert(
    findRules(ast, (r) => r.selector.startsWith(".not-first\\:mt-4:not(")).length === 1,
    `Missing flattened not-first:mt-4 rule in:\n${css}`,
  );
  assert(
    findRules(ast, (r) => r.selector.startsWith(".has-\\[\\>img\\]\\:p-0:has(")).length === 1,
    `Missing flattened has-[>img]:p-0 rule in:\n${css}`,
  );
  assert(
    findRules(ast, (r) => r.selector.includes(".in-\\[\\.open\\]\\:flex") && r.selector.includes(".open")).length === 1,
    `Missing flattened in-[.open]:flex rule in:\n${css}`,
  );
  assert(
    findRules(ast, (r) => {
      const s = normWs(r.selector);
      return s === ":is(.dark .dark\\:bg-zinc-900)" || s === ".dark\\:bg-zinc-900:is(.dark *)";
    }).length === 1,
    `Missing flattened dark:bg-zinc-900 rule in:\n${css}`,
  );
});

test("nested user CSS & @apply flatten while preserving declaration cascade order", () => {
  const userCss = [
    BASE_CSS,
    "@theme { --color-muted: #f1f5f9; }",
    ".admin-nav-link { @apply hover:bg-muted/70; }",
    ".card {",
    "  padding: 1rem;",
    "  &:hover { color: red; }",
    "  .title { font-weight: 700; }",
    "  > span { display: block; }",
    "}",
    ".a, .b { &:focus { outline: none; } }",
  ].join("\n");
  const css = runClever(userCss, [], ["--optimize"]);
  assertCssSyntaxBalanced(css, "user-nested");
  const ast = parseCssNodes(css);
  assertNoNestedRulesOrAmpersands(ast, "user-nested");

  const navHover = findRules(ast, (r) => r.selector === ".admin-nav-link:hover");
  assert(navHover.length >= 1, `Missing flattened .admin-nav-link:hover in:\n${css}`);
  assert(
    navHover.every((x) => x.ancestors.some((a) => a.kind === "atrule" && a.name === "@media" && normWs(a.params) === "(hover: hover)")),
    "Expected .admin-nav-link:hover inside @media (hover: hover)",
  );

  const cardBase = findRules(ast, (r) => r.selector === ".card");
  assert(cardBase.length === 1 && getDecls(cardBase[0].node).some((d) => d.prop === "padding"), "Missing .card base declaration");

  const cardHover = findRules(ast, (r) => r.selector === ".card:hover");
  assert(cardHover.length === 1 && getDecls(cardHover[0].node).some((d) => d.prop === "color" && d.value === "red"), "Missing .card:hover");

  const cardTitle = findRules(ast, (r) => normWs(r.selector) === ".card .title");
  assert(cardTitle.length === 1 && getDecls(cardTitle[0].node).some((d) => d.prop === "font-weight" && d.value === "700"), "Missing .card .title");

  const cardSpan = findRules(ast, (r) => normWs(r.selector) === ".card > span");
  assert(cardSpan.length === 1 && getDecls(cardSpan[0].node).some((d) => d.prop === "display" && d.value === "block"), "Missing .card > span");

  const abFocus = findRules(ast, (r) => normWs(r.selector) === ".a:focus, .b:focus");
  assert(abFocus.length === 1, `Missing .a:focus, .b:focus selector list flattening in:\n${css}`);
});

test("arbitrary variants with escaped \\& ([&>svg]:size-4, [&_p]:mt-2) and interleaved cascade order", () => {
  const userCss = [
    '@import "tailwindcss";',
    ".interleaved {",
    "  color: red;",
    "  &:hover { color: green; }",
    "  color: blue;",
    "}",
  ].join("\n");
  const css = runClever(userCss, ["[&>svg]:size-4", "[&_p]:mt-2", "md:flex", "md:p-4"], ["--optimize"]);
  assertCssSyntaxBalanced(css, "escaped-amp-and-layer");
  const ast = parseCssNodes(css);
  assertNoNestedRulesOrAmpersands(ast, "escaped-amp-and-layer");
  assertNoMediaRangeSyntax(ast, "escaped-amp-and-layer");

  // Escaped \& inside class selector must remain intact while nested & is replaced
  assert(
    findRules(ast, (r) => r.selector.includes(".\\[\\&\\>svg\\]\\:size-4") && r.selector.includes("svg")).length === 1,
    `Expected flattened [&>svg]:size-4 rule in:\n${css}`,
  );
  assert(
    findRules(ast, (r) => r.selector.includes(".\\[\\&_p\\]\\:mt-2") && /\bp\b/.test(r.selector)).length === 1,
    `Expected flattened [&_p]:mt-2 rule in:\n${css}`,
  );

  // Adjacent @media merging works inside `@layer utilities`
  const utilLayer = findAtRules(ast, "@layer", (p) => p === "utilities");
  assert(utilLayer.length === 1, "Expected @layer utilities block from @import \"tailwindcss\"");
  const mdInLayer = findAtRules(utilLayer[0].node.children, "@media", (p) => normWs(p) === "(min-width: 48rem)");
  assert(mdInLayer.length === 1, `Expected 1 merged @media (min-width: 48rem) inside @layer utilities, got ${mdInLayer.length}`);

  // Interleaved declarations + nested rule preserve exact source order
  const seq = ast.filter((n) => n.kind === "rule" && (n.selector === ".interleaved" || n.selector === ".interleaved:hover"));
  assert(seq.length === 3, `Expected 3 rules preserving interleaved cascade order, got ${seq.length}`);
  assert(
    seq[0].selector === ".interleaved" &&
      seq[1].selector === ".interleaved:hover" &&
      seq[2].selector === ".interleaved",
    `Wrong interleaved cascade order: ${JSON.stringify(seq.map((s) => s.selector))}`,
  );
  assert(
    getDecls(seq[0]).some((d) => d.prop === "color" && d.value === "red") &&
      getDecls(seq[2]).some((d) => d.prop === "color" && d.value === "blue"),
    "Interleaved .interleaved declaration values were reordered",
  );
});

test("@keyframes blocks (from, 50%, to) are preserved uncorrupted", () => {
  const userCss = [
    BASE_CSS,
    "@keyframes fadeIn {",
    "  from { opacity: 0; }",
    "  50% { opacity: 0.5; }",
    "  to { opacity: 1; }",
    "}",
  ].join("\n");
  const css = runClever(userCss, ["animate-spin"], ["--optimize"]);
  assertCssSyntaxBalanced(css, "keyframes");
  const ast = parseCssNodes(css);

  const fadeIn = findAtRules(ast, "@keyframes", (p) => p === "fadeIn");
  assert(fadeIn.length === 1, "Missing @keyframes fadeIn");
  const stepSels = fadeIn[0].node.children.filter((c) => c.kind === "rule").map((r) => r.selector);
  assert(
    stepSels.includes("from") && stepSels.includes("50%") && stepSels.includes("to"),
    `Corrupted @keyframes fadeIn steps: ${JSON.stringify(stepSels)}`,
  );

  const spin = findAtRules(ast, "@keyframes", (p) => p === "spin");
  assert(spin.length === 1, "Missing @keyframes spin from animate-spin");
  const spinSteps = spin[0].node.children.filter((c) => c.kind === "rule").map((r) => r.selector);
  assert(spinSteps.includes("to"), `Corrupted @keyframes spin steps: ${JSON.stringify(spinSteps)}`);
});

test("nested @media bubbling works for md:hover:bg-blue-500, dark:hover:text-white, hover:bg-blue-500", () => {
  const customCss = BASE_CSS + "@custom-variant dark (&:is(.dark *));\n";
  const css = runClever(
    customCss,
    ["md:hover:bg-blue-500", "dark:hover:text-white", "hover:bg-blue-500"],
    ["--optimize"],
  );
  assertCssSyntaxBalanced(css, "nested-media");
  const ast = parseCssNodes(css);
  assertNoNestedRulesOrAmpersands(ast, "nested-media");
  assertNoMediaRangeSyntax(ast, "nested-media");

  const mdHover = findRules(ast, (r) => r.selector === ".md\\:hover\\:bg-blue-500:hover");
  assert(mdHover.length === 1, `Missing flattened .md\\:hover\\:bg-blue-500:hover in:\n${css}`);
  const mdHoverMedia = mdHover[0].ancestors.filter((a) => a.kind === "atrule" && a.name === "@media").map((a) => normWs(a.params)).join(" && ");
  assert(
    mdHoverMedia.includes("min-width: 48rem") && mdHoverMedia.includes("hover: hover"),
    `Expected both min-width: 48rem and hover: hover ancestors for md:hover:bg-blue-500, got: ${mdHoverMedia}`,
  );

  const darkHover = findRules(ast, (r) => {
    const s = normWs(r.selector);
    return s === ":is(.dark .dark\\:hover\\:text-white):hover" ||
      s === ".dark\\:hover\\:text-white:is(.dark *):hover";
  });
  assert(darkHover.length === 1, `Missing flattened dark:hover:text-white rule in:\n${css}`);
  assert(
    darkHover[0].ancestors.some((a) => a.kind === "atrule" && a.name === "@media" && normWs(a.params) === "(hover: hover)"),
    "Expected dark:hover:text-white inside @media (hover: hover)",
  );
});

// ============================================================================
// 2. Media Query Range Lowering
// ============================================================================
console.log("\n[2] Media Query Range Lowering");

test("responsive & arbitrary media range queries lower cleanly; @container stays intact", () => {
  const css = runClever(
    BASE_CSS,
    ["sm:p-2", "md:flex", "max-md:hidden", "min-[900px]:grid", "max-[500px]:block", "@md:flex-row"],
    ["--optimize"],
  );
  assertCssSyntaxBalanced(css, "media-ranges");
  const ast = parseCssNodes(css);
  assertNoMediaRangeSyntax(ast, "media-ranges");

  assert(findAtRules(ast, "@media", (p) => normWs(p) === "(min-width: 40rem)").length === 1, "Expected @media (min-width: 40rem) for sm:p-2");
  assert(findAtRules(ast, "@media", (p) => normWs(p) === "(min-width: 48rem)").length === 1, "Expected @media (min-width: 48rem) for md:flex");
  assert(findAtRules(ast, "@media", (p) => normWs(p) === "not all and (min-width: 48rem)").length === 1, "Expected @media not all and (min-width: 48rem) for max-md:hidden");
  assert(findAtRules(ast, "@media", (p) => normWs(p) === "(min-width: 900px)").length === 1, "Expected @media (min-width: 900px) for min-[900px]:grid");
  assert(findAtRules(ast, "@media", (p) => normWs(p) === "not all and (min-width: 500px)").length === 1, "Expected @media not all and (min-width: 500px) for max-[500px]:block");

  // Container queries MUST stay untouched
  const cqs = findAtRules(ast, "@container", (p) => normWs(p) === "(width >= 28rem)");
  assert(cqs.length === 1, `Expected @container (width >= 28rem) to remain intact, got:\n${css}`);
  assert(
    findRules(cqs[0].node.children, (r) => r.selector === ".\\@md\\:flex-row").length === 1,
    "Expected .\\@md\\:flex-row inside @container (width >= 28rem)",
  );
});

test("compound, <=, >, and height media query ranges lower accurately", () => {
  const userCss = [
    BASE_CSS,
    "@media (width <= 600px) { .a { color: red; } }",
    "@media (width > 1200px) { .b { color: blue; } }",
    "@media (height >= 500px) { .c { color: green; } }",
    "@media (height < 400px) { .d { color: yellow; } }",
    "@media screen and (width >= 48rem) { .e { display: flex; } }",
    "@media (width >= 40rem) and (width < 64rem) { .f { display: grid; } }",
    "@media (48rem <= width) { .g { display: block; } }",
    "@media (40rem <= width < 64rem) { .h { display: inline; } }",
  ].join("\n");
  const css = runClever(userCss, [], ["--optimize"]);
  assertCssSyntaxBalanced(css, "media-ranges-extra");
  const ast = parseCssNodes(css);
  assertNoMediaRangeSyntax(ast, "media-ranges-extra");

  assert(findAtRules(ast, "@media", (p) => normWs(p) === "(max-width: 600px)").length === 1, "Expected @media (max-width: 600px)");
  assert(findAtRules(ast, "@media", (p) => normWs(p) === "not all and (max-width: 1200px)").length === 1, "Expected @media not all and (max-width: 1200px)");
  assert(findAtRules(ast, "@media", (p) => normWs(p) === "(min-height: 500px)").length === 1, "Expected @media (min-height: 500px)");
  assert(findAtRules(ast, "@media", (p) => normWs(p) === "not all and (min-height: 400px)").length === 1, "Expected @media not all and (min-height: 400px)");
  assert(findAtRules(ast, "@media", (p) => normWs(p) === "screen and (min-width: 48rem)").length === 1, "Expected @media screen and (min-width: 48rem)");
  assert(
    findAtRules(ast, "@media", (p) => normWs(p).includes("(min-width: 40rem)") && normWs(p).includes("(min-width: 64rem)")).length >= 1,
    `Expected compound range lowering for (width >= 40rem) and (width < 64rem) in:\n${css}`,
  );
  assert(
    findAtRules(ast, "@media", (p) => normWs(p) === "(min-width: 48rem)").length === 1,
    "Expected reversed range (48rem <= width) to lower to @media (min-width: 48rem)",
  );
  const hRule = findRules(ast, (r) => r.selector === ".h");
  assert(
    hRule.length === 1 &&
      hRule[0].ancestors.some(
        (a) => a.kind === "atrule" && a.name === "@media" && a.params.includes("(min-width: 40rem)") && a.params.includes("(min-width: 64rem)"),
      ),
    `Expected double-bounded range (40rem <= width < 64rem) lowered for .h in:\n${css}`,
  );
});

// ============================================================================
// 3. Vendor Prefixing (Autoprefixer)
// ============================================================================
console.log("\n[3] Vendor Prefixing (Autoprefixer)");

test("utility classes get exact -webkit- prefixes before standard props without duplication", () => {
  const css = runClever(
    BASE_CSS,
    [
      "select-none",
      "backdrop-blur-sm",
      "hyphens-auto",
      "bg-clip-text",
      "box-decoration-clone",
      "mask-b-from-50%",
      "mask-add",
      "mask-subtract",
      "mask-exclude",
    ],
    ["--optimize"],
  );
  assertCssSyntaxBalanced(css, "vendor-prefixes");
  const ast = parseCssNodes(css);

  const bySel = (sel) => {
    const found = findRules(ast, (r) => r.selector === sel);
    assert(found.length === 1, `Expected 1 rule for ${sel}, got ${found.length}`);
    return found[0].node;
  };

  assertPrefixedBefore(bySel(".select-none"), "-webkit-user-select", "user-select", { prefixedValue: "none", unprefixedValue: "none" });
  assertPrefixedBefore(bySel(".backdrop-blur-sm"), "-webkit-backdrop-filter", "backdrop-filter");
  assertPrefixedBefore(bySel(".hyphens-auto"), "-webkit-hyphens", "hyphens", { prefixedValue: "auto", unprefixedValue: "auto" });
  assertPrefixedBefore(bySel(".bg-clip-text"), "-webkit-background-clip", "background-clip", { prefixedValue: "text", unprefixedValue: "text" });
  assertPrefixedBefore(bySel(".box-decoration-clone"), "-webkit-box-decoration-break", "box-decoration-break", { prefixedValue: "clone", unprefixedValue: "clone" });

  const maskB = bySel(".mask-b-from-50\\%");
  assertPrefixedBefore(maskB, "-webkit-mask-image", "mask-image");
  assertPrefixedBefore(maskB, "-webkit-mask-composite", "mask-composite", { prefixedValue: "source-in", unprefixedValue: "intersect" });

  assertPrefixedBefore(bySel(".mask-add"), "-webkit-mask-composite", "mask-composite", { prefixedValue: "source-over", unprefixedValue: "add" });
  assertPrefixedBefore(bySel(".mask-subtract"), "-webkit-mask-composite", "mask-composite", { prefixedValue: "source-out", unprefixedValue: "subtract" });
  assertPrefixedBefore(bySel(".mask-exclude"), "-webkit-mask-composite", "mask-composite", { prefixedValue: "xor", unprefixedValue: "exclude" });
});

test("user CSS prefixing, deduplication, background-clip scoping, and !important preservation", () => {
  const userCss = [
    BASE_CSS,
    ".dedup { -webkit-user-select: none; user-select: none; }",
    ".raw-prefixes { user-select: text; backdrop-filter: blur(4px); hyphens: manual; box-decoration-break: slice; clip-path: inset(0); mask-size: cover; mask-position: center; mask-repeat: no-repeat; mask-clip: border-box; mask-origin: padding-box; mask-composite: intersect, add, subtract, exclude; }",
    ".bg-border { background-clip: border-box; }",
  ].join("\n");
  const css = runClever(userCss, ["select-none!", "bg-clip-text!", "mask-add!"], ["--optimize"]);
  assertCssSyntaxBalanced(css, "vendor-prefix-edge");
  const ast = parseCssNodes(css);

  const bySel = (sel) => {
    const found = findRules(ast, (r) => r.selector === sel);
    assert(found.length === 1, `Expected 1 rule for ${sel}, got ${found.length}`);
    return found[0].node;
  };

  // Deduplication: exactly 1 -webkit-user-select
  assertPrefixedBefore(bySel(".dedup"), "-webkit-user-select", "user-select");

  // User CSS raw properties get prefixed
  const raw = bySel(".raw-prefixes");
  assertPrefixedBefore(raw, "-webkit-user-select", "user-select", { prefixedValue: "text" });
  assertPrefixedBefore(raw, "-webkit-backdrop-filter", "backdrop-filter", { prefixedValue: "blur(4px)" });
  assertPrefixedBefore(raw, "-webkit-hyphens", "hyphens", { prefixedValue: "manual" });
  assertPrefixedBefore(raw, "-webkit-box-decoration-break", "box-decoration-break", { prefixedValue: "slice" });
  assertPrefixedBefore(raw, "-webkit-clip-path", "clip-path", { prefixedValue: "inset(0)" });
  assertPrefixedBefore(raw, "-webkit-mask-size", "mask-size", { prefixedValue: "cover" });
  assertPrefixedBefore(raw, "-webkit-mask-position", "mask-position", { prefixedValue: "center" });
  assertPrefixedBefore(raw, "-webkit-mask-repeat", "mask-repeat", { prefixedValue: "no-repeat" });
  assertPrefixedBefore(raw, "-webkit-mask-clip", "mask-clip", { prefixedValue: "border-box" });
  assertPrefixedBefore(raw, "-webkit-mask-origin", "mask-origin", { prefixedValue: "padding-box" });
  assertPrefixedBefore(raw, "-webkit-mask-composite", "mask-composite", {
    prefixedValue: "source-in, source-over, source-out, xor",
    unprefixedValue: "intersect, add, subtract, exclude",
  });

  // background-clip: border-box must NOT get -webkit-background-clip
  const bgBorderDecls = getDecls(bySel(".bg-border"));
  assert(
    !bgBorderDecls.some((d) => d.prop === "-webkit-background-clip"),
    "background-clip: border-box should NOT be prefixed with -webkit-background-clip",
  );

  // !important preserved on vendor-prefixed declarations
  assertPrefixedBefore(bySel(".select-none\\!"), "-webkit-user-select", "user-select", { prefixedValue: "none", important: true });
  assertPrefixedBefore(bySel(".bg-clip-text\\!"), "-webkit-background-clip", "background-clip", { prefixedValue: "text", important: true });
  assertPrefixedBefore(bySel(".mask-add\\!"), "-webkit-mask-composite", "mask-composite", { prefixedValue: "source-over", unprefixedValue: "add", important: true });
});

// ============================================================================
// 4. Adjacent At-Rule Merging & Cascade Safety
// ============================================================================
console.log("\n[4] Adjacent At-Rule Merging & Cascade Safety");

test("adjacent identical @media blocks merge (md:* and hover:*)", () => {
  const css = runClever(
    BASE_CSS,
    ["md:flex", "md:p-4", "md:text-white", "hover:bg-blue-500", "hover:text-white"],
    ["--optimize"],
  );
  assertCssSyntaxBalanced(css, "adjacent-merge");
  const ast = parseCssNodes(css);

  const mdBlocks = findAtRules(ast, "@media", (p) => normWs(p) === "(min-width: 48rem)");
  assert(mdBlocks.length === 1, `Expected ONLY 1 @media (min-width: 48rem) block, got ${mdBlocks.length}`);
  const mdSels = mdBlocks[0].node.children.filter((c) => c.kind === "rule").map((r) => r.selector);
  assert(
    mdSels.includes(".md\\:flex") && mdSels.includes(".md\\:p-4") && mdSels.includes(".md\\:text-white"),
    `Merged @media (min-width: 48rem) missing rules: ${JSON.stringify(mdSels)}`,
  );

  const hoverBlocks = findAtRules(ast, "@media", (p) => normWs(p) === "(hover: hover)");
  assert(hoverBlocks.length === 1, `Expected ONLY 1 @media (hover: hover) block, got ${hoverBlocks.length}`);
  const hoverSels = hoverBlocks[0].node.children.filter((c) => c.kind === "rule").map((r) => r.selector);
  assert(
    hoverSels.includes(".hover\\:bg-blue-500:hover") && hoverSels.includes(".hover\\:text-white:hover"),
    `Merged @media (hover: hover) missing rules: ${JSON.stringify(hoverSels)}`,
  );
});

test("non-adjacent @media blocks separated by an intervening rule MUST NOT merge", () => {
  const userCss = [
    "@media (width >= 48rem) { .first { color: red; } }",
    ".intervening { color: green; }",
    "@media (width >= 48rem) { .second { color: blue; } }",
  ].join("\n");
  const css = runClever(userCss, [], ["--optimize"]);
  assertCssSyntaxBalanced(css, "cascade-safety");
  const ast = parseCssNodes(css);

  const topNodes = ast.filter((n) => n.kind === "atrule" || n.kind === "rule");
  assert(topNodes.length === 3, `Expected 3 top-level nodes preserving cascade order, got ${topNodes.length}:\n${css}`);
  assert(
    topNodes[0].kind === "atrule" && topNodes[0].name === "@media" && normWs(topNodes[0].params) === "(min-width: 48rem)",
    "First node should be @media (min-width: 48rem)",
  );
  assert(
    topNodes[1].kind === "rule" && topNodes[1].selector === ".intervening",
    "Second node should be .intervening",
  );
  assert(
    topNodes[2].kind === "atrule" && topNodes[2].name === "@media" && normWs(topNodes[2].params) === "(min-width: 48rem)",
    "Third node should be second @media (min-width: 48rem)",
  );
});

// ============================================================================
// 5. Safe Value Minification (--minify), Bare Compile Parity & Real-World Build
// ============================================================================
console.log("\n[5] Safe Value Minification, Bare Compile Parity & Real-World Validation");

test("--minify simplifies 0.25rem -> .25rem and #ffffff -> #fff while protecting --*, @property, 10.5rem, strings", () => {
  const userCss = [
    "@property --my-alpha {",
    '  syntax: "<number>";',
    "  inherits: false;",
    "  initial-value: 0.5;",
    "}",
    "@property --my-tint {",
    '  syntax: "<color>";',
    "  inherits: false;",
    "  initial-value: #ffffff;",
    "}",
    ".vals {",
    "  padding: 0.25rem;",
    "  margin-top: -0.5rem;",
    "  margin-bottom: 10.5rem;",
    "  opacity: 0.5;",
    "  color: #ffffff;",
    "  background-color: #000000;",
    "  outline-color: #AABBCC;",
    "  caret-color: #00000000;",
    "  accent-color: #11223345;",
    "  border-color: #123456;",
    "  background-image: url(https://example.com/a0.5.png#ffffff);",
    "  --custom-spacing: 0.25rem;",
    "  --custom-color: #ffffff;",
    '  content: "0.25rem #ffffff";',
    "}",
  ].join("\n");
  const css = runClever(userCss, [], ["--minify"]);
  assertCssSyntaxBalanced(css, "minify-values");
  assert(!css.includes("\n"), "Expected single-line minified output");
  const ast = parseCssNodes(css);

  // @property initial-value untouched
  const propAlpha = findAtRules(ast, "@property", (p) => p === "--my-alpha");
  assert(propAlpha.length === 1, "Missing @property --my-alpha");
  const alphaInit = getDecls(propAlpha[0].node).find((d) => d.prop === "initial-value");
  assert(alphaInit && alphaInit.value === "0.5", `Expected @property --my-alpha initial-value: 0.5 intact, got ${alphaInit?.value}`);

  const propTint = findAtRules(ast, "@property", (p) => p === "--my-tint");
  assert(propTint.length === 1, "Missing @property --my-tint");
  const tintInit = getDecls(propTint[0].node).find((d) => d.prop === "initial-value");
  assert(tintInit && tintInit.value === "#ffffff", `Expected @property --my-tint initial-value: #ffffff intact, got ${tintInit?.value}`);

  // Declarations in .vals
  const vals = findRules(ast, (r) => r.selector === ".vals");
  assert(vals.length === 1, "Missing .vals rule");
  const dmap = new Map(getDecls(vals[0].node).map((d) => [d.prop, d.value]));

  assert(dmap.get("padding") === ".25rem", `Expected padding:.25rem, got ${dmap.get("padding")}`);
  assert(dmap.get("margin-top") === "-.5rem", `Expected margin-top:-.5rem, got ${dmap.get("margin-top")}`);
  assert(dmap.get("margin-bottom") === "10.5rem", `Expected margin-bottom:10.5rem untouched, got ${dmap.get("margin-bottom")}`);
  assert(dmap.get("opacity") === ".5", `Expected opacity:.5, got ${dmap.get("opacity")}`);
  assert(dmap.get("color") === "#fff", `Expected color:#fff, got ${dmap.get("color")}`);
  assert(dmap.get("background-color") === "#000", `Expected background-color:#000, got ${dmap.get("background-color")}`);
  assert(dmap.get("outline-color") === "#abc", `Expected outline-color:#abc, got ${dmap.get("outline-color")}`);
  assert(dmap.get("caret-color") === "#0000", `Expected caret-color:#0000, got ${dmap.get("caret-color")}`);
  assert(dmap.get("accent-color") === "#11223345", `Expected non-shortenable 8-digit hex untouched, got ${dmap.get("accent-color")}`);
  assert(dmap.get("border-color") === "#123456", `Expected border-color:#123456 untouched, got ${dmap.get("border-color")}`);
  assert(
    dmap.get("background-image") === "url(https://example.com/a0.5.png#ffffff)",
    `Expected url(...) untouched, got ${dmap.get("background-image")}`,
  );
  assert(dmap.get("--custom-spacing") === "0.25rem", `Expected --custom-spacing:0.25rem untouched, got ${dmap.get("--custom-spacing")}`);
  assert(dmap.get("--custom-color") === "#ffffff", `Expected --custom-color:#ffffff untouched, got ${dmap.get("--custom-color")}`);
  assert(dmap.get("content") === '"0.25rem #ffffff"', `Expected string content untouched, got ${dmap.get("content")}`);
});

test("bare compile (no --optimize, no --minify) preserves raw Tailwind v4.1.18 output", () => {
  const css = runClever(
    BASE_CSS,
    ["hover:bg-blue-500", "md:flex", "md:p-4", "bg-clip-text", "mask-b-from-50%"],
    [],
  );
  assertCssSyntaxBalanced(css, "bare-compile");
  assert(css.includes("&:hover"), "Bare compile MUST preserve raw &:hover nesting");
  assert(css.includes("@media (width >= 48rem)"), "Bare compile MUST preserve raw @media (width >= 48rem)");
  assert(!css.includes("-webkit-background-clip"), "Bare compile MUST NOT inject -webkit-background-clip");
  assert(!css.includes("-webkit-mask-composite"), "Bare compile MUST NOT inject -webkit-mask-composite");
});

test("--minify implies --optimize, while --minify --no-optimize skips browser lowering", () => {
  const minOpt = runClever(BASE_CSS, ["hover:bg-blue-500", "md:flex", "bg-clip-text"], ["--minify"]);
  assertCssSyntaxBalanced(minOpt, "minify-implies-opt");
  assert(!minOpt.includes("&:hover"), "--minify must flatten &:hover");
  assert(minOpt.includes("@media (min-width:48rem)") || minOpt.includes("@media (min-width: 48rem)"), "--minify must lower @media range");
  assert(minOpt.includes("-webkit-background-clip:text"), "--minify must add -webkit-background-clip:text");

  const minNoOpt = runClever(BASE_CSS, ["hover:bg-blue-500", "md:flex", "bg-clip-text"], ["--minify", "--no-optimize"]);
  assertCssSyntaxBalanced(minNoOpt, "minify-no-opt");
  assert(minNoOpt.includes("&:hover"), "--minify --no-optimize must keep raw &:hover");
  assert(minNoOpt.includes("(width >= 48rem)") || minNoOpt.includes("(width>=48rem)"), "--minify --no-optimize must keep raw range query");
  assert(!minNoOpt.includes("-webkit-background-clip"), "--minify --no-optimize must not add -webkit-background-clip");
});

// ============================================================================
// 6. Differential Comparison Against Official tailwindcss.exe --optimize
// ============================================================================
console.log("\n[6] Differential Comparison vs Official tailwindcss.exe --optimize");

if (existsSync(OFFICIAL_EXE)) {
  test("key browser-lowering outputs agree with official tailwindcss.exe --optimize", () => {
    const sharedCss = [
      BASE_CSS,
      ".card { &:hover { color: red; } .title { font-weight: 700; } }",
    ].join("\n");
    const cands = [
      "hover:bg-blue-500",
      "hover:text-white",
      "focus:outline-none",
      "space-y-4",
      "*:px-2",
      "group-hover:opacity-50",
      "peer-checked:block",
      "sm:p-2",
      "md:flex",
      "md:p-4",
      "max-md:hidden",
      "select-none",
      "select-none!",
      "bg-clip-text",
      "mask-b-from-50%",
      "mask-add",
      "mask-subtract",
      "mask-exclude",
    ];
    const offCss = runOfficial(sharedCss, cands, ["--optimize"]);
    const clvCss = runClever(sharedCss, cands, ["--optimize"]);
    assertCssSyntaxBalanced(offCss, "official-opt");
    assertCssSyntaxBalanced(clvCss, "clever-opt");

    const offAst = parseCssNodes(offCss);
    const clvAst = parseCssNodes(clvCss);

    // Lowered media headers present in BOTH official and clever
    const expectedMedias = [
      "(min-width: 40rem)",
      "(min-width: 48rem)",
      "not all and (min-width: 48rem)",
      "(hover: hover)",
    ];
    for (const m of expectedMedias) {
      const offHas = findAtRules(offAst, "@media", (p) => normWs(p) === m).length;
      const clvHas = findAtRules(clvAst, "@media", (p) => normWs(p) === m).length;
      assert(offHas >= 1, `Official CLI unexpectedly lacked @media ${m}`);
      assert(clvHas >= 1, `Clever CLI lacked @media ${m} (official has ${offHas})`);
    }

    // Flattened selectors present in BOTH official and clever
    const expectedSels = [
      ".hover\\:bg-blue-500:hover",
      ".hover\\:text-white:hover",
      ".focus\\:outline-none:focus",
      ":where(.space-y-4 > :not(:last-child))",
      ":is(.\\*\\:px-2 > *)",
      ":is(:where(.group):hover .group-hover\\:opacity-50)",
      ":is(:where(.peer):checked ~ .peer-checked\\:block)",
      ".card:hover",
      ".card .title",
    ];
    for (const s of expectedSels) {
      const offCount = findRules(offAst, (r) => normWs(r.selector) === s).length;
      const clvCount = findRules(clvAst, (r) => normWs(r.selector) === s).length;
      assert(offCount >= 1, `Official CLI unexpectedly lacked selector ${s}`);
      assert(clvCount === offCount, `Selector ${s} count mismatch: clever=${clvCount}, official=${offCount}`);
    }

    // Vendor prefix values agree between official and clever
    const prefixPairs = [
      [".select-none", "-webkit-user-select", "none"],
      [".bg-clip-text", "-webkit-background-clip", "text"],
      [".mask-b-from-50\\%", "-webkit-mask-composite", "source-in"],
      [".mask-add", "-webkit-mask-composite", "source-over"],
      [".mask-subtract", "-webkit-mask-composite", "source-out"],
      [".mask-exclude", "-webkit-mask-composite", "xor"],
    ];
    for (const [sel, prop, val] of prefixPairs) {
      const offRule = findRules(offAst, (r) => r.selector === sel)[0]?.node;
      const clvRule = findRules(clvAst, (r) => r.selector === sel)[0]?.node;
      assert(offRule && clvRule, `Missing rule ${sel} in official or clever`);
      const offDecl = getDecls(offRule).find((d) => d.prop === prop);
      const clvDecl = getDecls(clvRule).find((d) => d.prop === prop);
      assert(offDecl && offDecl.value === val, `Official ${sel} expected ${prop}: ${val}, got ${offDecl?.value}`);
      assert(clvDecl && clvDecl.value === val, `Clever ${sel} expected ${prop}: ${val}, got ${clvDecl?.value}`);
    }
  });
} else {
  console.log(`  SKIP  official CLI not found at ${OFFICIAL_EXE}`);
}

// ============================================================================
// 7. Full Multi-File Project Build (--optimize & --minify)
// ============================================================================
console.log("\n[7] Multi-File Project Build (--optimize & --minify)");

function withProjectFixture(fn) {
  const dir = mkdtempSync(join(tmpdir(), "tw-opt-proj-"));
  try {
    mkdirSync(join(dir, "src", "components"), { recursive: true });
    const cssPath = join(dir, "globals.css");
    writeFileSync(
      cssPath,
      [
        '@import "tailwindcss";',
        "@theme {",
        "  --color-brand: #2563eb;",
        "}",
        ".app-nav-link {",
        "  color: var(--color-brand);",
        "  &:hover { color: #ffffff; }",
        "  @media (width >= 48rem) { padding-inline: 1rem; }",
        "}",
        "",
      ].join("\n"),
      "utf8",
    );
    writeFileSync(
      join(dir, "src", "index.html"),
      '<div class="flex flex-col gap-4 p-6 md:p-8 lg:grid lg:grid-cols-3 bg-slate-900 text-white backdrop-blur-md select-none hover:bg-slate-800 group"><span class="group-hover:opacity-100 opacity-60 transition-all duration-300">Title</span></div>\n',
      "utf8",
    );
    writeFileSync(
      join(dir, "src", "components", "Card.tsx"),
      'export const Card = () => <article className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl shadow-lg sm:flex md:max-w-2xl max-sm:hidden bg-clip-text text-transparent bg-linear-to-r from-sky-400 to-indigo-500">Card</article>;\n',
      "utf8",
    );
    return fn(dir, cssPath);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test("multi-file project --optimize produces balanced, flattened, lowered CSS", () => {
  withProjectFixture((dir, cssPath) => {
    const css = execFileSync(
      CLEVER_EXE,
      ["-i", cssPath, "--cwd", dir, "--optimize", "--no-license"],
      { encoding: "utf8", stdio: ["pipe", "pipe", "pipe"], maxBuffer: 32 * 1024 * 1024 },
    ).replace(/\r\n/g, "\n");
    assert(css.length > 5000, `Expected substantial compiled CSS, got ${css.length}B`);
    assertCssSyntaxBalanced(css, "project-optimize");
    const ast = parseCssNodes(css);
    assertNoNestedRulesOrAmpersands(ast, "project-optimize");
    assertNoMediaRangeSyntax(ast, "project-optimize");
    assert(
      findRules(ast, (r) => r.selector === ".app-nav-link:hover").length >= 1,
      "Expected flattened .app-nav-link:hover in project --optimize",
    );
    assert(
      css.includes("-webkit-backdrop-filter:"),
      "Expected -webkit-backdrop-filter prefix in project --optimize",
    );
  });
});

test("multi-file project --minify produces balanced, minified, browser-lowered CSS", () => {
  withProjectFixture((dir, cssPath) => {
    const css = execFileSync(
      CLEVER_EXE,
      ["-i", cssPath, "--cwd", dir, "--minify", "--no-license"],
      { encoding: "utf8", stdio: ["pipe", "pipe", "pipe"], maxBuffer: 32 * 1024 * 1024 },
    ).replace(/\r\n/g, "\n");
    assert(css.length > 5000, `Expected substantial minified CSS, got ${css.length}B`);
    assertCssSyntaxBalanced(css, "project-minify");
    const ast = parseCssNodes(css);
    assertNoNestedRulesOrAmpersands(ast, "project-minify");
    assertNoMediaRangeSyntax(ast, "project-minify");
    assert(
      findRules(ast, (r) => r.selector === ".app-nav-link:hover").length >= 1,
      "Expected flattened .app-nav-link:hover in project --minify",
    );
    assert(
      css.includes("-webkit-backdrop-filter:"),
      "Expected -webkit-backdrop-filter prefix in project --minify",
    );
  });
});

// ---- Summary ----

console.log("\n========================================");
console.log(`OPTIMIZE TEST SUITE: ${passed}/${passed + failed} PASS (${failed} failed)`);
if (failed > 0) {
  for (const f of failures) {
    console.error(`\nFAILURE [${f.name}]:\n  ${f.err.stack || f.err.message}`);
  }
  process.exit(1);
}
