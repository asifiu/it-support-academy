/* Simulations inside the learning paths: step-by-step animated "what really happens" for a process.

   Lesson block ["sim", "<id>"] mounts window.SIMS[id] (data/sims.js):
     actors: ["Laptop", "DHCP server", ...]         boxes on a stage
     steps:  [{ from, to, msg, note, bad, state }]   a message travels from actor `from` to actor `to`
              (from === to: the actor works by itself, e.g. "looks up the table"), `note` explains the step,
              `bad: true` marks a failing message (red, it stops), `state` = { actorIndex: "text" } updates the
              small status line under actors.
     check:  [question, [options], correctIndex]     asked after the last step
   Controls: Play / Pause, Back, Next, Restart, speed. The step list under the stage can be clicked.
   "Reduce motion": no automatic play and no travelling animation; the learner steps by hand.
   All text is escaped; the HTML passes the Trusted Types check in js/safe.js. */
window.SIM = (function () {
  "use strict";
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function mount(host) {
    host.dataset.sm = "1";
    const S = (window.SIMS || {})[host.dataset.sim];
    if (!S) { host.remove(); return; }
    const still = reduce();
    host.innerHTML = `<div class="sm-card">
      <div class="sm-head"><span class="sm-tag">Simulation</span><h3 class="sm-title">${esc(S.title)}</h3><p class="sm-sub">${esc(S.sub || "")}</p></div>
      <div class="sm-stage"><div class="sm-actors">${S.actors.map((a, i) => `<div class="sm-actor" data-a="${i}"><span class="sm-box">${esc(a)}</span><span class="sm-st"></span></div>`).join("")}</div><div class="sm-lane"></div></div>
      <div class="sm-note" aria-live="polite"><b class="sm-n"></b><span class="sm-text">Press Play to start, or step through with Next.</span></div>
      <div class="sm-bar"><button class="btn sm sm-play">${still ? "Start" : "Play"}</button><button class="btn ghost sm" data-s="back" aria-label="Previous step">Back</button><button class="btn ghost sm" data-s="next" aria-label="Next step">Next</button><button class="btn ghost sm" data-s="restart">Restart</button>
        <label class="sm-speed">Speed <select><option value="1.4">slow</option><option value="1" selected>normal</option><option value="0.65">fast</option></select></label></div>
      <div class="sm-seg">${S.steps.map(() => "<i></i>").join("")}</div>
      <ol class="sm-steps">${S.steps.map((s, i) => `<li data-i="${i}"><b>${esc(s.msg)}</b> <span class="muted">${esc(S.actors[s.from])}${s.to !== s.from ? " to " + esc(S.actors[s.to]) : ""}</span></li>`).join("")}</ol>
      ${S.check ? `<div class="sm-check" hidden><p><b>Check:</b> ${esc(S.check[0])}</p><div class="sm-opts">${S.check[1].map((o, i) => `<button class="sm-opt" data-o="${i}">${esc(o)}</button>`).join("")}</div><p class="sm-fb"></p></div>` : ""}
    </div>`;
    const stage = host.querySelector(".sm-stage"), lane = host.querySelector(".sm-lane");
    const actors = [...host.querySelectorAll(".sm-actor")], items = [...host.querySelectorAll(".sm-steps li")], segs = [...host.querySelectorAll(".sm-seg i")];
    const note = host.querySelector(".sm-text"), num = host.querySelector(".sm-n"), playBtn = host.querySelector(".sm-play"), speed = host.querySelector(".sm-speed select");
    const check = host.querySelector(".sm-check");
    let i = -1, playing = false, timer = null, anim = null;

    const centre = (k) => { const a = actors[k].querySelector(".sm-box").getBoundingClientRect(), s = stage.getBoundingClientRect(); return a.left - s.left + a.width / 2; };
    function stateAt(k) {
      const st = {};
      for (let j = 0; j <= k; j++) Object.assign(st, S.steps[j].state || {});
      actors.forEach((a, x) => { a.querySelector(".sm-st").textContent = st[x] || ""; });
    }
    function draw(k, animate) {
      const s = S.steps[k];
      items.forEach((li, j) => { li.classList.toggle("now", j === k); li.classList.toggle("done", j < k); });
      segs.forEach((g, j) => g.classList.toggle("on", j <= k));
      actors.forEach((a, x) => a.classList.toggle("act", x === s.from || x === s.to));
      num.textContent = `Step ${k + 1} of ${S.steps.length}`;
      note.textContent = s.note;
      stateAt(k);
      lane.textContent = "";
      const pill = document.createElement("span");
      pill.className = "sm-msg" + (s.bad ? " bad" : "") + (s.from === s.to ? " self" : "");
      pill.textContent = s.msg;
      lane.appendChild(pill);
      const x1 = centre(s.from), x2 = centre(s.to), w = pill.offsetWidth;
      const place = (x) => `translateX(${Math.max(0, Math.min(stage.clientWidth - w, x - w / 2))}px)`;
      if (anim) anim.cancel();
      if (s.from === s.to || !animate || still) { pill.style.transform = place(s.bad ? (x1 + x2) / 2 : x2); if (s.bad) pill.classList.add("stopped"); return; }
      const dur = 900 * (+speed.value);
      const end = s.bad ? (x1 + x2) / 2 : x2;
      anim = pill.animate([{ transform: place(x1), opacity: 0.2 }, { transform: place(x1), opacity: 1, offset: 0.12 }, { transform: place(end), opacity: 1 }], { duration: dur, easing: "cubic-bezier(.45,0,.2,1)", fill: "forwards" });
      if (s.bad) anim.onfinish = () => pill.classList.add("stopped");
    }
    function go(k, animate) {
      clearTimeout(timer);
      if (k >= S.steps.length) { setPlaying(false); if (check) { check.hidden = false; } return; }
      i = Math.max(0, k); draw(i, animate !== false);
      if (playing) timer = setTimeout(() => { if (host.isConnected) go(i + 1); }, (1500 + S.steps[i].note.length * 22) * (+speed.value));
    }
    function setPlaying(p) { playing = p; playBtn.textContent = p ? "Pause" : (i >= S.steps.length - 1 ? "Replay" : "Play"); if (!p) clearTimeout(timer); }
    playBtn.onclick = () => {
      if (playing) { setPlaying(false); return; }
      if (still) { go(i + 1, false); playBtn.textContent = "Next step"; return; }
      setPlaying(true); go(i >= S.steps.length - 1 ? 0 : i + 1);
    };
    host.querySelector(".sm-bar").addEventListener("click", (e) => {
      const b = e.target.closest("[data-s]"); if (!b) return;
      setPlaying(false);
      if (b.dataset.s === "next") go(i + 1);
      else if (b.dataset.s === "back") go(Math.max(0, i - 1));
      else { if (check) check.hidden = true; go(0); }
    });
    host.querySelector(".sm-steps").addEventListener("click", (e) => { const li = e.target.closest("li"); if (li) { setPlaying(false); go(+li.dataset.i); } });
    if (check) check.addEventListener("click", (e) => {
      const b = e.target.closest(".sm-opt"); if (!b || check.classList.contains("answered")) return;
      const ok = +b.dataset.o === S.check[2]; check.classList.add("answered");
      check.querySelectorAll(".sm-opt").forEach((x) => { x.disabled = true; if (+x.dataset.o === S.check[2]) x.classList.add("right"); });
      if (!ok) b.classList.add("wrong");
      check.querySelector(".sm-fb").textContent = ok ? "Right." : "Not quite: the highlighted answer is correct. Step through again to see why.";
    });
    window.addEventListener("resize", () => { if (host.isConnected && i >= 0) draw(i, false); });
  }
  function enhance(root) { if (root) root.querySelectorAll(".sim:not([data-sm])").forEach(mount); }
  return { enhance };
})();
