/* ============================================================
   Maison Haya — global boot: header/footer, contact, newsletter,
   reveal-on-scroll, favicon fix
   ============================================================ */
(function () {
  "use strict";

  function fixFavicon() {
    /* Some saved pages carry a malformed inline data: favicon; replace it with a clean one. */
    var links = document.querySelectorAll('link[rel="icon"]');
    var svg = "data:image/svg+xml," + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
      '<rect width="64" height="64" rx="14" fill="%23221f1c"/>' +
      '<text x="32" y="42" font-family="Georgia,serif" font-size="30" fill="%23e8ddc9" text-anchor="middle">MH</text></svg>'
    );
    Array.prototype.forEach.call(links, function (l) {
      if (!l.getAttribute("href") || l.getAttribute("href").indexOf("data:image/svg+xml") === 0) {
        l.setAttribute("href", svg);
      }
    });
    if (!links.length) {
      var l = document.createElement("link");
      l.rel = "icon";
      l.href = svg;
      document.head.appendChild(l);
    }
  }

  function initContact() {
    var form = $("#contact-form");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      window.Store.addMessage({
        name: $("#ct-name").value.trim(),
        email: $("#ct-email").value.trim(),
        message: $("#ct-msg").value.trim()
      });
      form.reset();
      var ok = $("#contact-ok");
      if (ok) { ok.hidden = false; ok.textContent = "Shukran — your message has reached our studio."; }
      window.UI.toast("Message sent", "success");
    });
  }

  function initNewsletter() {
    var form = $("#newsletter-form");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = form.querySelector('input[type="email"]');
      if (!input || !input.value.trim() || !form.reportValidity()) return;
      window.Store.addSubscriber(input.value.trim());
      form.reset();
      window.UI.toast("You are on the list — welcome", "success");
    });
  }

  function boot() {
    fixFavicon();

    /* Header / footer are rendered by UI.init() if the placeholders exist. */
    if (window.UI && typeof window.UI.init === "function") window.UI.init();

    initContact();
    initNewsletter();

    /* Footer year */
    var y = $("#footer-year");
    if (y) y.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  window.App = { boot: boot };
})();