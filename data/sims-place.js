/* Loaded after every data/sims*.js file and after all lessons and courses.
   1. Unpacks the compact format used by data/sims-*.js:
      { t: title, s: sub, a: [actors], st: [[from, to, msg, note, state?, bad?], ...], c: [q, opts, correct], p: "course/module" or ["course/module", ...] }
   2. Inserts every simulation into its modules and lessons, before part 2 ("Go deeper"), or at the end. */
(function () {
  const S = window.SIMS = window.SIMS || {};
  Object.keys(S).forEach((id) => {
    const x = S[id];
    if (x.a) {
      S[id] = { title: x.t, sub: x.s || "", actors: x.a,
        steps: x.st.map((r) => Array.isArray(r) ? { from: r[0], to: r[1], msg: r[2], note: r[3], state: r[4] || undefined, bad: !!r[5] } : r),
        check: x.c, place: (Array.isArray(x.p) ? x.p : [x.p]).map((w) => (/^\d+-\d+$/.test(w) ? ["lesson", w] : ["module", w])) };
    }
  });
  Object.entries(S).forEach(([id, sim]) => (sim.place || []).forEach(([kind, where]) => {
    let blocks = null;
    if (kind === "lesson") blocks = (window.LESSONS || {})[where];
    else { const [cid, mid] = where.split("/"); const c = (window.COURSES || []).find((y) => y.id === cid); const m = c && c.modules.find((y) => y.id === mid); blocks = m && m.blocks; }
    if (!Array.isArray(blocks) || blocks.some((b) => b[0] === "sim" && b[1] === id)) return;
    const at = blocks.findIndex((b) => b[0] === "part" && b[1] === "2");
    blocks.splice(at < 0 ? blocks.length : at, 0, ["h", "Simulation: " + sim.title], ["sim", id]);
  }));
})();
