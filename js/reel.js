/* Reels: short-video style animation for learning, inside the app.

   1. REEL.enhance(root) animates existing lesson content when it scrolls into view:
      - command boxes (.cmd) type themselves like a terminal, then show what the output means
      - numbered steps (ol.steps) play one after another with a highlight and a segmented progress bar
      - term tables (table.parts) reveal row by row
   2. Lesson block ["reel", "<id>"] mounts a scenario reel from window.REELS (data/reels.js):
      an index grid of 8 to 12 items, a detail card (Symptom / Diagnose / Fix, or a typed command with output),
      a mini network where packets move, fail at the fault and flow again after the fix, and an auto-advancing
      segmented progress bar. Tap a tile to jump, use the buttons to pause or step.

   Respects "reduce motion": then nothing moves by itself, everything is shown at once and the reel is stepped by hand.
   All text is escaped; the HTML passes the Trusted Types check in js/safe.js. */
window.REEL = (function () {
  "use strict";
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pad = (n) => String(n).padStart(2, "0");

  /* Run fn once when el is at least 40% visible. */
  function whenVisible(el, fn) {
    if (!("IntersectionObserver" in window)) return fn();
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); fn(); } }, { threshold: 0.4 });
    io.observe(el);
  }
  /* A timer chain that stops by itself when the element leaves the page. */
  function ticker(el) {
    let t = null, alive = true;
    return {
      after(ms, fn) { clearTimeout(t); t = setTimeout(() => { if (!el.isConnected) { alive = false; return; } fn(); }, ms); },
      stop() { clearTimeout(t); },
      get alive() { return alive && el.isConnected; }
    };
  }

  /* ---------- 1. existing content ---------- */
  function typeCmd(box) {
    box.dataset.rl = "1";
    const code = box.querySelector("code"), note = box.querySelector("p");
    if (!code || reduce()) return;
    const full = code.textContent;
    if (full.length > 220) return;
    code.textContent = ""; code.classList.add("rl-caret"); if (note) note.classList.add("rl-hide");
    whenVisible(box, () => {
      const step = Math.max(8, Math.min(28, 1100 / full.length)); let n = 0;
      const tk = ticker(box);
      const done = () => { code.textContent = full; code.classList.remove("rl-caret"); if (note) note.classList.remove("rl-hide"); };
      box.addEventListener("click", done, { once: true });
      (function tick() { n += 1; code.textContent = full.slice(0, n); if (n < full.length) tk.after(step, tick); else tk.after(250, done); })();
    });
  }

  function playSteps(ol) {
    ol.dataset.rl = "1";
    const items = [...ol.children].filter((li) => li.tagName === "LI");
    if (items.length < 3 || reduce()) return;
    const seg = document.createElement("div");
    seg.className = "rl-seg rl-seg-steps"; seg.setAttribute("aria-hidden", "true");
    seg.innerHTML = items.map(() => "<i></i>").join("");
    ol.before(seg);
    const segs = [...seg.children];
    let i = -1; const tk = ticker(ol);
    const finish = () => { tk.stop(); ol.classList.remove("rl-playing"); items.forEach((li) => li.classList.remove("rl-now", "rl-dim")); segs.forEach((s) => s.classList.add("on")); };
    function show(k) {
      i = k;
      items.forEach((li, j) => { li.classList.toggle("rl-now", j === i); li.classList.toggle("rl-dim", j > i); });
      segs.forEach((s, j) => s.classList.toggle("on", j <= i));
      if (i >= items.length - 1) { tk.after(1600, finish); return; }
      const len = items[i].textContent.length;
      tk.after(Math.min(5200, 1300 + len * 28), () => show(i + 1));
    }
    ol.classList.add("rl-playing");
    items.forEach((li) => li.classList.add("rl-dim"));
    ol.addEventListener("click", (e) => { const li = e.target.closest("li"); if (!li || !ol.classList.contains("rl-playing")) return; show(items.indexOf(li)); });
    whenVisible(ol, () => show(0));
  }

  function revealRows(table) {
    table.dataset.rl = "1";
    if (reduce()) return;
    const rows = [...table.querySelectorAll("tr")];
    if (rows.length < 3) return;
    rows.forEach((tr) => tr.classList.add("rl-row"));
    whenVisible(table, () => rows.forEach((tr, j) => { tr.style.animationDelay = (j * 110) + "ms"; tr.classList.add("rl-in"); }));
  }

  /* ---------- 2. scenario reels ---------- */
  function netHTML(nodes, bad) {
    return `<div class="rl-nodes">${nodes.map((n, j) => `<span class="rl-node">${esc(n)}</span>${j < nodes.length - 1 ? `<span class="rl-link${j === bad ? " bad" : ""}${j > bad && bad >= 0 ? " after" : ""}"><i class="rl-pkt"></i><b class="rl-x" aria-hidden="true">&times;</b></span>` : ""}`).join("")}</div>`;
  }
  function detailHTML(R, it, k) {
    const n = R.items.length;
    if (R.kind === "cmd") return `<p class="rl-k">${esc(R.unit || "Command")} ${pad(k + 1)} / ${pad(n)}</p><h4>${esc(it.title)}</h4>
      <div class="rl-term"><div class="rl-term-h"><span class="rl-dots"><i></i><i></i><i></i></span><span>Simulated lab</span></div><pre><code class="rl-type"></code></pre></div>
      <p class="rl-k">In action</p><div class="rl-net" data-state="ok">${netHTML(it.nodes, -1)}<p class="rl-status">${esc(it.flow)}</p></div>
      <div class="rl-tip"><b>Quick tip</b> ${esc(it.tip)}</div>`;
    return `<p class="rl-k">${esc(R.unit || "Scenario")} ${pad(k + 1)} / ${pad(n)}</p><h4>${esc(it.t)}</h4>
      <dl class="rl-sdf"><dt class="sym">Symptom</dt><dd>${esc(it.sym)}</dd><dt class="dia">Diagnose</dt><dd><code>${esc(it.diag)}</code></dd><dt class="fix">Fix</dt><dd>${esc(it.fix)}</dd></dl>
      <div class="rl-net" data-state="fault"><div class="rl-net-h"><span>Simulated network</span><b class="rl-state">Fault</b></div>${netHTML(it.nodes, it.bad)}<p class="rl-status">${esc(it.badText)}</p></div>`;
  }
  function mountReel(host) {
    host.dataset.rl = "1";
    const R = (window.REELS || {})[host.dataset.reel];
    if (!R) { host.remove(); return; }
    const still = reduce();
    host.innerHTML = `<div class="rl-card">
      <div class="rl-top"><span class="rl-tag">${esc(R.tag)}</span><span class="rl-ctl"><button class="rl-btn" data-a="prev" aria-label="Previous">&#8249;</button><button class="rl-btn" data-a="play" aria-label="Pause">${still ? "&#9654;" : "&#10074;&#10074;"}</button><button class="rl-btn" data-a="next" aria-label="Next">&#8250;</button></span></div>
      <h3 class="rl-title">${esc(R.title)}</h3><p class="rl-sub">${esc(R.sub)}</p>
      <div class="rl-grid">${R.items.map((it, j) => `<button class="rl-tile" data-i="${j}"><small>${pad(j + 1)}</small>${esc(it.t)}</button>`).join("")}</div>
      <div class="rl-detail" aria-live="polite"></div>
      <div class="rl-seg">${R.items.map(() => "<i></i>").join("")}</div>
      <div class="rl-foot"><span>${esc(R.foot || "Practice series")}</span><span>Tap a tile to jump</span></div></div>`;
    const detail = host.querySelector(".rl-detail"), tiles = [...host.querySelectorAll(".rl-tile")], segs = [...host.querySelectorAll(".rl-seg i")];
    const playBtn = host.querySelector('[data-a="play"]');
    const tk = ticker(host); let k = 0, playing = !still;
    function setPlaying(p) { playing = p; playBtn.innerHTML = p ? "&#10074;&#10074;" : "&#9654;"; playBtn.setAttribute("aria-label", p ? "Pause" : "Play"); if (!p) tk.stop(); else tk.after(400, () => show(k)); }
    function show(j) {
      k = (j + R.items.length) % R.items.length;
      const it = R.items[k];
      tiles.forEach((t, x) => t.classList.toggle("on", x === k));
      segs.forEach((s, x) => s.classList.toggle("on", x <= k));
      detail.innerHTML = detailHTML(R, it, k);
      const net = detail.querySelector(".rl-net"), status = detail.querySelector(".rl-status");
      if (R.kind === "cmd") {
        const code = detail.querySelector(".rl-type"); const text = "$ " + it.cmd + "\n" + it.out;
        if (still) code.textContent = text;
        else { let n = 0; const sub = ticker(code); (function ty() { n += it.cmd.length + 2 > n ? 1 : 6; code.textContent = text.slice(0, n); if (n < text.length) sub.after(n <= it.cmd.length + 2 ? 45 : 18, ty); })(); }
        if (playing) tk.after(7000, () => show(k + 1));
      } else {
        const fixIt = () => { net.dataset.state = "ok"; net.querySelector(".rl-state").textContent = "After fix"; status.textContent = it.goodText; };
        if (still) { fixIt(); return; }
        tk.after(2600, () => { fixIt(); if (playing) tk.after(3400, () => show(k + 1)); });
      }
    }
    host.addEventListener("click", (e) => {
      const t = e.target.closest(".rl-tile"); if (t) { show(+t.dataset.i); return; }
      const b = e.target.closest(".rl-btn"); if (!b) return;
      if (b.dataset.a === "play") setPlaying(!playing);
      else { setPlaying(false); show(k + (b.dataset.a === "next" ? 1 : -1)); }
    });
    if (still) show(0); else whenVisible(host, () => show(0));
  }

  function enhance(root) {
    if (!root) return;
    root.querySelectorAll(".reel:not([data-rl])").forEach(mountReel);
    root.querySelectorAll(".cmd:not([data-rl])").forEach(typeCmd);
    root.querySelectorAll("ol.steps:not([data-rl])").forEach(playSteps);
    root.querySelectorAll("table.parts:not([data-rl])").forEach(revealRows);
  }
  return { enhance };
})();
