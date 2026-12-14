/* Admin shell: auth gate, router, shared helpers (A.*). */
(function () {
  'use strict';
  var A = window.ADMIN = window.ADMIN || {};
  A.sections = [];               /* filled by modules: A.section({id,title,icon,mount}) */
  A.section = function (def) { A.sections.push(def); };

  /* ---------- helpers ---------- */
  A.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  A.money = function (n) {
    var s = (window.DB2 && DB2.settings().symbol) || '$';
    return s + Number(n || 0).toFixed(2);
  };
  A.fmtDate = function (t) {
    return new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  };
  A.toast = function (msg, isErr) {
    var t = document.createElement('div');
    t.className = 'a-toast' + (isErr ? ' err' : '');
    t.textContent = msg;
    document.body.appendChild(t);
    requestAnimationFrame(function () { t.classList.add('on'); });
    setTimeout(function () { t.classList.remove('on'); setTimeout(function () { t.remove(); }, 300); }, 2600);
  };
  A.icons = function () { if (window.lucide) lucide.createIcons(); };

  A.modal = function (title, bodyHTML) {
    var bg = document.createElement('div');
    bg.className = 'a-modal-bg';
    bg.innerHTML = '<div class="a-modal" role="dialog" aria-modal="true" aria-label="' + A.esc(title) + '">' +
      '<h3>' + A.esc(title) + '</h3><div class="a-modal-body">' + bodyHTML + '</div></div>';
    document.body.appendChild(bg);
    bg.addEventListener('click', function (e) { if (e.target === bg) bg.remove(); });
    return bg;
  };
  A.confirm = function (msg, onYes) {
    var bg = A.modal('Please confirm', '<p>' + A.esc(msg) + '</p>' +
      '<div class="actions"><button class="btn ghost" data-no>Cancel</button>' +
      '<button class="btn danger" data-yes>Yes, continue</button></div>');
    bg.querySelector('[data-no]').onclick = function () { bg.remove(); };
    bg.querySelector('[data-yes]').onclick = function () { bg.remove(); onYes(); };
  };
  A.field = function (label, id, type, val, extra) {
    return '<div class="field"><label for="' + id + '">' + A.esc(label) + '</label>' +
      '<input id="' + id + '" type="' + (type || 'text') + '" value="' + A.esc(val == null ? '' : val) + '" ' + (extra || '') + '></div>';
  };
  A.textarea = function (label, id, val) {
    return '<div class="field"><label for="' + id + '">' + A.esc(label) + '</label>' +
      '<textarea id="' + id + '">' + A.esc(val == null ? '' : val) + '</textarea></div>';
  };

  /* image picker: file input -> resized dataURL (max 640px, JPEG q0.82) */
  A.pickImage = function (onPicked) {
    var inp = document.createElement('input');
    inp.type = 'file'; inp.accept = 'image/*';
    inp.onchange = function () {
      var f = inp.files[0]; if (!f) return;
      if (f.size > 8 * 1024 * 1024) { A.toast('Image too large (max 8 MB)', true); return; }
      var r = new FileReader();
      r.onload = function () {
        var img = new Image();
        img.onload = function () {
          var sc = Math.min(1, 640 / Math.max(img.width, img.height));
          var cv = document.createElement('canvas');
          cv.width = Math.round(img.width * sc); cv.height = Math.round(img.height * sc);
          cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
          onPicked(cv.toDataURL('image/jpeg', 0.82));
        };
        img.onerror = function () { A.toast('Could not read that image', true); };
        img.src = r.result;
      };
      r.readAsDataURL(f);
    };
    inp.click();
  };
  A.thumbOr = function (src, alt) {
    return src ? '<img class="thumb" src="' + A.esc(src) + '" alt="' + A.esc(alt) + '" width="44" height="44">' :
      '<span class="thumb" role="img" aria-label="' + A.esc(alt) + '"></span>';
  };

  /* pagination: returns {page, per, slice(rows), bar(el, total, go)} */
  A.pager = function (per) {
    var state = { page: 1, per: per || 8 };
    state.slice = function (rows) {
      if ((state.page - 1) * state.per >= rows.length) state.page = 1;
      return rows.slice((state.page - 1) * state.per, state.page * state.per);
    };
    state.bar = function (el, total, go) {
      var pages = Math.max(1, Math.ceil(total / state.per));
      el.innerHTML = 'Page ' + state.page + ' / ' + pages + ' · ' + total + ' records ' +
        '<button class="btn ghost sm" data-p="prev"' + (state.page <= 1 ? ' disabled' : '') + '>‹</button>' +
        '<button class="btn ghost sm" data-p="next"' + (state.page >= pages ? ' disabled' : '') + '>›</button>';
      el.querySelectorAll('[data-p]').forEach(function (b) {
        b.onclick = function () {
          if (b.dataset.p === 'prev' && state.page > 1) state.page--;
          if (b.dataset.p === 'next' && state.page < pages) state.page++;
          go();
        };
      });
    };
    return state;
  };

  A.csv = function (filename, rows) {
    if (!rows.length) { A.toast('Nothing to export', true); return; }
    var head = Object.keys(rows[0]);
    var body = rows.map(function (r) {
      return head.map(function (h) {
        var v = r[h] == null ? '' : String(r[h]);
        return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
      }).join(',');
    });
    var blob = new Blob([[head.join(',')].concat(body).join('\n')], { type: 'text/csv' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = filename; a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 500);
  };
  A.empty = function (icon, msg) {
    return '<div class="empty"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke="currentColor"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg><p>' + A.esc(msg) + '</p></div>';
  };

  /* ---------- auth gate + router ---------- */
  var active = null, charts = [];

  function requireAdmin() {
    var u = DB.current();
    return u && u.role === 'admin' ? u : null;
  }

  function buildNav() {
    var nav = document.getElementById('adminNav');
    var groups = { 'Overview': [], 'Catalogue': [], 'Sales': [], 'People': [], 'Content': [], 'System': [] };
    A.sections.forEach(function (s) { (groups[s.group] || groups.System).push(s); });
    var html = '';
    Object.keys(groups).forEach(function (g) {
      if (!groups[g].length) return;
      html += '<div class="group">' + g + '</div>';
      groups[g].forEach(function (s) {
        html += '<button data-sec="' + s.id + '"><i data-lucide="' + s.icon + '"></i>' + A.esc(s.title) + '</button>';
      });
    });
    nav.innerHTML = html;
    nav.querySelectorAll('[data-sec]').forEach(function (b) {
      b.onclick = function () { go(b.dataset.sec); document.getElementById('adminShell').classList.remove('open'); };
    });
    A.icons();
  }

  function go(id) {
    var def = A.sections.filter(function (s) { return s.id === id; })[0] || A.sections[0];
    document.querySelectorAll('#adminNav [data-sec]').forEach(function (b) {
      b.classList.toggle('on', b.dataset.sec === def.id);
    });
    document.getElementById('secTitle').textContent = def.title;
    var c = document.getElementById('adminContent');
    charts.forEach(function (ch) { try { ch.destroy(); } catch (e) {} });
    charts = [];
    c.innerHTML = '<div class="skeleton" style="width:40%"></div><div class="skeleton" style="width:90%"></div><div class="skeleton" style="width:70%"></div>';
    setTimeout(function () {                 /* brief loading state, then real render */
      c.innerHTML = '';
      def.mount(c, function (chart) { charts.push(chart); });
      A.icons();
    }, 220);
    active = def.id;
  }
  A.go = go;
  A.chart = function (ctx, cfg) { return new Chart(ctx, cfg); };

  function paintUser(u) {
    document.getElementById('userName').textContent = u.name;
    document.getElementById('userEmail').textContent = u.email + ' · ' + u.role;
    document.getElementById('userAvatar').textContent = (u.name[0] || 'A').toUpperCase();
  }

  function showShell(u) {
    document.getElementById('adminLogin').style.display = 'none';
    document.getElementById('adminShell').classList.add('on');
    paintUser(u);
    buildNav();
    go(active || 'dashboard');
  }

  function showLogin() {
    document.getElementById('adminShell').classList.remove('on');
    document.getElementById('adminLogin').style.display = 'grid';
  }

  A.boot = function () {
    /* login */
    document.getElementById('loginForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var email = document.getElementById('aEmail').value.trim();
      var pass = document.getElementById('aPass').value;
      var err = document.getElementById('loginErr');
      if (!email || !pass) { err.textContent = 'Please enter your email and password.'; err.hidden = false; return; }
      var u = DB.login(email, pass);
      if (!u || u.role !== 'admin') {
        err.textContent = u ? 'This account does not have admin access.' : 'Invalid email or password.';
        err.hidden = false; return;
      }
      err.hidden = true; showShell(u); A.toast('Welcome back, ' + u.name);
    });
    var cur = requireAdmin();
    if (cur) showShell(cur); else showLogin();

    /* user menu */
    var pop = document.getElementById('userPop');
    document.getElementById('userBtn').onclick = function (e) { e.stopPropagation(); pop.classList.toggle('on'); };
    document.addEventListener('click', function () { pop.classList.remove('on'); });
    document.getElementById('btnLogout').onclick = function () { DB.logout(); showLogin(); A.toast('Logged out'); };
    document.getElementById('btnResetPass').onclick = function () {
      var bg = A.modal('Change password',
        A.field('Current password', 'cp0', 'password', '') +
        A.field('New password (min 6 chars)', 'cp1', 'password', '') +
        '<div class="actions"><button class="btn ghost" data-x>Cancel</button><button class="btn gold" data-ok>Save</button></div>');
      bg.querySelector('[data-x]').onclick = function () { bg.remove(); };
      bg.querySelector('[data-ok]').onclick = function () {
        var curP = bg.querySelector('#cp0').value, newP = bg.querySelector('#cp1').value;
        var list = DB.users(), me = DB.current();
        var u = list.filter(function (x) { return x.id === me.id; })[0];
        if (!u || u.pass !== DB.hash(curP)) { A.toast('Current password is wrong', true); return; }
        if (newP.length < 6) { A.toast('New password must be at least 6 characters', true); return; }
        u.pass = DB.hash(newP); DB.saveUsers(list); bg.remove(); A.toast('Password updated');
      };
    };
    document.getElementById('burger').onclick = function () {
      document.getElementById('adminShell').classList.toggle('open');
    };
  };
})();