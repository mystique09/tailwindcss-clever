#!/usr/bin/env node
// Official Tailwind CSS v4.1.18 upstream test runner & differential oracle for tailwindcss-clever.exe
// Compares build/tailwindcss-clever.exe directly against official tailwindcss@4.1.18 (compile().build())
// on replicated test cases from tailwindlabs/tailwindcss v4.1.18.

import { execFile } from "node:child_process";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const TW_LIB_PATH = "F:\\Dev\\bnjcodex\\node_modules\\tailwindcss\\dist\\lib.mjs";
export const TW_PKG_DIR = "F:\\Dev\\bnjcodex\\node_modules\\tailwindcss";
export const CLEVER_EXE = "F:\\Dev\\tailwindcss-clever\\build\\tailwindcss-clever.exe";

const tw = await import(pathToFileURL(TW_LIB_PATH).href);
export const Polyfills = tw.Polyfills;

// Cache official stylesheet contents to keep oracle fast
const builtinStylesheets = new Map([
  ["tailwindcss", { path: join(TW_PKG_DIR, "index.css"), base: TW_PKG_DIR, content: readFileSync(join(TW_PKG_DIR, "index.css"), "utf8") }],
  ["tailwindcss/index.css", { path: join(TW_PKG_DIR, "index.css"), base: TW_PKG_DIR, content: readFileSync(join(TW_PKG_DIR, "index.css"), "utf8") }],
  ["tailwindcss/theme", { path: join(TW_PKG_DIR, "theme.css"), base: TW_PKG_DIR, content: readFileSync(join(TW_PKG_DIR, "theme.css"), "utf8") }],
  ["tailwindcss/theme.css", { path: join(TW_PKG_DIR, "theme.css"), base: TW_PKG_DIR, content: readFileSync(join(TW_PKG_DIR, "theme.css"), "utf8") }],
  ["tailwindcss/preflight", { path: join(TW_PKG_DIR, "preflight.css"), base: TW_PKG_DIR, content: readFileSync(join(TW_PKG_DIR, "preflight.css"), "utf8") }],
  ["tailwindcss/preflight.css", { path: join(TW_PKG_DIR, "preflight.css"), base: TW_PKG_DIR, content: readFileSync(join(TW_PKG_DIR, "preflight.css"), "utf8") }],
  ["tailwindcss/utilities", { path: join(TW_PKG_DIR, "utilities.css"), base: TW_PKG_DIR, content: readFileSync(join(TW_PKG_DIR, "utilities.css"), "utf8") }],
  ["tailwindcss/utilities.css", { path: join(TW_PKG_DIR, "utilities.css"), base: TW_PKG_DIR, content: readFileSync(join(TW_PKG_DIR, "utilities.css"), "utf8") }],
]);

export const DEFAULT_THEME_CSS = '@import "tailwindcss/theme.css";\n@import "tailwindcss/utilities.css";';
export const BARE_UTILITIES_CSS = "@tailwind utilities;";

// Compile with official tailwindcss@4.1.18
export async function compileOfficial(css, candidates = [], opts = {}) {
  const baseDir = opts.baseDir || process.cwd();
  const compiler = await tw.compile(css, {
    base: baseDir,
    polyfills: opts.polyfills ?? tw.Polyfills.All,
    loadStylesheet: async (id, base) => {
      if (builtinStylesheets.has(id)) {
        return builtinStylesheets.get(id);
      }
      const target = resolve(base || baseDir, id);
      return {
        path: target,
        base: dirname(target),
        content: readFileSync(target, "utf8"),
      };
    },
  });
  return compiler.build(candidates);
}

function execFileAsync(cmd, args, opts) {
  return new Promise((res) => {
    execFile(cmd, args, opts, (error, stdout, stderr) => {
      res({ error, stdout: stdout ?? "", stderr: stderr ?? "" });
    });
  });
}

// Compile with native build/tailwindcss-clever.exe
export async function compileClever(css, candidates = [], opts = {}) {
  const ownsDir = !opts.workDir;
  const dir = opts.workDir || mkdtempSync(join(tmpdir(), "tw-up-"));
  try {
    if (opts.files) {
      for (const [rel, content] of Object.entries(opts.files)) {
        const full = resolve(dir, rel);
        mkdirSync(dirname(full), { recursive: true });
        writeFileSync(full, content, "utf8");
      }
    }
    const cssFile = join(dir, "in.css");
    const htmlFile = join(dir, "in.html");
    writeFileSync(cssFile, css, "utf8");
    writeFileSync(htmlFile, candidates.join("\n"), "utf8");

    const args = ["-i", cssFile, "-c", htmlFile];
    if (!opts.keepLicense) args.push("--no-license");
    if (opts.polyfills === Polyfills.None) args.push("--no-polyfills");
    if (opts.minify) args.push("--minify");
    if (opts.extraArgs) args.push(...opts.extraArgs);

    const { error, stdout, stderr } = await execFileAsync(CLEVER_EXE, args, {
      encoding: "utf8",
      maxBuffer: 32 * 1024 * 1024,
    });
    if (error) {
      return { ok: false, stdout, stderr, code: error.code ?? 1 };
    }
    return { ok: true, css: stdout, stderr };
  } finally {
    if (ownsDir) {
      rmSync(dir, { recursive: true, force: true });
    }
  }
}

export async function scanClever(content) {
  const dir = mkdtempSync(join(tmpdir(), "tw-scan-"));
  try {
    const htmlFile = join(dir, "in.html");
    writeFileSync(htmlFile, content, "utf8");
    const { error, stdout, stderr } = await execFileAsync(
      CLEVER_EXE,
      ["--scan-only", "-c", htmlFile],
      { encoding: "utf8", maxBuffer: 8 * 1024 * 1024 },
    );
    if (error) return { ok: false, stderr, tokens: [] };
    const tokens = stdout
      .replace(/\r\n/g, "\n")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
    return { ok: true, tokens };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

// ============================================================================
// Recursive CSS AST Parser & Canonicalizer
// Preserves semantics (nested blocks, split vs merged selectors, decl order),
// while ignoring purely cosmetic diffs (CRLF, banner, @property descriptor order).
// ============================================================================

export function stripBanner(s) {
  return s
    .replace(/^\uFEFF/, "")
    .replace(/\r\n/g, "\n")
    .replace(/^\/\*!\s*tailwindcss[\s\S]*?\*\/\s*/m, "")
    .trim();
}

function normSpace(s) {
  let out = "";
  let inQuote = 0;
  let lastSpace = true;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (inQuote) {
      out += ch;
      if (ch === "\\" && i + 1 < s.length) {
        out += s[++i];
      } else if (ch.charCodeAt(0) === inQuote) {
        inQuote = 0;
      }
      lastSpace = false;
      continue;
    }
    if (ch === "'" || ch === '"') {
      inQuote = ch.charCodeAt(0);
      out += ch;
      lastSpace = false;
    } else if (/\s/.test(ch)) {
      if (!lastSpace) {
        out += " ";
        lastSpace = true;
      }
    } else {
      out += ch;
      lastSpace = false;
    }
  }
  return out.trim();
}

export function parseCssAst(input) {
  const s = input.replace(/\r\n/g, "\n");
  const n = s.length;
  let pos = 0;

  function skipWsAndComments(keepLicense) {
    const comments = [];
    while (pos < n) {
      while (pos < n && /\s/.test(s[pos])) pos++;
      if (pos + 1 < n && s[pos] === "/" && s[pos + 1] === "*") {
        const start = pos;
        pos += 2;
        while (pos + 1 < n && !(s[pos] === "*" && s[pos + 1] === "/")) pos++;
        if (pos + 1 < n) pos += 2;
        const c = s.slice(start, pos);
        if (keepLicense && c.startsWith("/*!")) {
          comments.push({ kind: "comment", value: c });
        }
      } else {
        break;
      }
    }
    return comments;
  }

  function scanString(q) {
    pos++;
    while (pos < n) {
      if (s[pos] === "\\" && pos + 1 < n) {
        pos += 2;
      } else if (s[pos] === q) {
        pos++;
        break;
      } else {
        pos++;
      }
    }
  }

  function parseBlock(stopAtCloseBrace) {
    const nodes = [];
    while (pos < n) {
      const comments = skipWsAndComments(true);
      nodes.push(...comments);
      if (pos >= n) break;
      if (stopAtCloseBrace && s[pos] === "}") {
        pos++;
        break;
      }
      if (s[pos] === ";") {
        pos++;
        continue;
      }

      // Scan header/statement up to `{`, `;`, or `}` (respecting strings, comments, parens, brackets)
      const start = pos;
      let paren = 0;
      let bracket = 0;
      let colonPos = -1;
      let braceInValue = false;
      while (pos < n) {
        const ch = s[pos];
        if (ch === "\\" && pos + 1 < n) {
          pos += 2;
          continue;
        }
        if (ch === "'" || ch === '"') {
          scanString(ch);
          continue;
        }
        if (ch === "/" && pos + 1 < n && s[pos + 1] === "*") {
          pos += 2;
          while (pos + 1 < n && !(s[pos] === "*" && s[pos + 1] === "/")) pos++;
          if (pos + 1 < n) pos += 2;
          continue;
        }
        if (ch === "(") paren++;
        else if (ch === ")" && paren > 0) paren--;
        else if (ch === "[") bracket++;
        else if (ch === "]" && bracket > 0) bracket--;
        else if (paren === 0 && bracket === 0) {
          if (ch === ":" && colonPos === -1 && s[start] !== "@") {
            colonPos = pos;
          }
          if (ch === ";" || ch === "}") break;
          if (ch === "{") {
            // Check if this is a custom property with `{}` in its value
            const prefix = s.slice(start, pos).trim();
            if (prefix.startsWith("--") && colonPos !== -1) {
              braceInValue = true;
              // Skip balanced `{...}` inside custom property value
              let d = 1;
              pos++;
              while (pos < n && d > 0) {
                if (s[pos] === "'" || s[pos] === '"') {
                  scanString(s[pos]);
                  continue;
                }
                if (s[pos] === "{") d++;
                else if (s[pos] === "}") d--;
                pos++;
              }
              continue;
            }
            break;
          }
        }
        pos++;
      }

      const term = pos < n ? s[pos] : "";
      const headRaw = s.slice(start, pos);

      if (term === "{") {
        pos++; // consume '{'
        const head = normSpace(headRaw);
        const children = parseBlock(true);
        if (head.startsWith("@")) {
          nodes.push({ kind: "atrule", head, children });
        } else {
          nodes.push({ kind: "rule", selector: head, children });
        }
      } else {
        if (term === ";") pos++;
        const stmt = headRaw.trim();
        if (!stmt) continue;
        if (stmt.startsWith("@")) {
          nodes.push({ kind: "atrule-stmt", head: normSpace(stmt) });
        } else {
          const cIdx = stmt.indexOf(":");
          if (cIdx !== -1) {
            const prop = stmt.slice(0, cIdx).trim();
            const rawVal = stmt.slice(cIdx + 1);
            const val = braceInValue ? rawVal.trim() : normSpace(rawVal);
            nodes.push({ kind: "decl", prop, value: val });
          } else {
            nodes.push({ kind: "raw", value: normSpace(stmt) });
          }
        }
      }
    }
    return nodes;
  }

  return parseBlock(false);
}

function serializeNodes(nodes, opts = {}) {
  const parts = [];
  for (const node of nodes) {
    if (node.kind === "comment") {
      if (opts.keepComments) parts.push(node.value);
    } else if (node.kind === "decl") {
      parts.push(`${node.prop}: ${node.value};`);
    } else if (node.kind === "atrule-stmt") {
      parts.push(`${node.head};`);
    } else if (node.kind === "atrule") {
      let children = node.children;
      if (node.head.startsWith("@property ")) {
        children = [...children].sort((a, b) => (a.prop || "").localeCompare(b.prop || ""));
      }
      parts.push(`${node.head} { ${serializeNodes(children, opts)} }`);
    } else if (node.kind === "rule") {
      let children = node.children;
      if (opts.sortCustomPropsIn && opts.sortCustomPropsIn(node.selector)) {
        children = [...children].sort((a, b) => (a.prop || "").localeCompare(b.prop || ""));
      }
      parts.push(`${node.selector} { ${serializeNodes(children, opts)} }`);
    } else if (node.kind === "raw") {
      parts.push(node.value);
    }
  }
  return parts.join(" ");
}

// Extract utility rules + metadata from parsed CSS AST
export function extractStructuredCss(rawCss, opts = {}) {
  const clean = stripBanner(rawCss);
  const ast = parseCssAst(clean);

  const utilities = new Map(); // selector -> canonical body string (or array if duplicate selectors)
  const utilityOrder = [];
  const themeVars = new Map(); // --var -> value
  const propertyDecls = new Map(); // @property name -> canonical string
  const keyframes = new Map(); // @keyframes name -> canonical string
  const otherTopLevel = [];

  function walk(nodes, inPropertiesLayer = false) {
    for (const node of nodes) {
      if (node.kind === "atrule" && node.head === "@layer properties") {
        walk(node.children, true);
        continue;
      }
      if (inPropertiesLayer) continue;

      if (node.kind === "atrule" && node.head === "@layer theme") {
        walk(node.children, false);
        continue;
      }
      if (node.kind === "atrule" && node.head === "@layer utilities") {
        walk(node.children, false);
        continue;
      }
      if (node.kind === "atrule-stmt" && (node.head === "@layer properties" || node.head.startsWith("@layer "))) {
        continue;
      }
      if (node.kind === "atrule" && node.head.startsWith("@property ")) {
        const sorted = [...node.children].sort((a, b) => (a.prop || "").localeCompare(b.prop || ""));
        propertyDecls.set(node.head, serializeNodes(sorted));
        continue;
      }
      if (node.kind === "atrule" && node.head.startsWith("@keyframes ")) {
        keyframes.set(node.head, serializeNodes(node.children));
        continue;
      }
      if (node.kind === "rule" && (node.selector === ":root, :host" || node.selector === ":root")) {
        for (const ch of node.children) {
          if (ch.kind === "decl") {
            themeVars.set(ch.prop, ch.value);
          }
        }
        continue;
      }
      if (node.kind === "rule" && node.selector.startsWith(".")) {
        const body = serializeNodes(node.children);
        if (utilities.has(node.selector)) {
          utilities.set(node.selector, utilities.get(node.selector) + " || " + body);
        } else {
          utilities.set(node.selector, body);
          utilityOrder.push(node.selector);
        }
        continue;
      }
      otherTopLevel.push(serializeNodes([node]));
    }
  }

  walk(ast);
  return { ast, utilities, utilityOrder, themeVars, propertyDecls, keyframes, otherTopLevel, clean };
}

// Canonicalize full CSS AST (preserving layers, rules, @media, @supports, order,
// while sorting only order-independent custom-prop bags inside :root / @property / @layer properties)
export function canonicalizeFullCss(rawCss, opts = {}) {
  const clean = opts.keepLicense ? rawCss.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").trim() : stripBanner(rawCss);
  const ast = parseCssAst(clean);

  function normalizeNode(node) {
    if (node.kind === "atrule" && node.head === "@layer properties") {
      return {
        kind: "atrule",
        head: node.head,
        children: node.children.map((ch) => normalizePropertiesLayer(ch)),
      };
    }
    if (node.kind === "atrule" && node.head.startsWith("@property ")) {
      return {
        kind: "atrule",
        head: node.head,
        children: [...node.children].sort((a, b) => (a.prop || "").localeCompare(b.prop || "")),
      };
    }
    if (node.kind === "rule" && (node.selector === ":root, :host" || node.selector === ":root")) {
      return {
        kind: "rule",
        selector: node.selector,
        children: [...node.children].sort((a, b) => (a.prop || "").localeCompare(b.prop || "")),
      };
    }
    if (node.kind === "atrule" || node.kind === "rule") {
      return { ...node, children: node.children.map(normalizeNode) };
    }
    return node;
  }

  function normalizePropertiesLayer(node) {
    if (node.kind === "rule") {
      return {
        ...node,
        children: [...node.children].sort((a, b) => (a.prop || "").localeCompare(b.prop || "")),
      };
    }
    if (node.kind === "atrule") {
      return {
        ...node,
        children: node.children.map(normalizePropertiesLayer),
      };
    }
    return node;
  }

  let top = ast.map(normalizeNode);
  // Sort consecutive @property blocks at top level by name so registration order doesn't cause noise
  const out = [];
  let propRun = [];
  for (const node of top) {
    if (node.kind === "atrule" && node.head.startsWith("@property ")) {
      propRun.push(node);
    } else {
      if (propRun.length > 0) {
        propRun.sort((a, b) => a.head.localeCompare(b.head));
        out.push(...propRun);
        propRun = [];
      }
      out.push(node);
    }
  }
  if (propRun.length > 0) {
    propRun.sort((a, b) => a.head.localeCompare(b.head));
    out.push(...propRun);
  }
  return serializeNodes(out, { keepComments: !!opts.keepComments });
}

// ============================================================================
// Execution Engine (with smart batching + async concurrency)
// ============================================================================

async function runPool(items, concurrency, fn) {
  const results = new Array(items.length);
  let idx = 0;
  async function worker() {
    while (true) {
      const i = idx++;
      if (i >= items.length) break;
      results[i] = await fn(items[i], i);
    }
  }
  const workers = Array.from({ length: Math.min(concurrency, items.length) }, () => worker());
  await Promise.all(workers);
  return results;
}

// Escape candidate to its expected CSS class selector (matches Tailwind v4 escape)
function cssEscapeCandidate(c) {
  // We rely primarily on official Tailwind's emitted selectors as ground truth!
  return c;
}

async function runUtilityBatchGroup(groupCss, tests, polyfills) {
  // Merge all positive candidates from tests sharing the same `css` into a single invocation!
  // Wait: track which candidate belongs to which test by mapping selector -> test via official output,
  // or compile each batch of ~80 candidates together.
  const allPos = [];
  const allNeg = [];
  const candSet = new Set();
  const negSet = new Set();

  for (const t of tests) {
    for (const c of t.candidates || []) {
      if (!candSet.has(c)) {
        candSet.add(c);
        allPos.push(c);
      }
    }
    for (const c of t.invalidCandidates || []) {
      if (!negSet.has(c)) {
        negSet.add(c);
        allNeg.push(c);
      }
    }
  }

  const outcomes = [];

  // 1. Positive batch check
  if (allPos.length > 0) {
    const [offCss, clvRes] = await Promise.all([
      compileOfficial(groupCss, allPos, { polyfills }),
      compileClever(groupCss, allPos, { polyfills }),
    ]);

    if (!clvRes.ok) {
      outcomes.push({
        suite: tests[0].suite,
        group: tests[0].group,
        name: tests.map((t) => t.name).join(", "),
        pass: false,
        kind: "utility-batch",
        checked: allPos.length,
        passed: 0,
        failures: [{ reason: `tailwindcss-clever.exe failed (exit ${clvRes.code}): ${clvRes.stderr.trim()}` }],
      });
    } else {
      const off = extractStructuredCss(offCss);
      const clv = extractStructuredCss(clvRes.css);

      const allSels = new Set([...off.utilityOrder, ...clv.utilityOrder]);
      const failures = [];
      let matched = 0;

      for (const sel of allSels) {
        const ob = off.utilities.get(sel);
        const cb = clv.utilities.get(sel);
        if (ob === cb) {
          matched++;
        } else {
          failures.push({
            selector: sel,
            official: ob ?? "<MISSING>",
            clever: cb ?? "<MISSING>",
          });
        }
      }

      // Check theme vars when requested by any test in this group
      const needTheme = tests.some((t) => t.checkTheme);
      if (needTheme) {
        const allVars = new Set([...off.themeVars.keys(), ...clv.themeVars.keys()]);
        for (const v of allVars) {
          const ov = off.themeVars.get(v);
          const cv = clv.themeVars.get(v);
          if (ov !== cv) {
            failures.push({
              selector: `:root ${v}`,
              official: ov ?? "<MISSING>",
              clever: cv ?? "<MISSING>",
            });
          }
        }
      }

      // Check @property declarations when requested
      const needProps = tests.some((t) => t.checkProperties);
      if (needProps) {
        const allProps = new Set([...off.propertyDecls.keys(), ...clv.propertyDecls.keys()]);
        for (const p of allProps) {
          const op = off.propertyDecls.get(p);
          const cp = clv.propertyDecls.get(p);
          if (op !== cp) {
            failures.push({
              selector: p,
              official: op ?? "<MISSING>",
              clever: cp ?? "<MISSING>",
            });
          }
        }
      }

      // Check sort order of the intersection of selectors present in BOTH
      const needOrder = tests.every((t) => t.checkOrder !== false);
      if (needOrder) {
        const commonOff = off.utilityOrder.filter((s) => clv.utilities.has(s));
        const commonClv = clv.utilityOrder.filter((s) => off.utilities.has(s));
        if (JSON.stringify(commonOff) !== JSON.stringify(commonClv)) {
          // Find first mismatch index for concise diagnostic
          let firstIdx = 0;
          while (firstIdx < commonOff.length && commonOff[firstIdx] === commonClv[firstIdx]) firstIdx++;
          failures.push({
            selector: "<SORT_ORDER>",
            official: commonOff.slice(Math.max(0, firstIdx - 1), firstIdx + 5).join(", "),
            clever: commonClv.slice(Math.max(0, firstIdx - 1), firstIdx + 5).join(", "),
          });
        }
      }

      outcomes.push({
        suite: tests[0].suite,
        group: tests[0].group,
        name: tests.length === 1 ? tests[0].name : `${tests[0].group} (${tests.length} families, ${allSels.size} rules)`,
        families: tests.map((t) => t.name),
        pass: failures.length === 0,
        kind: "utility-batch",
        checked: allSels.size,
        passed: matched,
        failures,
      });
    }
  }

  // 2. Negative batch check (invalid candidates MUST emit ZERO rules)
  if (allNeg.length > 0) {
    const [offCss, clvRes] = await Promise.all([
      compileOfficial(groupCss, allNeg, { polyfills }),
      compileClever(groupCss, allNeg, { polyfills }),
    ]);

    const off = extractStructuredCss(offCss);
    const failures = [];
    if (off.utilityOrder.length > 0) {
      failures.push({
        selector: "<ORACLE_SANITY>",
        official: `Oracle emitted rules for supposedly invalid candidates: ${off.utilityOrder.join(", ")}`,
        clever: "",
      });
    }
    if (!clvRes.ok) {
      failures.push({
        selector: "<CRASH>",
        official: "<EMPTY>",
        clever: `exit ${clvRes.code}: ${clvRes.stderr.trim()}`,
      });
    } else {
      const clv = extractStructuredCss(clvRes.css);
      for (const sel of clv.utilityOrder) {
        failures.push({
          selector: `[INVALID] ${sel}`,
          official: "<EMPTY>",
          clever: clv.utilities.get(sel),
        });
      }
    }

    outcomes.push({
      suite: tests[0].suite,
      group: tests[0].group,
      name:
        tests.length === 1
          ? `${tests[0].name} [negative]`
          : `${tests[0].group} [negative] (${allNeg.length} invalid candidates)`,
      pass: failures.length === 0,
      kind: "negative-batch",
      checked: allNeg.length,
      passed: Math.max(0, allNeg.length - failures.length),
      failures,
    });
  }

  return outcomes;
}

async function runSingleTest(t) {
  if (t.kind === "utility-batch") {
    return runUtilityBatchGroup(t.css ?? DEFAULT_THEME_CSS, [t], t.polyfills);
  }

  if (t.kind === "full-css") {
    const dir = mkdtempSync(join(tmpdir(), "tw-full-"));
    try {
      if (t.files) {
        for (const [rel, content] of Object.entries(t.files)) {
          const full = resolve(dir, rel);
          mkdirSync(dirname(full), { recursive: true });
          writeFileSync(full, content, "utf8");
        }
      }
      const [offRes, clvRes] = await Promise.all([
        compileOfficial(t.css, t.candidates || [], { baseDir: dir, polyfills: t.polyfills })
          .then((css) => ({ ok: true, css }))
          .catch((e) => ({ ok: false, error: String(e) })),
        compileClever(t.css, t.candidates || [], {
          workDir: dir,
          polyfills: t.polyfills,
          minify: t.minify,
          keepLicense: t.keepLicense,
        }),
      ]);

      const failures = [];
      if (!offRes.ok) {
        failures.push({ selector: "<ORACLE_ERROR>", official: offRes.error, clever: clvRes.ok ? clvRes.css : clvRes.stderr });
      } else if (!clvRes.ok) {
        failures.push({ selector: "<CLEVER_ERROR>", official: canonicalizeFullCss(offRes.css, t), clever: `exit ${clvRes.code}: ${clvRes.stderr.trim()}` });
      } else {
        const offCanon = canonicalizeFullCss(offRes.css, t);
        const clvCanon = canonicalizeFullCss(clvRes.css, t);
        if (offCanon !== clvCanon) {
          failures.push({ selector: "<FULL_CSS>", official: offCanon, clever: clvCanon });
        }
        if (t.expectedContains) {
          for (const sub of t.expectedContains) {
            if (!clvRes.css.includes(sub)) {
              failures.push({ selector: "<EXPECTED_SUBSTR>", official: `must contain: ${sub}`, clever: clvRes.css.trim().slice(0, 300) });
            }
          }
        }
      }

      return [
        {
          suite: t.suite,
          group: t.group,
          name: t.name,
          pass: failures.length === 0,
          kind: "full-css",
          checked: 1,
          passed: failures.length === 0 ? 1 : 0,
          failures,
        },
      ];
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }

  if (t.kind === "expect-error") {
    const dir = mkdtempSync(join(tmpdir(), "tw-err-"));
    try {
      if (t.files) {
        for (const [rel, content] of Object.entries(t.files)) {
          const full = resolve(dir, rel);
          mkdirSync(dirname(full), { recursive: true });
          writeFileSync(full, content, "utf8");
        }
      }
      const [offErrored, clvRes] = await Promise.all([
        compileOfficial(t.css, t.candidates || [], { baseDir: dir })
          .then(() => false)
          .catch(() => true),
        compileClever(t.css, t.candidates || [], { workDir: dir }),
      ]);

      const failures = [];
      if (!offErrored && !t.cleverOnlyError) {
        failures.push({ selector: "<ORACLE_NO_ERROR>", official: "Expected official Tailwind to throw, but it succeeded", clever: "" });
      }
      if (clvRes.ok) {
        failures.push({
          selector: "<EXPECTED_ERROR>",
          official: "<ERROR>",
          clever: `Succeeded with output: ${clvRes.css.trim().slice(0, 200)}`,
        });
      }
      return [
        {
          suite: t.suite,
          group: t.group,
          name: t.name,
          pass: failures.length === 0,
          kind: "expect-error",
          checked: 1,
          passed: failures.length === 0 ? 1 : 0,
          failures,
        },
      ];
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }

  if (t.kind === "sort-order") {
    const css = t.css ?? DEFAULT_THEME_CSS;
    const [offCss, clvRes] = await Promise.all([
      compileOfficial(css, t.candidates),
      compileClever(css, t.candidates),
    ]);
    const failures = [];
    if (!clvRes.ok) {
      failures.push({ selector: "<CLEVER_ERROR>", official: "", clever: clvRes.stderr.trim() });
    } else {
      const off = extractStructuredCss(offCss);
      const clv = extractStructuredCss(clvRes.css);
      if (JSON.stringify(off.utilityOrder) !== JSON.stringify(clv.utilityOrder)) {
        failures.push({
          selector: "<SORT_ORDER>",
          official: off.utilityOrder.join(" -> "),
          clever: clv.utilityOrder.join(" -> "),
        });
      }
    }
    return [
      {
        suite: t.suite,
        group: t.group,
        name: t.name,
        pass: failures.length === 0,
        kind: "sort-order",
        checked: 1,
        passed: failures.length === 0 ? 1 : 0,
        failures,
      },
    ];
  }

  if (t.kind === "scan") {
    const res = await scanClever(t.content);
    const failures = [];
    if (!res.ok) {
      failures.push({ selector: "<SCAN_ERROR>", official: "", clever: res.stderr });
    } else {
      const got = new Set(res.tokens);
      for (const req of t.mustContain || []) {
        if (!got.has(req)) {
          failures.push({ selector: `scan missing '${req}'`, official: req, clever: `[${res.tokens.join(", ")}]` });
        }
      }
      for (const ban of t.mustNotContain || []) {
        if (got.has(ban)) {
          failures.push({ selector: `scan unexpected '${ban}'`, official: "<ABSENT>", clever: ban });
        }
      }
    }
    return [
      {
        suite: t.suite,
        group: t.group,
        name: t.name,
        pass: failures.length === 0,
        kind: "scan",
        checked: (t.mustContain?.length || 0) + (t.mustNotContain?.length || 0),
        passed: Math.max(0, (t.mustContain?.length || 0) + (t.mustNotContain?.length || 0) - failures.length),
        failures,
      },
    ];
  }

  throw new Error(`Unknown test kind: ${t.kind}`);
}

export async function runSuites(suites, options = {}) {
  const t0 = performance.now();
  const filterRe = options.filter ? new RegExp(options.filter, "i") : null;
  const concurrency = options.concurrency ?? 10;

  // Prepare work units: batch compatible utility-batch tests that share identical (suite, group, css, polyfills)
  // AND have no custom conflicting theme, keeping batches <= 80 positive candidates for crisp diagnostics & speed!
  const workUnits = [];

  for (const s of suites) {
    if (options.suite && s.id !== options.suite) continue;
    const batchBuckets = new Map();

    for (const rawTest of s.tests) {
      const t = { ...rawTest, suite: s.id };
      if (filterRe && !filterRe.test(`${t.suite} ${t.group} ${t.name}`)) continue;

      if (t.kind === "utility-batch" && t.batchable !== false) {
        const cssKey = t.css ?? DEFAULT_THEME_CSS;
        const key = `${t.suite}||${t.group}||${t.polyfills ?? "all"}||${cssKey}`;
        if (!batchBuckets.has(key)) batchBuckets.set(key, []);
        batchBuckets.get(key).push(t);
      } else {
        workUnits.push({ type: "single", test: t });
      }
    }

    for (const [, list] of batchBuckets) {
      // Chunk into ~160 candidates per invocation for max speed + crisp error reporting
      let cur = [];
      let curCount = 0;
      for (const t of list) {
        const sz = (t.candidates?.length || 0) + (t.invalidCandidates?.length || 0);
        if (cur.length > 0 && curCount + sz > 160) {
          workUnits.push({ type: "batch", tests: cur });
          cur = [];
          curCount = 0;
        }
        cur.push(t);
        curCount += sz;
      }
      if (cur.length > 0) workUnits.push({ type: "batch", tests: cur });
    }
  }

  const nested = await runPool(workUnits, concurrency, async (unit) => {
    if (unit.type === "batch") {
      return runUtilityBatchGroup(unit.tests[0].css ?? DEFAULT_THEME_CSS, unit.tests, unit.tests[0].polyfills);
    }
    return runSingleTest(unit.test);
  });

  const outcomes = nested.flat();
  const elapsedMs = performance.now() - t0;

  return { outcomes, elapsedMs, invocations: workUnits.length };
}

export function printReport(result, options = {}) {
  const { outcomes, elapsedMs, invocations } = result;
  if (options.json) {
    console.log(JSON.stringify({ elapsedMs, invocations, outcomes }, null, 2));
    return;
  }

  const bySuite = new Map();
  let totalTests = 0;
  let passedTests = 0;
  let totalChecks = 0;
  let passedChecks = 0;
  let totalFailures = 0;

  for (const o of outcomes) {
    totalTests++;
    if (o.pass) passedTests++;
    totalChecks += o.checked;
    passedChecks += o.passed;
    totalFailures += o.failures.length;
    if (!bySuite.has(o.suite)) bySuite.set(o.suite, []);
    bySuite.get(o.suite).push(o);
  }

  console.log(`\n========================================================================`);
  console.log(`TAILWINDCSS-CLEVER UPSTREAM v4.1.18 PARITY SUITE`);
  console.log(`Runtime: ${(elapsedMs / 1000).toFixed(2)}s (${invocations} compiler batches)`);
  console.log(`Test Cases: ${passedTests}/${totalTests} passed | Individual Checks: ${passedChecks}/${totalChecks} passed | Diffs: ${totalFailures}`);
  console.log(`========================================================================`);

  for (const [suiteId, list] of bySuite) {
    const sPass = list.filter((x) => x.pass).length;
    const sChecks = list.reduce((a, x) => a + x.checked, 0);
    const sPassedChecks = list.reduce((a, x) => a + x.passed, 0);
    const sFails = list.filter((x) => !x.pass);
    console.log(`\n[${suiteId}] ${sPass}/${list.length} cases PASS | ${sPassedChecks}/${sChecks} checks PASS | ${sFails.length} failing cases`);

    for (const f of sFails) {
      console.log(`  FAIL [${f.group}] ${f.name} (${f.failures.length} diff${f.failures.length === 1 ? "" : "s"})`);
      const maxShow = options.verbose ? f.failures.length : Math.min(f.failures.length, 25);
      for (let i = 0; i < maxShow; i++) {
        const d = f.failures[i];
        console.log(`    - ${d.selector}`);
        if (d.official) console.log(`        official: ${truncate(d.official, options.verbose ? 1200 : 260)}`);
        if (d.clever) console.log(`        clever:   ${truncate(d.clever, options.verbose ? 1200 : 260)}`);
      }
      if (f.failures.length > maxShow) {
        console.log(`    ... +${f.failures.length - maxShow} more diffs (pass --verbose to see all)`);
      }
    }
  }
}

function truncate(s, max) {
  if (!s || s.length <= max) return s;
  return s.slice(0, max) + `... (${s.length}B)`;
}

// CLI entrypoint
if (process.argv[1] && resolve(process.argv[1]) === resolve(fileURLToPath(import.meta.url))) {
  const args = process.argv.slice(2);
  const opts = { verbose: false, json: false, suite: null, filter: null, concurrency: 10 };
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--verbose" || args[i] === "-v") opts.verbose = true;
    else if (args[i] === "--json") opts.json = true;
    else if (args[i] === "--suite" && args[i + 1]) opts.suite = args[++i];
    else if (args[i] === "--filter" && args[i + 1]) opts.filter = args[++i];
    else if (args[i] === "--concurrency" && args[i + 1]) opts.concurrency = Number(args[++i]);
  }

  const suiteFiles = [
    "./upstream/utilities.test.mjs",
    "./upstream/variants.test.mjs",
    "./upstream/directives_and_functions.test.mjs",
    "./upstream/parser_and_utils.test.mjs",
  ];
  const loaded = [];
  for (const rel of suiteFiles) {
    try {
      const mod = await import(rel);
      loaded.push(mod.default || mod.suite);
    } catch (err) {
      if (err.code !== "ERR_MODULE_NOT_FOUND") throw err;
    }
  }

  const res = await runSuites(loaded, opts);
  printReport(res, opts);
  const anyFail = res.outcomes.some((o) => !o.pass);
  process.exit(anyFail ? 1 : 0);
}
