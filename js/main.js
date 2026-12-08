(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var top = document.getElementById('top');
  function onScroll() { top.classList.toggle('solid', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // revelar ao rolar
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el, i) { el.style.transitionDelay = (i % 3) * 90 + 'ms'; io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // links do Mercado Livre: botão sem link ainda fica como "em breve"
  document.querySelectorAll('a[data-ml]').forEach(function (a) {
    var href = a.getAttribute('href');
    if (!href || href === '#') {
      a.classList.add('soon');
      a.textContent = 'Em breve no Mercado Livre';
      a.addEventListener('click', function (e) { e.preventDefault(); });
    } else {
      a.target = '_blank';
      a.rel = 'noopener';
    }
  });
  // carrossel: setas, avanço automático lento e pausa ao interagir
  var track = document.querySelector('.car-track');
  if (track) {
    var step = function () { var c = track.querySelector('.car-card'); return c ? c.getBoundingClientRect().width + 16 : 240; };
    var go = function (d) {
      var max = track.scrollWidth - track.clientWidth;
      if (d > 0 && track.scrollLeft >= max - 4) track.scrollTo({ left: 0, behavior: reduce ? 'auto' : 'smooth' });
      else if (d < 0 && track.scrollLeft <= 4) track.scrollTo({ left: max, behavior: reduce ? 'auto' : 'smooth' });
      else track.scrollBy({ left: d * step(), behavior: reduce ? 'auto' : 'smooth' });
    };
    document.getElementById('car-next').addEventListener('click', function () { go(1); stop(); });
    document.getElementById('car-prev').addEventListener('click', function () { go(-1); stop(); });
    var timer = null;
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    if (!reduce) {
      timer = setInterval(function () { go(1); }, 4500);
      ['pointerdown', 'touchstart', 'focusin', 'mouseenter'].forEach(function (ev) { track.addEventListener(ev, stop, { passive: true }); });
    }
  }
})();
