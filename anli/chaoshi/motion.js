(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var desktop = window.matchMedia('(min-width:1100px)');

  // 1. 滚动进入：给区块里的主要元素加 .rv，进入视口后加 .in（同一区块内依次出现）
  var groups = document.querySelectorAll('.sec .wrap, .band .wrap, .member .wrap, .ft .wrap');
  groups.forEach(function (g) {
    var wide = window.innerWidth >= 1100; // 手机上商品是横滑的一排，整排一起出现
    var items = g.querySelectorAll('.sec-hd, .flyer-head, .tabs, ' + (wide ? '.pd' : '.rail, .pd-grid .pd') + ', .cat, .deliver, .search, .map, .st-main, .st-mini, .farm h2, .farm p, .facts > div, .farm-img, .member h2, .perk, .mcard, .pcard, .nw, .member .btn, ' +
      '.filters, .board.wide, .stp, .card, .feat, .tier, .callout, .tbl-wrap, .st-item, .job, .form-card, .faq, .tl li, .range, .split .pic, .lede, .wants, .info, .next, .article');
    var i = 0;
    items.forEach(function (el) { if (!wide && el.parentElement.classList.contains('swipe')) el = el.parentElement; /* 手机上横滑的一排整排出现 */
      if (!el.closest('.rv')) { el.classList.add('rv'); el.style.setProperty('--i', (i++ % 8)); } });
  });
  var slip = document.querySelector('.slip'); if (slip) slip.classList.add('rv');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });

  // 2. 数字滚动：.facts b、.perk b、.st-meta 里的数字从 0 滚到目标值
  function countUp(el) {
    var node = el.firstChild; if (!node || node.nodeType !== 3) return;
    var txt = node.nodeValue, m = txt.match(/^[\d.,]+$/); if (!m) return;
    var target = parseFloat(txt.replace(/,/g, '')), dec = (txt.split('.')[1] || '').length, t0 = null;
    if (reduce || !desktop.matches) return;
    function step(t) {
      if (!t0) t0 = t; var k = Math.min(1, (t - t0) / 900), v = target * (1 - Math.pow(1 - k, 3));
      node.nodeValue = dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US');
      if (k < 1) requestAnimationFrame(step); else node.nodeValue = txt;
    }
    requestAnimationFrame(step);
  }
  var io2 = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { countUp(e.target); io2.unobserve(e.target); } });
  }, { threshold: 0.6 });
  document.querySelectorAll('.facts b, .perk b, .mcard .pts b').forEach(function (el) { io2.observe(el); });

  // 手机用原顶栏自然吸顶。电脑滚过首屏一半后显示紧凑导航。
  var top = document.querySelector('header.bar .top');
  if (top) {
    var hero = document.querySelector('.hero, .page-hero');
    var stick;
    function updateDesktopHeader() {
      var shown = window.scrollY > (hero ? hero.offsetTop + hero.offsetHeight * 0.5 : 120);
      stick.classList.toggle('on', shown);
      stick.inert = !shown;
    }
    function matchHeader() {
      if (desktop.matches) {
        if (stick) return;
        stick = document.createElement('div');
        stick.className = 'stick';
        var wrap = document.createElement('div');
        wrap.className = 'wrap';
        wrap.appendChild(top.cloneNode(true));
        stick.appendChild(wrap);
        document.body.appendChild(stick);
        updateDesktopHeader();
        window.addEventListener('scroll', updateDesktopHeader, { passive: true });
      } else if (stick) {
        window.removeEventListener('scroll', updateDesktopHeader);
        stick.remove();
        stick = null;
      }
    }
    desktop.addEventListener('change', matchHeader);
    matchHeader();
  }

  // 3b. 内页：快捷入口里的当前项滚到看得见的位置
  var quick = document.querySelector('.quick'), qon = quick && quick.querySelector('a.on');
  if (qon) quick.scrollLeft = qon.offsetLeft - (quick.clientWidth - qon.offsetWidth) / 2;

  // 4. 视差：首屏的太阳随滚动继续升起；基地照片慢移；火锅图轻微上浮
  if (!reduce && desktop.matches) {
    var farm = document.querySelector('.farm-img'), pot = document.querySelector('.flyer-pot'), sun = document.querySelector('.sun');
    var visible = new Set(), frame = 0;
    function paintParallax() {
      frame = 0;
      if (!desktop.matches) return;
      var y = window.scrollY, vh = window.innerHeight;
      if (visible.has(sun) && y < 900) sun.style.transform = 'translateY(' + (-y * 0.12).toFixed(1) + 'px)';
      if (visible.has(farm)) farm.style.backgroundPositionY = (50 + farm.getBoundingClientRect().top / vh * 14) + '%';
      if (visible.has(pot)) {
        var offset = pot.getBoundingClientRect().top - vh / 2;
        pot.style.transform = 'translateY(' + (offset * -0.06).toFixed(1) + 'px) rotate(' + (offset * 0.006).toFixed(2) + 'deg)';
      }
    }
    function scheduleParallax() { if (!frame) frame = requestAnimationFrame(paintParallax); }
    if (sun || farm || pot) {
      var photos = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) visible.add(e.target);
          else visible.delete(e.target);
        });
        if (visible.size) {
          window.addEventListener('scroll', scheduleParallax, { passive: true });
          scheduleParallax();
        } else {
          window.removeEventListener('scroll', scheduleParallax);
          cancelAnimationFrame(frame);
          frame = 0;
        }
      });
      [sun, farm, pot].forEach(function (el) { if (el) photos.observe(el); });
    }

    // 5. 会员卡：鼠标移动时立体倾斜（手机上随滚动轻微转动）
    var card = document.querySelector('.mcard');
    if (card && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
      var box = card.parentElement;
      box.addEventListener('pointermove', function (e) {
        var r = box.getBoundingClientRect(), dx = (e.clientX - r.left) / r.width - 0.5, dy = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = 'perspective(900px) rotateY(' + (dx * 16).toFixed(1) + 'deg) rotateX(' + (-dy * 12).toFixed(1) + 'deg) rotate(-3deg)';
      });
      box.addEventListener('pointerleave', function () { card.style.transform = ''; });
    }
  }

})();
