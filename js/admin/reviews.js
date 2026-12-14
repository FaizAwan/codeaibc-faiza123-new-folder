/* Reviews moderation: approve / reject / delete. */
(function () {
  'use strict';
  var A = window.ADMIN;
  A.section({
    id: 'reviews', title: 'Reviews', icon: 'star', group: 'Content',
    mount: function (el) {
      var st = '';
      el.innerHTML = '<div class="toolbar"><select id="rSt" aria-label="Filter reviews"><option value="">All reviews</option><option value="pending">Pending</option><option value="approved">Approved</option><option value="rejected">Rejected</option></select></div>' +
        '<div class="table-wrap"><table class="a-table"><thead><tr><th>Customer</th><th>Product</th><th>Rating</th><th>Review</th><th>Status</th><th></th></tr></thead><tbody id="rRows"></tbody></table></div>';
      el.querySelector('#rSt').addEventListener('change', function () { st = this.value; paint(); });

      function paint() {
        var body = el.querySelector('#rRows');
        var all = DB2.reviews().filter(function (r) { return !st || r.status === st; });
        body.innerHTML = all.map(function (r) {
          var p = DB.products().filter(function (x) { return x.id === r.productId; })[0];
          return '<tr><td><strong>' + A.esc(r.name) + '</strong><br><small>' + A.fmtDate(r.date) + '</small></td>' +
            '<td>' + A.esc(p ? p.name : '—') + '</td>' +
            '<td><span class="stars">' + '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating) + '</span></td>' +
            '<td style="max-width:260px">' + A.esc(r.text) + '</td>' +
            '<td><span class="badge ' + r.status + '">' + r.status + '</span></td>' +
            '<td style="white-space:nowrap">' +
            (r.status !== 'approved' ? '<button class="btn ghost sm" data-ok="' + r.id + '">Approve</button> ' : '') +
            (r.status !== 'rejected' ? '<button class="btn ghost sm" data-no="' + r.id + '">Reject</button> ' : '') +
            '<button class="btn danger sm" data-del="' + r.id + '">Delete</button></td></tr>';
        }).join('') || '<tr><td colspan="6">' + A.empty('star', 'No reviews here.') + '</td></tr>';
        [['data-ok', 'approved'], ['data-no', 'rejected']].forEach(function (pair) {
          body.querySelectorAll('[' + pair[0] + ']').forEach(function (b) {
            b.onclick = function () {
              var list = DB2.reviews();
              list.forEach(function (r) { if (r.id === b.getAttribute(pair[0])) r.status = pair[1]; });
              DB2.saveReviews(list); A.toast('Review ' + pair[1]); paint();
            };
          });
        });
        body.querySelectorAll('[data-del]').forEach(function (b) {
          b.onclick = function () {
            A.confirm('Delete this review?', function () {
              DB2.saveReviews(DB2.reviews().filter(function (r) { return r.id !== b.dataset.del; }));
              A.toast('Review deleted'); paint();
            });
          };
        });
      }
      paint();
    }
  });
})();