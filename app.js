(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var gate = $('#gate'), flick = $('#flick'), scene = $('#scene'), reader = $('#reader'), host = $('.host');
  var flip = null, ids = {}, total = 0, sizeKey = '', reversing = false, answers = {};
  $('#hero .cover').innerHTML = COVER;

  /* welcome > opening film > magazine */
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var film = $('#film');
  if (!calm) {   /* starts loading while the welcome screen is up; phones get the lighter file */
    film.poster = 'media/film.webp'; film.src = 'media/' + (Math.min(innerWidth, innerHeight) < 600 ? 'film-phone' : 'film') + '.mp4';
  }
  function press(el, fn) {
    el.addEventListener('click', fn);
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } });
  }
  var begun = false;
  press(gate, function () {
    if (begun) return; begun = true;
    gate.classList.remove('on');
    if (calm) { scene.classList.add('on'); return; }
    flick.classList.add('on');
    /* plays with its sound; if the browser refuses sound, it plays silent */
    film.play().catch(function () { if (done) return; film.muted = true; film.play().catch(finish); });
    /* a slow connection never leaves the reader waiting: no progress for 5 seconds moves on */
    var seen = -1;
    watch = setInterval(function () { if (film.currentTime === seen) finish(); seen = film.currentTime; }, 5000);
  });
  var watch = 0, done = false;
  function finish() {
    if (done) return; done = true;
    clearInterval(watch);
    scene.classList.add('on'); flick.classList.remove('on');
    var fade = setInterval(function () { film.volume = Math.max(0, film.volume - .1); if (!film.volume) clearInterval(fade); }, 80);
    setTimeout(function () { clearInterval(fade); }, 1000);
    setTimeout(function () { film.pause(); }, 1000);
  }
  film.addEventListener('ended', finish);
  film.addEventListener('error', function () { if (begun) finish(); });
  $('#skip').addEventListener('click', finish);
  $('#sound').addEventListener('click', function () { film.muted = !film.muted; });
  film.addEventListener('volumechange', function () { $('#sound').textContent = film.muted ? 'Sound on' : 'Sound off'; });

  /* pages: a spread becomes two pages side by side, or one page on an upright screen */
  function pageEl(cls, html, id) {
    var p = document.createElement('div'); p.className = 'page';
    p.innerHTML = '<div class="face ' + cls + '">' + html + '</div>';
    p.__real = true; if (id) ids[id] = total; total++;
    return p;
  }
  function spreadCopy(s) {
    return s.title ? '<div class="copy"><div class="label">' + s.label + '</div><h2>' + s.title + '</h2>' + (s.text ? '<p>' + s.text + '</p>' : '') + '</div>' : '';
  }
  var IMPR = '<div class="imp">Artist impression</div>', WM = '<img class="wm" src="media/wylder-logotype-white.svg" alt="">';
  var ESC = '<div class="esc"><div>Escape</div><div>into<img src="media/wylder-logomark-red.svg" alt="">the</div><div>wyld</div></div>';
  var S1 = '<div class="label">The location</div><h2>Nestled along Bali’s southwest coast, Berawa has quickly transformed into one of the island’s most sought-after destinations.</h2>';
  var S2 = '<p>Known for its laid-back charm and vibrant culture, this trendy neighbourhood in Canggu is celebrated for its pristine beaches, world-class dining, and unique blend of modern and traditional Balinese living.</p><p>The Wylder is a short walk from the beach, and about 45 to 60 minutes by car from the airport, longer at peak times.</p><p>As a hotspot for expats, digital nomads, and surfers alike, Berawa perfectly captures the essence of Bali’s allure while catering to the tastes of a global audience.</p>';
  var SP = '<img class="sitepic" src="media/site.webp" alt="The site in Berawa from above">', SI = '<div class="imp">The site · Berawa, Canggu · Boundary indicative</div>';

  function makePages(single) {
    var out = []; ids = {}; total = 0;
    PAGES.forEach(function (s) {
      if (s.type === 'page') {
        var p = pageEl(s.cls, s.html, s.id), four = single && p.querySelectorAll('.partner');
        if (four && four.length) {   /* upright screens: two partners a page, at a readable size */
          var q = pageEl('maroon', '<div class="pad"><div class="partners"></div>' + FOOT + '</div>');
          p.querySelector('.partners').classList.add('two'); q.querySelector('.partners').classList.add('two');
          for (var f = 2; f < four.length; f++) q.querySelector('.partners').appendChild(four[f]);
          out.push(p); if (four.length > 2) out.push(q); return;
        } if (s.cover) p.setAttribute('data-cover', '1'); out.push(p);
      } else if (s.type === 'wide') {
        ['a', 'b'].forEach(function (k, i) {
          out.push(pageEl('maroon wide ' + (single ? 'one' : i ? 'R' : 'L'), '<div class="pic"><img ' + (single ? '' : 'class="half" ') + 'src="media/' + (single && i ? s.img2 : s.img) + '.webp" alt="" style="object-position:' + (single && !i ? '36%' : '50%') + ' ' + s.y + '">' + (i && !single ? '' : IMPR) + '</div><div class="under">' + s[k] + '</div>', i ? '' : s.id));
        });
      } else if (s.type === 'site') {
        if (single) out.push(pageEl('maroon', '<div class="pad loc">' + S1 + S2 + FOOT + '</div>', s.id), pageEl('solo', SP + SI));
        else out.push(pageEl('L', '<div class="band">' + S1 + '</div>' + SP, s.id), pageEl('R', '<div class="band">' + S2 + '</div>' + SP + SI));
      } else {
        var src = 'src="media/' + s.img + '.webp" alt=""', shade = s.title ? '<div class="shade"></div>' : '';
        if (single) out.push(pageEl('solo', '<img class="full" ' + src + ' style="object-position:' + s.pos + ' center">' + shade + (s.big ? ESC : spreadCopy(s)) + (s.imp ? IMPR : ''), s.id));
        else out.push(
          pageEl('L', '<img class="half" ' + src + '>' + shade + (s.big ? ESC : spreadCopy(s)), s.id),
          pageEl('R', '<img class="half" ' + src + '>' + shade + (s.big ? ESC : (s.title ? WM : '')) + (s.imp ? IMPR : '')));
      }
    });
    return out;
  }

  function go(n) { flip.turnToPage(n); mark(); }
  function mark() {
    if (!flip || reversing) return;
    var i = flip.getCurrentPageIndex(), one = flip.getOrientation() === 'portrait';
    [].forEach.call(document.querySelectorAll('#book .page'), function (p) {
      if (!p.__real) return;
      var on = p.__n === i || (!one && i > 0 && p.__n === i + 1);
      p.firstChild.classList.toggle('on-view', on);
      if (Math.abs(p.__n - i) < 5) wake(p);
    });
    $('.prev').disabled = i === 0;
    $('.next').disabled = i >= total - (one || i === total - 1 ? 1 : 2) && (one || i === total - 1);
  }

  /* pictures near the open page load first, the rest follow */
  function wake(el) { [].forEach.call(el.querySelectorAll('img[loading=lazy]'), function (m) { m.loading = 'eager'; }); }

  /* ---- prices in the reader's currency. Contract prices are set in Australian dollars. ---- */
  var RATES = { date: '2026-12-24', USD: 0.65166, SGD: 0.84658, HKD: 5.1075, CNY: 4.3525, KRW: 869.8, IDR: 12010 };
  var SIGN = { AUD: 'A$', USD: 'US$', SGD: 'S$', HKD: 'HK$', CNY: 'RMB ', KRW: 'KRW ', IDR: 'IDR ' }, cur = 'AUD';
  try { cur = localStorage.getItem('wylder-currency') || 'AUD'; } catch (e) {}
  if (!SIGN[cur]) cur = 'AUD';
  function money(a) {
    if (cur === 'AUD') return 'A$' + a.toLocaleString('en-AU');
    var v = a * RATES[cur];
    if (v >= 1e9) return SIGN[cur] + (v / 1e9).toFixed(2) + ' billion';
    if (v >= 1e6) { v /= 1e6; return SIGN[cur] + v.toFixed(v < 100 ? 1 : 0) + ' million'; }
    var step = v >= 1e4 ? 50 : 10; return SIGN[cur] + (Math.round(v / step) * step).toLocaleString('en-AU');
  }
  function show(k) {
    if (k === cur) return;
    cur = k; prices();
    if (calm) return;
    [].forEach.call(document.querySelectorAll('.on-view .pricing .money'), function (m, i) {
      m.animate([{ opacity: 0, transform: 'translateX(-14px)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: i * 45, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
    });
  }
  function prices() {
    var root = $('#book'); if (!root) return;
    var on = new Date(RATES.date + 'T00:00:00').toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric' });
    [].forEach.call(root.querySelectorAll('.money'), function (m) { m.textContent = money(+m.dataset.aud); });
    [].forEach.call(root.querySelectorAll('.rate'), function (m) { m.textContent = cur === 'AUD' ? 'Prices are in Australian dollars.' : 'Approximate, converted from Australian dollars at the rate of ' + on + '.'; });
    [].forEach.call(root.querySelectorAll('.cur button'), function (x) { x.setAttribute('aria-pressed', x.textContent === cur); });
  }
  fetch('https://api.frankfurter.dev/v1/latest?base=AUD&symbols=USD,SGD,HKD,CNY,KRW,IDR').then(function (r) { return r.json(); }).then(function (d) {
    if (!d.rates || !d.date || ['USD', 'SGD', 'HKD', 'CNY', 'KRW', 'IDR'].some(function (k) { return !(d.rates[k] > 0); })) return;
    for (var k in d.rates) RATES[k] = d.rates[k]; RATES.date = d.date; prices();
  }).catch(function () {});

  /* ---- the enquiry form: writes a WhatsApp message, stores nothing ---- */
  function form(f) {
    if (!f) return;
    [].forEach.call(f.elements, function (x) { if (x.name && answers[x.name]) x.value = answers[x.name]; });
    f.addEventListener('input', function (e) { answers[e.target.name] = e.target.value; });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = function (n) { return f.elements[n].value.trim(); }, err = $('.err', f);
      var bad = !v('name') ? 'name' : !/^\S+@\S+\.\S+$/.test(v('email')) ? 'email' : '';
      err.textContent = bad === 'name' ? 'Please add your name.' : bad ? 'Please check your email address.' : '';
      if (bad) { f.elements[bad].focus(); return; }
      var t = ['Hello, I would like to know more about investing in The Wylder.', '', 'Name: ' + v('name'), 'Email: ' + v('email')];
      if (v('country')) t.push('Country: ' + v('country'));
      t.push('Room of interest: ' + v('room'));
      window.open('https://wa.me/61483941154?text=' + encodeURIComponent(t.join('\n')), '_blank', 'noopener');
    });
  }
  function typing() { var a = document.activeElement; return !!a && host.contains(a) && /^(INPUT|SELECT|TEXTAREA)$/.test(a.tagName); }

  /* a text page that is still too long for a very small screen has its text eased down until it fits */
  function fit(book, pw, ph) {
    [].forEach.call(book.querySelectorAll('.pad,.under'), function (pad) {
      var page = pad.parentNode.parentNode, was = page.style.cssText;
      if (!page.__real) return;
      page.style.cssText = 'display:block;visibility:hidden;position:absolute;left:0;top:0;width:' + pw + 'px;height:' + ph + 'px';
      for (var z = 1; z >= (innerHeight < 500 ? 0.56 : 0.8); z -= 0.04) {
        pad.style.setProperty('--fit', z.toFixed(2));
        var room = pad.clientHeight - parseFloat(getComputedStyle(pad).paddingBottom) + 1;
        if ([].every.call(pad.children, function (c) { return getComputedStyle(c).position === 'absolute' || c.offsetTop + c.offsetHeight <= room; })) break;
      }
      page.style.cssText = was;
    });
  }

  function build(frac) {
    try { if (flip) flip.destroy(); } catch (e) { console.warn('page-flip destroy', e); }
    host.innerHTML = '<div id="book"></div>';
    var book = $('#book'), w = innerWidth, h = innerHeight, single = h > w, pw, ph;
    if (single) {
      var low = h < 700, room = h - (low ? 158 : 190);   /* short phones: a wider page and tighter margins, so the text stays readable */
      var r = w > 600 ? 0.72 : Math.max(0.6, Math.min(0.72, w * 0.94 / room));
      pw = Math.min(w * 0.94, room * r); ph = pw / r;
      host.style.top = low ? '64px' : '70px'; host.style.bottom = low ? '86px' : '104px';
    } else {
      host.style.top = host.style.bottom = '';
      ph = Math.min(h < 500 ? h - 20 : h - 128, (w - 130) / 2 / 0.72); pw = ph * 0.72;
    }
    pw = Math.round(pw); ph = Math.round(ph);
    book.style.width = (single ? pw : pw * 2) + 'px';
    var pages = makePages(single);
    pages.forEach(function (p) { [].forEach.call(p.querySelectorAll('img'), function (m) { m.loading = 'lazy'; }); });
    pages.forEach(function (p, i) { p.__n = i; book.appendChild(p); });

    [].forEach.call(book.querySelectorAll('.cur'), function (c) {
      Object.keys(SIGN).forEach(function (k) {
        var x = document.createElement('button'); x.type = 'button'; x.textContent = k;
        /* a mouse only has to point at a currency; a tap or the keyboard picks it too, and is remembered */
        x.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') show(k); });
        x.addEventListener('focus', function () { if (x.matches(':focus-visible')) show(k); });
        x.addEventListener('click', function () { show(k); try { localStorage.setItem('wylder-currency', k); } catch (e) {} });
        c.appendChild(x);
      });
    });
    prices(); form($('#ask', book));
    fit(book, pw, ph);
    if (document.fonts) document.fonts.ready.then(function () { fit(book, pw, ph); });

    var toc = $('#toc');
    PAGES.forEach(function (s) {
      if (!s.toc) return;
      if (s.group) { var g = document.createElement('div'); g.className = 'label red'; g.textContent = s.group; toc.appendChild(g); }
      var a = document.createElement('a'), n = ids[s.id]; a.href = '#';
      a.innerHTML = '<b>' + ('0' + (n + 1)).slice(-2) + '</b><span>' + s.toc + '</span>';
      a.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); go(n); });
      toc.appendChild(a);
    });

    flip = new St.PageFlip(book, { width: pw, height: ph, showCover: true, maxShadowOpacity: 0.5, flippingTime: 850, usePortrait: true, mobileScrollSupport: false, showPageCorners: !single });
    flip.loadFromHTML(pages);
    /* on phones the turning leaf is a copy of the page: show its back as plain paper, not mirrored text */
    new MutationObserver(function (ms) {
      ms.forEach(function (m) { [].forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1 && !n.__real && n.classList.contains('page')) n.classList.add('leafback'); }); });
    }).observe(book, { childList: true, subtree: true });
    reversing = false; easeRelease(); turnBackProperly();
    /* pointing at the price table must not lift the page corner */
    var move = flip.userMove;
    flip.userMove = function (pos, touch) { return move.call(flip, !touch && onPrices ? { x: pw / 2, y: ph / 2 } : pos, touch); };
    flip.on('flip', mark);
    setTimeout(function () { wake(book); }, 3500);
    if (frac) flip.turnToPage(Math.min(total - 1, Math.round(frac * (total - 1))));
    mark();
    sizeKey = w + 'x' + h;
  }

  /* ---- turning on a phone: a short drag finishes the turn, and going back lays the page down again ---- */
  function upright() { try { return flip.getOrientation() === 'portrait'; } catch (e) { return false; } }
  function index() { try { return flip.getCurrentPageIndex(); } catch (e) { return 0; } }
  function whenRead(cb) {
    var t0 = performance.now();
    (function w() { if (flip.getState() === 'read' || performance.now() - t0 > 1500) cb(); else requestAnimationFrame(w); })();
  }
  function easeRelease() {
    var fc = flip.getFlipController ? flip.getFlipController() : flip.flipController;
    if (!fc) return;
    var stock = fc.stopMove;
    fc.stopMove = function () {
      try {
        if (upright() && fc.calc) {
          var pos = fc.calc.getPosition(), b = fc.getBoundsRect(), y = fc.calc.getCorner() === 'bottom' ? b.height : 0;
          var on = { x: -b.pageWidth, y: y }, back = { x: b.pageWidth, y: y }, fl = fc.__flick || 0; fc.__flick = 0;
          if (fc.__rev) {
            if (fl === -1 || (fl === 0 && pos.x > 0) || (fl === 1 && pos.x <= 0)) fc.animateFlippingTo(pos, back, false);
            else fc.animateFlippingTo(pos, on, true);
            return;
          }
          if (fl === 1) { fc.animateFlippingTo(pos, on, true); return; }
          if (fl === -1) { var r = stock.apply(fc, arguments); whenRead(function () { flip.flipPrev(); }); return r; }
          if (pos.x > 0 && pos.x < b.pageWidth * .5) { fc.animateFlippingTo(pos, on, true); return; }
        }
      } catch (e) {}
      return stock.apply(fc, arguments);
    };
  }

  /* upright, going back plays the forward turn in reverse, so the page lies back down over the one being read */
  function turnBackProperly() {
    var fc = flip.getFlipController ? flip.getFlipController() : flip.flipController;
    if (!fc) return;
    var render = flip.getRender(), sFlip = fc.flip, sFold = fc.fold, sStart = fc.start;
    function wants(t) {
      if (fc.__dir === 1) return false;
      try { return upright() && index() >= 1 && (fc.__dir === -1 || fc.getDirectionByPoint(render.convertToBook(t)) === 1); } catch (e) { return false; }
    }
    function begin(bottom) {
      var r = render.getRect();
      reversing = true;
      flip.turnToPage(index() - 1);
      if (!sStart.call(fc, { x: r.left + 2 * r.pageWidth - 10, y: bottom ? r.height - 2 : 1 })) { reversing = false; mark(); return false; }
      return (fc.__rev = true);
    }
    fc.flip = function (t) {
      if (!wants(t)) return sFlip.apply(fc, arguments);
      if (fc.calc !== null) render.finishAnimation();
      var b = fc.getBoundsRect(), bottom = t.y >= b.height / 2;
      if (!begin(bottom)) return;
      fc.setState('flipping');
      var k = b.height / 10, y = bottom ? b.height - k : k, from = { x: -b.pageWidth + k, y: y };
      fc.calc.calc(from);
      fc.animateFlippingTo(from, { x: b.pageWidth, y: y }, false);
    };
    fc.fold = function (t) {
      if (!fc.__rev && fc.calc === null && wants(t) && !begin(render.convertToBook(t).y >= fc.getBoundsRect().height / 2)) return;
      if (!fc.__rev) return sFold.apply(fc, arguments);
      fc.setState('user_fold');
      var pt = render.convertToPage(t, 0), w = fc.getBoundsRect().pageWidth;
      fc.do({ x: Math.max(-w + 2, Math.min(w, 2 * pt.x - w)), y: pt.y });
    };
    flip.on('changeState', function (e) {
      if (e.data === 'read' && fc.__rev) { fc.__rev = false; reversing = false; mark(); }
    });
    flip.__fc = fc;
  }
  function turn(d) { if (!flip || flip.getState() !== 'read') return; if (d > 0) flip.flipNext(); else flip.flipPrev(); }
  var onPrices = false;
  addEventListener('mousemove', function (e) { onPrices = !e.buttons && !!(e.target.closest && e.target.closest('.pricing')); }, true);
  var LIVE = 'a,button,input,select,textarea,label';
  host.addEventListener('mousedown', function (e) { if (e.target.closest(LIVE)) e.stopPropagation(); }, true);
  /* a tap also fires a pretend mouse move, which would lift the page corner over the button being tapped */
  var touched = -1e4;
  ['touchstart', 'touchend'].forEach(function (v) { addEventListener(v, function () { touched = performance.now(); }, { capture: true, passive: true }); });
  addEventListener('mousemove', function (e) { if (performance.now() - touched < 1000) e.stopPropagation(); }, true);
  (function () {
    var s = null, drag = false;
    function at(x, y) { var r = $('#book').getBoundingClientRect(); return { x: x - r.left, y: y - r.top }; }
    host.addEventListener('touchstart', function (e) {
      if (!flip || e.touches.length !== 1) { s = null; return; }
      e.stopPropagation();
      var t = e.touches[0]; drag = false;
      s = { x: t.clientX, y: t.clientY, lx: t.clientX, ly: t.clientY, px: t.clientX, pt: performance.now(), t: performance.now(), live: e.target.closest(LIVE) };
    }, { capture: true, passive: true });
    host.addEventListener('touchmove', function (e) {
      if (!s) return;
      e.stopPropagation();
      var t = e.touches[0], now = performance.now();
      if (now - s.pt > 90) { s.px = s.lx; s.pt = now - 16; }
      s.lx = t.clientX; s.ly = t.clientY;
      var dx = s.lx - s.x, dy = s.ly - s.y;
      if (!drag && !s.live && Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) && now - s.t > 220) {
        drag = true;
        var r = $('#book').getBoundingClientRect(), sx = dx < 0 ? r.right - 6 : r.left + 6;
        flip.__fc.__dir = dx < 0 ? 1 : -1;
        try { flip.startUserTouch(at(sx, s.y)); flip.userMove(at(sx + (dx < 0 ? -8 : 8), s.y), true); } catch (x) { drag = false; }
      }
      if (e.cancelable && (drag || Math.abs(dx) > Math.abs(dy))) e.preventDefault();
      if (drag) try { flip.userMove(at(s.lx, s.ly), true); } catch (x) {}
    }, { capture: true, passive: false });
    function end(e) {
      if (!s) return;
      e.stopPropagation();
      var q = s, dx = q.lx - q.x, dy = q.ly - q.y, now = performance.now(); s = null;
      if (q.live && Math.abs(dx) < 12 && Math.abs(dy) < 12) return;   /* a tap on a link, button or field is left alone */
      if (e.cancelable) e.preventDefault();
      if (drag) {
        drag = false;
        var v = (q.lx - q.px) / Math.max(1, now - q.pt), fc = flip.__fc;
        fc.__flick = Math.abs(dx) > 30 && (Math.abs(v) > .3 || now - q.t < 500) ? (dx < 0 ? 1 : -1) : 0;
        try { flip.userStop(at(q.lx, q.ly)); } catch (x) {}
        fc.__dir = 0; return;
      }
      if (e.type === 'touchcancel') return;
      if (Math.abs(dx) > 30 && Math.abs(dx) > 1.3 * Math.abs(dy)) { turn(dx < 0 ? 1 : -1); return; }
      if (Math.abs(dx) < 12 && Math.abs(dy) < 12 && now - q.t < 450) {
        var r = $('#book').getBoundingClientRect(), f = (q.x - r.left) / r.width;
        if (f > .6) turn(1); else if (f < .4) turn(-1);
      }
    }
    host.addEventListener('touchend', end, true);
    host.addEventListener('touchcancel', end, true);
  })();

  function open() {
    reader.classList.add('on'); reader.setAttribute('aria-hidden', 'false');
    build(0);
    setTimeout(function () { if (flip && flip.getCurrentPageIndex() === 0) flip.flipNext(); }, 650);
  }
  function close() { reader.classList.remove('on'); reader.setAttribute('aria-hidden', 'true'); }
  press($('#hero'), open); $('#tap').addEventListener('click', open);
  $('.close').addEventListener('click', close);
  $('.prev').addEventListener('click', function () { turn(-1); });
  $('.next').addEventListener('click', function () { turn(1); });
  $('.tocbtn').addEventListener('click', function () { go(ids.contents); });
  $('.askbtn').addEventListener('click', function () { go(ids.enquire); });
  addEventListener('keydown', function (e) {
    if (!reader.classList.contains('on') || typing()) return;
    if (e.key === 'ArrowRight') turn(1); else if (e.key === 'ArrowLeft') turn(-1); else if (e.key === 'Escape') close();
  });
  /* rebuild after a resize or rotation, staying at the same place */
  var rt;
  addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () {
      if (!reader.classList.contains('on') || sizeKey === innerWidth + 'x' + innerHeight) return;
      var was = sizeKey.split('x');   /* a phone keyboard or address bar is not a rotation */
      if (typing() || (+was[0] === innerWidth && Math.abs(was[1] - innerHeight) < 130)) return;
      build(flip.getCurrentPageIndex() / (total - 1));
    }, 250);
  });
  window.__book = { go: function (n) { go(n); }, index: index, ids: function () { return ids; }, total: function () { return total; } };
})();
