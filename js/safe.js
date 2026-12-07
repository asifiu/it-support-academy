/* Security layer. Loaded first, before any other script.

   1. Trusted Types (Chrome, Edge and other browsers that support it): the Content Security Policy in index.html
      says `require-trusted-types-for 'script'; trusted-types default`. From then on the browser refuses any
      string written into innerHTML, insertAdjacentHTML or a script URL unless it passes the "default" policy
      below. No other policy may be created, so injected code cannot make its own.
   2. In browsers without Trusted Types, the same check is installed on innerHTML and insertAdjacentHTML.
   3. The app refuses to run inside a frame of another site (clickjacking).

   The app escapes all text with esc() before building HTML, so normal pages never trip the check. If something
   dangerous ever gets through (a bug, a manipulated progress file, an injected string), it is shown as plain
   text instead of being executed, and a warning is written to the console. */
(function () {
  "use strict";

  /* Dangerous only inside a tag: an escaped text can never contain a real "<", so these never match normal text. */
  const BAD = [
    /<\s*(script|iframe|frame|object|embed|base|meta|link|portal)\b/i, // elements that run or load code
    /<[^>]*\son[a-z]+\s*=/i, // inline event handlers: <img onerror=...>
    /<[^>]*=\s*["']?\s*(javascript|vbscript|data:text\/html)\s*:?/i, // script URLs in attributes
    /<[^>]*\ssrcdoc\s*=/i
  ];
  const toText = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let blocked = 0;
  function checkHTML(html) {
    const s = String(html);
    for (const re of BAD) {
      if (re.test(s)) {
        blocked++;
        console.warn("[safe] Blocked unsafe HTML; shown as text instead.", re.source);
        return toText(s);
      }
    }
    return s;
  }
  function checkScriptURL(url) {
    const u = new URL(String(url), document.baseURI);
    if (u.origin !== location.origin) throw new TypeError("[safe] Scripts may only load from this site: " + u.href);
    return u.href;
  }

  if (window.trustedTypes && trustedTypes.createPolicy) {
    trustedTypes.createPolicy("default", {
      createHTML: checkHTML,
      createScriptURL: checkScriptURL,
      createScript: () => { throw new TypeError("[safe] eval-like code is not allowed"); }
    });
  } else {
    // Fallback: wrap the two HTML sinks the app uses.
    const d = Object.getOwnPropertyDescriptor(Element.prototype, "innerHTML");
    if (d && d.set) Object.defineProperty(Element.prototype, "innerHTML", { configurable: false, get: d.get, set(v) { d.set.call(this, checkHTML(v)); } });
    const ins = Element.prototype.insertAdjacentHTML;
    Element.prototype.insertAdjacentHTML = function (pos, html) { return ins.call(this, pos, checkHTML(html)); };
  }

  // Do not run inside another site's frame.
  if (window.top !== window.self) {
    try { window.top.location = window.self.location.href; } catch (e) { document.documentElement.style.display = "none"; }
  }

  window.SAFE = Object.freeze({ checkHTML, toText, blocked: () => blocked });
})();
