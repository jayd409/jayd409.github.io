// Chart viewer for project pages: click a chart to enlarge it; arrow keys or buttons move between charts.
(function () {
  var items = Array.prototype.slice.call(document.querySelectorAll('.g-item'));
  var lb = document.getElementById('lb');
  if (!lb || !items.length) return;
  var img = document.getElementById('lb-img');
  var cap = document.getElementById('lb-cap');
  var idx = 0;

  function show(i) {
    idx = (i + items.length) % items.length;
    var src = items[idx].querySelector('img');
    img.src = src.getAttribute('src');
    img.alt = src.alt;
    cap.textContent = items[idx].querySelector('figcaption').textContent;
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function hide() { lb.hidden = true; document.body.style.overflow = ''; }

  document.querySelectorAll('[data-zoom]').forEach(function (el) {
    el.addEventListener('click', function () { show(parseInt(el.getAttribute('data-zoom'), 10)); });
  });
  lb.querySelector('.lb-close').addEventListener('click', hide);
  lb.querySelector('.lb-prev').addEventListener('click', function (e) { e.stopPropagation(); show(idx - 1); });
  lb.querySelector('.lb-next').addEventListener('click', function (e) { e.stopPropagation(); show(idx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) hide(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') hide();
    else if (e.key === 'ArrowLeft') show(idx - 1);
    else if (e.key === 'ArrowRight') show(idx + 1);
  });
})();
