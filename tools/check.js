/* Security and content check. Runs on every push (GitHub Actions) and locally: node tools/check.js
   Fails (exit code 1) if:
   - the Content Security Policy lost one of its protections (scripts only from this site, Trusted Types, no plugins)
   - index.html has an inline script or loads a script from another site, or js/safe.js is not loaded first
   - any app script uses eval, new Function, document.write, string timers, inline event handlers,
     or opens links in a new tab without rel="noopener"
   - a script in index.html is missing from the offline cache list (sw.js), or a cached file does not exist
   - course, lesson, German and simulator data is broken (missing lessons, dead in-app links, bad drills)
   - a course module has no step-by-step simulation (every new module must get one) */
"use strict";
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const problems = [];
const fail = (msg) => problems.push(msg);

/* 1. Content Security Policy */
const html = read("index.html");
const csp = (html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/) || [])[1] || "";
const directive = (name) => (csp.split(";").map((d) => d.trim()).find((d) => d.startsWith(name + " ")) || "");
if (!csp) fail("index.html: Content-Security-Policy meta tag is missing");
if (directive("script-src") !== "script-src 'self'") fail(`CSP script-src must be exactly 'self', found: "${directive("script-src")}"`);
if (!/require-trusted-types-for 'script'/.test(csp)) fail("CSP must contain require-trusted-types-for 'script'");
if (directive("trusted-types") !== "trusted-types default") fail("CSP must allow only the default Trusted Types policy");
if (directive("object-src") !== "object-src 'none'") fail("CSP must contain object-src 'none'");
if (!/base-uri 'self'/.test(csp)) fail("CSP must contain base-uri 'self'");

/* 2. Scripts in index.html */
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)];
scripts.forEach(([, attrs, body]) => {
  const src = (attrs.match(/src="([^"]+)"/) || [])[1];
  if (!src) fail("index.html: inline <script> found (not allowed)");
  else if (/^(https?:)?\/\//.test(src)) fail(`index.html: external script ${src} (not allowed)`);
  if (body.trim()) fail("index.html: <script> with inline code");
});
const srcs = scripts.map(([, a]) => (a.match(/src="([^"]+)"/) || [])[1]).filter(Boolean);
if (srcs[0] !== "js/safe.js") fail("js/safe.js must be the first script in index.html");
if (/\son[a-z]+\s*=\s*["']/i.test(html.replace(/<meta[^>]*>/g, ""))) fail("index.html: inline event handler attribute found");

/* 3. Dangerous patterns in app code (vendor code excluded) */
const jsFiles = fs.readdirSync(path.join(ROOT, "js")).filter((f) => f.endsWith(".js")).map((f) => "js/" + f);
const RULES = [
  [/\beval\s*\(/, "eval()"], [/new\s+Function\s*\(/, "new Function()"], [/document\.write\s*\(/, "document.write()"],
  [/set(Timeout|Interval)\s*\(\s*["'`]/, "string passed to setTimeout/setInterval"],
  [/<[a-z][^>`]*\son(click|error|load|mouseover|focus|input|change|submit)\s*=/i, "inline event handler in an HTML template"],
  [/target=\\?"_blank\\?"(?![^>]*noopener)/, 'target="_blank" without rel="noopener"']
];
for (const f of jsFiles) {
  if (f === "js/safe.js") continue;
  read(f).split("\n").forEach((line, i) => RULES.forEach(([re, what]) => { if (re.test(line)) fail(`${f}:${i + 1}: ${what}`); }));
}

/* 4. Offline cache list */
const sw = read("sw.js");
const cached = [...(sw.match(/FILES = \[([\s\S]*?)\]/) || [, ""])[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
srcs.forEach((s) => { if (!cached.includes(s)) fail(`sw.js: ${s} is loaded by index.html but not in the offline cache list`); });
cached.forEach((f) => { if (f !== "./" && !fs.existsSync(path.join(ROOT, f))) fail(`sw.js: cached file ${f} does not exist`); });

/* 5. Content data */
/* Data files run in an isolated sandbox (node:vm) that only has an empty "window" object. */
const vm = require("vm");
const sandbox = vm.createContext({ window: {} });
srcs.filter((s) => s.startsWith("data/")).forEach((s) => { try { vm.runInContext(read(s), sandbox, { filename: s, timeout: 2000 }); } catch (e) { fail(`${s}: does not load (${e.message})`); } });
const W = sandbox.window, C = W.COURSES || [], L = W.LESSONS || {};
(W.PLAN || []).forEach((w) => w.days.forEach((_, i) => { if (!L[`${w.id}-${i + 1}`]) fail(`plan: day ${w.id}-${i + 1} has no lesson`); }));
const ROUTES = new Set(["plan", "market", "subnet", "cli", "desk", "tickets", "interview", "itil", "handbook", "german", "practice", "learn", "wort", "today", "hoeren", "reels"]);
const linkOk = (u) => {
  if (!u.startsWith("#")) return true;
  const p = u.slice(2).split("/");
  if (p[0] === "course") return C.some((c) => c.id === p[1]);
  if (p[0] === "module") { const c = C.find((x) => x.id === p[1]); return !!(c && c.modules.some((m) => m.id === p[2])); }
  if (p[0] === "day") return !!L[`${p[1]}-${p[2]}`];
  return ROUTES.has(p[0]);
};
const blocks = (bl, where) => bl.forEach((b) => {
  if (b[0] === "reel" && !(W.REELS || {})[b[1]]) fail(`${where}: reel "${b[1]}" does not exist`);
  if (b[0] === "sim" && !(W.SIMS || {})[b[1]]) fail(`${where}: simulation "${b[1]}" does not exist`);
  if (b[0] === "svg" && !(W.DIAGRAMS || {})[b[1]]) fail(`${where}: diagram "${b[1]}" does not exist`);
  if (b[0] === "links") b[1].forEach(([, u]) => { if (!linkOk(u)) fail(`${where}: dead in-app link ${u}`); });
});
Object.entries(L).forEach(([k, bl]) => blocks(bl, `lesson ${k}`));
C.forEach((c) => c.modules.forEach((m) => { blocks(m.blocks, `${c.id}/${m.id}`); if (W.SIMS && !m.blocks.some((b) => b[0] === "sim")) fail(`${c.id}/${m.id}: module has no simulation (every module needs one, see data/sims-*.js)`); (m.quiz || []).forEach((q, i) => { if (!(q[2] >= 0 && q[2] < q[1].length)) fail(`${c.id}/${m.id}: quiz ${i + 1} has no valid answer`); }); }));
((W.DEUTSCH || {}).levels || []).forEach((l) => l.units.forEach((u) => u.drills.forEach((d, i) => {
  if (d.order && d.order.join(" ") !== d.a) fail(`German ${u.id} drill ${i + 1}: word order does not build the answer`);
  if (d.gap !== undefined && (!d.gap.includes("___") || !d.a)) fail(`German ${u.id} drill ${i + 1}: gap drill incomplete`);
})));
Object.entries(W.SIMS || {}).forEach(([id, s]) => {
  s.steps.forEach((st, i) => { if (!(st.from >= 0 && st.from < s.actors.length && st.to >= 0 && st.to < s.actors.length)) fail(`simulation ${id} step ${i + 1}: actor index out of range`); });
  if (s.check && !(s.check[2] >= 0 && s.check[2] < s.check[1].length)) fail(`simulation ${id}: check answer index out of range`);
  (s.place || []).forEach(([kind, where]) => {
    const ok = kind === "lesson" ? !!L[where] : (() => { const [c, m] = where.split("/"); const co = C.find((x) => x.id === c); return !!(co && co.modules.some((x) => x.id === m)); })();
    if (!ok) fail(`simulation ${id}: place ${kind} ${where} does not exist`);
  });
});
if (W.MARKET) [...W.MARKET.demand.map((d) => d[2]), ...W.MARKET.gaps.map((g) => g[2]), ...W.MARKET.cases.map((c) => c[1])].forEach((u) => { if (!linkOk(u)) fail(`market: dead in-app link ${u}`); });

if (problems.length) { console.error(`FAILED: ${problems.length} problem(s)\n- ` + problems.join("\n- ")); process.exit(1); }
console.log(`OK: CSP and Trusted Types in place, ${srcs.length} scripts checked, ${jsFiles.length} code files clean, ${C.length} courses, ${Object.keys(L).length} lessons valid.`);
