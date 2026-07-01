/* project-fx.js — carousel + logo behavior for the template-only project pages.
   No build step, no logic class: scans the static DOM and wires everything up,
   so all on-page text stays directly editable in the visual editor. */
(function () {
  function initCarousel(c) {
    if (c.__pfInit) return; c.__pfInit = true;
    var track = c.querySelector('[data-track]');
    if (!track) return;
    var n = track.children.length;
    var scope = c.closest('section') || c.parentElement || c;
    var dotsWrap = c.querySelector('[data-dots]') || scope.querySelector('[data-dots]');
    var counter = c.querySelector('[data-counter]');
    var idx = 0;
    var dots = [];
    if (dotsWrap) {
      dotsWrap.innerHTML = '';
      for (var i = 0; i < n; i++) {
        var b = document.createElement('button');
        b.setAttribute('aria-label', 'Go to image');
        b.style.cssText = 'height:8px;border:0;border-radius:100px;cursor:pointer;padding:0;transition:width .3s,background .3s;width:8px;background:#2D6C5E;';
        (function (j) { b.addEventListener('click', function () { go(j); }); })(i);
        dotsWrap.appendChild(b); dots.push(b);
      }
    }
    function render() {
      track.style.transform = 'translateX(' + (idx * -100) + '%)';
      if (counter) counter.textContent = (idx + 1) + ' / ' + n;
      for (var i = 0; i < dots.length; i++) {
        dots[i].style.width = i === idx ? '28px' : '8px';
        dots[i].style.background = i === idx ? '#EC5603' : '#2D6C5E';
      }
    }
    function go(i) { idx = (i + n) % n; render(); }
    var prev = c.querySelector('[data-prev]');
    var next = c.querySelector('[data-next]');
    if (prev) prev.addEventListener('click', function () { go(idx - 1); });
    if (next) next.addEventListener('click', function () { go(idx + 1); });
    render();
  }
  function initLogo() {
    var logo = document.querySelector('.js-logo');
    if (!logo || logo.__pfInit) return; logo.__pfInit = true;
    var hv = false;
    function ap() { logo.style.opacity = hv ? '1' : ((window.scrollY || 0) > 10 ? '0.5' : '1'); }
    window.addEventListener('scroll', ap, { passive: true });
    logo.addEventListener('mouseenter', function () { hv = true; ap(); });
    logo.addEventListener('mouseleave', function () { hv = false; ap(); });
    ap();
  }
  function scan() {
    var cs = document.querySelectorAll('[data-carousel]');
    for (var i = 0; i < cs.length; i++) initCarousel(cs[i]);
    initLogo();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan);
  scan();
  try { new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
})();
