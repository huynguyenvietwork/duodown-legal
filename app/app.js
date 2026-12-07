(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;
  document.documentElement.classList.add('js');

  // Scroll fade-ins
  var items = document.querySelectorAll('.reveal');
  if (reduce || !hasIO) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  // Preview video: load only when near the viewport; never autoplay with reduced motion
  var v = document.querySelector('video[data-src]');
  if (!v) return;
  function load() {
    if (!v.src) { v.src = v.getAttribute('data-src'); }
  }
  if (reduce) {
    v.setAttribute('controls', '');
    v.addEventListener('play', load, { once: true });
    load();
    return;
  }
  if (!hasIO) { load(); v.play().catch(function () {}); return; }
  var vo = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { load(); var p = v.play(); if (p) p.catch(function () {}); }
      else { v.pause(); }
    });
  }, { threshold: 0.25 });
  vo.observe(v);
})();
