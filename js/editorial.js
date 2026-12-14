/* ============================================================
   Maison Haya — editorial: blog list, post page, lookbook pages
   ============================================================ */
(function () {
  "use strict";

  var $ = function (sel) { return document.querySelector(sel); };

  function postCard(post) {
    var art = window.Data.art("post-" + post.slug);
    return (
      '<article class="card card--post" data-enter>' +
        '<a class="card-media" href="post.html?slug=' + encodeURIComponent(post.slug) + '" tabindex="-1" aria-hidden="true">' +
          '<img src="' + art + '" alt="" width="640" height="420" loading="lazy">' +
        "</a>" +
        '<div class="card-body">' +
          '<p class="eyebrow">' + window.UI.esc(post.tag) + " · " + window.UI.esc(post.date) + "</p>" +
          '<h3 class="h3"><a class="card-link" href="post.html?slug=' + encodeURIComponent(post.slug) + '">' +
            window.UI.esc(post.title) + "</a></h3>" +
          '<p class="muted">' + window.UI.esc(post.excerpt) + "</p>" +
          '<a class="link" href="post.html?slug=' + encodeURIComponent(post.slug) + '">Read the story</a>' +
        "</div>" +
      "</article>"
    );
  }

  /* ---------- blog listing ---------- */
  function initBlog() {
    var grid = $("#blog-grid");
    if (!grid) return;
    var tagWrap = $("#blog-tags");
    var active = "all";

    function paint() {
      var posts = window.Store.posts();
      var list = active === "all" ? posts : posts.filter(function (p) { return p.tag === active; });
      grid.innerHTML = list.length
        ? list.map(postCard).join("")
        : '<div class="empty-state"><h3>No stories here yet</h3><p>Check back soon.</p></div>';
      window.UI.observe(grid);
    }

    if (tagWrap) {
      var tags = ["all"].concat(window.Store.posts().map(function (p) { return p.tag; })
        .filter(function (t, i, a) { return a.indexOf(t) === i; }));
      tagWrap.innerHTML = tags.map(function (t) {
        return '<button type="button" class="chip' + (t === "all" ? " is-active" : "") +
          '" data-tag="' + window.UI.esc(t) + '">' + window.UI.esc(t) + "</button>";
      }).join("");
      tagWrap.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-tag]");
        if (!btn) return;
        active = btn.getAttribute("data-tag");
        Array.prototype.forEach.call(tagWrap.querySelectorAll(".chip"), function (c) {
          c.classList.toggle("is-active", c === btn);
        });
        paint();
      });
    }
    paint();
  }

  /* ---------- single post ---------- */
  function initPost() {
    var root = $("#post-root");
    if (!root) return;
    var slug = new URLSearchParams(location.search).get("slug");
    var posts = window.Store.posts();
    var p = posts.filter(function (x) { return x.slug === slug; })[0] || posts[0];
    if (!p) {
      root.innerHTML = '<div class="empty-state"><h3>Story not found</h3>' +
        '<p><a class="link" href="blog.html">Back to the journal</a></p></div>';
      return;
    }
    document.title = p.title + " — Maison Haya";
    root.innerHTML =
      '<article class="post">' +
        '<p class="eyebrow">' + window.UI.esc(p.tag) + " · " + window.UI.esc(p.date) + "</p>" +
        "<h1>" + window.UI.esc(p.title) + "</h1>" +
        '<img class="post-hero" src="' + window.Data.art("post-" + p.slug) + '" alt="" width="1200" height="640">' +
        '<div class="post-body">' + p.body.map(function (par) { return "<p>" + window.UI.esc(par) + "</p>"; }).join("") + "</div>" +
      "</article>" +
      '<section class="section"><h2 class="h2">More from the journal</h2><div class="grid grid--3" id="post-more"></div></section>';

    var more = $("#post-more");
    more.innerHTML = posts.filter(function (x) { return x.slug !== p.slug; }).slice(0, 3).map(postCard).join("");
    window.UI.observe(more);
  }

  /* ---------- lookbook-style pages (hijab styles, abayas, outfits) ---------- */
  function initLookbook() {
    var grid = $("#lookbook-grid");
    if (!grid) return;
    var page = document.body.getAttribute("data-lookbook") || "hijab";
    var looks = window.Data.looks ? window.Data.looks(page) : [];
    if (!looks.length) {
      grid.innerHTML = '<div class="empty-state"><h3>Editorial coming soon</h3><p>Our stylists are shooting the next looks.</p></div>';
      return;
    }
    grid.innerHTML = looks.map(function (look, i) {
      return (
        '<figure class="look' + (i % 3 === 1 ? " look--tall" : "") + '" data-enter>' +
          '<img src="' + window.Data.art(look.key) + '" alt="' + window.UI.esc(look.title) + '" width="600" height="' +
            (i % 3 === 1 ? "840" : "600") + '" loading="lazy">' +
          "<figcaption><strong>" + window.UI.esc(look.title) + "</strong><span>" + window.UI.esc(look.note) + "</span></figcaption>" +
        "</figure>"
      );
    }).join("");
    window.UI.observe(grid);
  }

  document.addEventListener("DOMContentLoaded", function () {
    initBlog();
    initPost();
    initLookbook();
  });

  window.Editorial = { initBlog: initBlog, initPost: initPost, initLookbook: initLookbook };
})();