/* Hören: listening practice with German IT hotline calls (data/hoeren.js).
   The device's speech engine reads the dialogue (two voices if the device has them, otherwise two pitches).
   The transcript stays hidden until the questions are answered. Score is saved as S.quiz["hr-<id>"]. */
window.HOEREN_APP = function (api) {
  "use strict";
  const { esc, ICON, MOTION, save } = api;
  const st = api.state;
  const D = window.HOEREN || [];
  const byId = (id) => D.find((d) => d.id === id);
  const key = (d) => "hr-" + d.id;

  /* ---------- speech ---------- */
  const can = "speechSynthesis" in window;
  function germanVoices() { return can ? speechSynthesis.getVoices().filter((v) => v.lang && v.lang.toLowerCase().startsWith("de")) : []; }
  let run = 0;
  function stop() { run++; if (can) speechSynthesis.cancel(); }
  function sayLine(text, speakerIndex, rate) {
    return new Promise((res) => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "de-DE"; u.rate = rate;
      const vs = germanVoices();
      if (vs.length > 1) u.voice = vs[speakerIndex % vs.length];
      else { if (vs[0]) u.voice = vs[0]; u.pitch = speakerIndex === 0 ? 1.0 : 0.75; }
      u.onend = u.onerror = () => res();
      speechSynthesis.speak(u);
    });
  }
  async function play(d, rate, onLine) {
    if (!can) return;
    stop(); const my = run;
    const speakers = [...new Set(d.lines.map((l) => l[0]))];
    for (let i = 0; i < d.lines.length; i++) {
      if (my !== run) return;
      onLine(i);
      await sayLine(d.lines[i][1], speakers.indexOf(d.lines[i][0]), rate);
      await new Promise((r) => setTimeout(r, 350));
    }
    if (my === run) onLine(-1);
  }
  window.addEventListener("hashchange", stop);

  const views = {};
  views.hoeren = function () {
    const S = st();
    const lv = ["A2", "B1", "B2"];
    return `<p class="kicker"><a href="#/german">Deutsch</a></p><h1 class="page-title">Hören: Anrufe beim IT-Support</h1>
      <p class="muted lead-p">Real situations on a German IT hotline. Listen first without reading, answer the questions, then read the transcript and the key words. ${can ? "" : "<b>This browser cannot read aloud; you can still read the dialogues.</b>"}</p>
      ${lv.map((l) => { const list = D.filter((d) => d.level === l); if (!list.length) return "";
        return `<div class="sec-h"><h2>${l}</h2><span class="muted small">${list.length} calls</span></div><div class="bento">${list.map((d) => { const sc = S.quiz[key(d)];
          return `<a class="card task wide" href="#/hdlg/${esc(d.id)}"><span class="tic">${ICON(sc === d.qs.length ? "check" : "speaker")}</span><span class="corner">${ICON("arrowRight")}</span><p class="pl-label">${esc(d.level)}${sc != null ? ` · ${sc}/${d.qs.length}` : ""}</p><h3>${esc(d.title)}</h3><p class="muted small" style="margin:0">${esc(d.situation)}</p></a>`; }).join("")}</div>`; }).join("")}`;
  };
  views.hoeren.after = function () { MOTION.stagger(document.querySelectorAll(".bento > .card"), 30); };

  views.hdlg = function (id) {
    const d = byId(id); if (!d) return `<h1>Not found</h1><a href="#/hoeren">Back to Hören</a>`;
    return `<p class="kicker"><a href="#/hoeren">Hören</a> / ${esc(d.level)}</p><h1 class="page-title">${esc(d.title)}</h1>
      <p class="muted lead-p">${esc(d.situation)}</p>
      <section class="card hr-player"><div class="hr-ctrl">
        <button class="btn" id="hrPlay">${ICON("play")} ${can ? "Play the call" : "Speech not available"}</button>
        <button class="btn ghost" id="hrStop">Stop</button>
        <label class="hr-rate">Speed <select id="hrRate"><option value="0.75">slow</option><option value="0.9" selected>normal</option><option value="1.05">fast</option></select></label></div>
        <p class="muted small" id="hrNow">Listen once or twice without reading. Then answer.</p></section>
      <section class="card"><h2>Fragen</h2><ol class="hr-qs">${d.qs.map(([q, opts], i) => `<li data-q="${i}"><p><b>${esc(q)}</b></p><div class="hr-opts">${opts.map((o, j) => `<button class="hr-opt" data-o="${j}">${esc(o)}</button>`).join("")}</div></li>`).join("")}</ol>
        <p class="hr-score" id="hrScore"></p></section>
      <section class="card" id="hrText" hidden><h2>Transkript</h2><div class="hr-lines">${d.lines.map(([who, t], i) => `<p class="hr-line" data-l="${i}"><b>${esc(who)}:</b> ${esc(t)}</p>`).join("")}</div>
        <h3>Wichtige Wörter</h3><ul class="hr-words">${d.words.map(([de, en]) => `<li><b>${esc(de)}</b> <span class="muted">${esc(en)}</span></li>`).join("")}</ul></section>
      <p><button class="btn ghost" id="hrShow">Show the transcript</button> <a class="btn ghost" href="#/hoeren">All calls</a></p>`;
  };
  views.hdlg.after = function (id) {
    const d = byId(id); if (!d) return;
    const S = st(); const answers = {};
    const text = document.getElementById("hrText"), now = document.getElementById("hrNow");
    const mark = (i) => { document.querySelectorAll(".hr-line").forEach((p) => p.classList.toggle("on", +p.dataset.l === i));
      now.textContent = i < 0 ? "Finished. Answer the questions, or play again." : `Line ${i + 1} of ${d.lines.length}: ${d.lines[i][0]}`; };
    document.getElementById("hrPlay").onclick = () => play(d, +document.getElementById("hrRate").value, mark);
    document.getElementById("hrStop").onclick = () => { stop(); now.textContent = "Stopped."; };
    document.getElementById("hrShow").onclick = () => { text.hidden = false; MOTION.page(text); };
    document.querySelectorAll(".hr-qs li").forEach((li) => li.addEventListener("click", (e) => {
      const b = e.target.closest(".hr-opt"); if (!b || li.classList.contains("answered")) return;
      const qi = +li.dataset.q, oi = +b.dataset.o, ok = oi === d.qs[qi][2];
      answers[qi] = ok; li.classList.add("answered");
      li.querySelectorAll(".hr-opt").forEach((x) => { x.disabled = true; if (+x.dataset.o === d.qs[qi][2]) x.classList.add("right"); });
      if (!ok) b.classList.add("wrong");
      (ok ? MOTION.pop : MOTION.shake)(b);
      if (Object.keys(answers).length === d.qs.length) {
        const score = Object.values(answers).filter(Boolean).length;
        S.quiz[key(d)] = Math.max(S.quiz[key(d)] || 0, score); save();
        document.getElementById("hrScore").textContent = `${score} of ${d.qs.length} right. ${score === d.qs.length ? "Sehr gut! Now read the transcript and say the IT lines out loud." : "Read the transcript, then listen again."}`;
        text.hidden = false; MOTION.page(text);
      }
    }));
  };

  return { views, count: D.length };
};
