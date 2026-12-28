(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var gate = $('#gate'), flick = $('#flick'), scene = $('#scene'), reader = $('#reader'), host = $('.host');
  var flip = null, ids = {}, total = 0, sizeKey = '';
  $('#hero .cover').innerHTML = COVER;

  /* welcome > quick cuts > magazine */
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  ['resort', 'couple', 'escape', 'lobby', 'am-speakeasy', 'g-pool', 'stay', 'g-dusk'].forEach(function (n) {
    var i = new Image(); i.src = 'media/' + n + '.webp'; i.alt = ''; flick.appendChild(i);
  });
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
    var im = flick.children, k = 0;
    im[0].classList.add('on');
    var t = setInterval(function () {
      im[k].classList.remove('on'); k++;
      if (k < im.length) { im[k].classList.add('on'); return; }
      clearInterval(t); im[k - 1].classList.add('on');
      scene.classList.add('on'); flick.classList.remove('on');
    }, 280);
  });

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
  var S2 = '<p>Known for its laid-back charm and vibrant culture, this trendy neighbourhood in Canggu is celebrated for its pristine beaches, world-class dining, and unique blend of modern and traditional Balinese living.</p><p>Tourism in Berawa is booming, with visitors flocking to experience its luxurious villas, boutique cafes, and thriving wellness scene.</p><p>As a hotspot for expats, digital nomads, and surfers alike, Berawa perfectly captures the essence of Bali’s allure while catering to the tastes of a global audience.</p>';
  var SP = '<img class="sitepic" src="media/site.webp" alt="The site in Berawa from above">', SI = '<div class="imp">The site · Berawa, Canggu · Boundary indicative</div>';

  function makePages(single) {
    var out = []; ids = {}; total = 0;
    PAGES.forEach(function (s) {
      if (s.type === 'page') {
        var p = pageEl(s.cls, s.html, s.id), four = single && p.querySelectorAll('.partner');
        if (four && four.length) {   /* upright screens: two partners a page, at a readable size */
          var q = pageEl('maroon', '<div class="pad"><div class="partners"></div>' + FOOT + '</div>');
          p.querySelector('.partners').classList.add('two'); q.querySelector('.partners').classList.add('two');
          q.querySelector('.partners').append(four[2], four[3]);
          out.push(p, q); return;
        } if (s.cover) p.setAttribute('data-cover', '1'); out.push(p);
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
    var i = flip.getCurrentPageIndex(), one = flip.getOrientation() === 'portrait';
    [].forEach.call(document.querySelectorAll('#book .page'), function (p) {
      if (!p.__real) return;
      var on = p.__n === i || (!one && i > 0 && p.__n === i + 1);
      p.firstChild.classList.toggle('on-view', on);
    });
    $('.prev').disabled = i === 0;
    $('.next').disabled = i >= total - (one || i === total - 1 ? 1 : 2) && (one || i === total - 1);
  }

  /* a text page that is still too long for a very small screen has its text eased down until it fits */
  function fit(book, pw, ph) {
    [].forEach.call(book.querySelectorAll('.pad'), function (pad) {
      var page = pad.parentNode.parentNode, was = page.style.cssText;
      if (!page.__real) return;
      page.style.cssText = 'display:block;visibility:hidden;position:absolute;left:0;top:0;width:' + pw + 'px;height:' + ph + 'px';
      for (var z = 1; z >= 0.8; z -= 0.04) {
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
      var r = w <= 600 ? 0.6 : 0.72;
      pw = Math.min(w * 0.94, (h - 190) * r); ph = pw / r;
      host.style.top = '70px'; host.style.bottom = '104px';
    } else {
      host.style.top = host.style.bottom = '';
      ph = Math.min(h < 500 ? h - 20 : h - 128, (w - 130) / 2 / 0.72); pw = ph * 0.72;
    }
    pw = Math.round(pw); ph = Math.round(ph);
    book.style.width = (single ? pw : pw * 2) + 'px';
    var pages = makePages(single);
    pages.forEach(function (p, i) { p.__n = i; book.appendChild(p); });

    fit(book, pw, ph);
    if (document.fonts) document.fonts.ready.then(function () { fit(book, pw, ph); });

    var toc = $('#toc');
    PAGES.forEach(function (s) {
      if (!s.toc) return;
      var a = document.createElement('a'), n = ids[s.id]; a.href = '#';
      a.innerHTML = '<b>' + ('0' + (n + 1)).slice(-2) + '</b><span>' + s.toc + '</span>';
      ['pointerdown', 'mousedown', 'touchstart'].forEach(function (v) { a.addEventListener(v, function (e) { e.stopPropagation(); }, { passive: true }); });
      a.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); go(n); });
      toc.appendChild(a);
    });

    flip = new St.PageFlip(book, { width: pw, height: ph, showCover: true, maxShadowOpacity: 0.5, flippingTime: 850, usePortrait: true, mobileScrollSupport: false });
    flip.loadFromHTML(pages);
    /* on phones the turning leaf is a copy of the page: show its back as plain paper, not mirrored text */
    new MutationObserver(function (ms) {
      ms.forEach(function (m) { [].forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1 && !n.__real && n.classList.contains('page')) n.classList.add('leafback'); }); });
    }).observe(book, { childList: true, subtree: true });
    flip.on('flip', mark);
    if (frac) flip.turnToPage(Math.min(total - 1, Math.round(frac * (total - 1))));
    mark();
    sizeKey = w + 'x' + h;
  }

  function open() {
    reader.classList.add('on'); reader.setAttribute('aria-hidden', 'false');
    build(0);
    setTimeout(function () { if (flip && flip.getCurrentPageIndex() === 0) flip.flipNext(); }, 650);
  }
  function close() { reader.classList.remove('on'); reader.setAttribute('aria-hidden', 'true'); }
  press($('#hero'), open); $('#tap').addEventListener('click', open);
  $('.close').addEventListener('click', close);
  $('.prev').addEventListener('click', function () { flip.flipPrev(); });
  $('.next').addEventListener('click', function () { flip.flipNext(); });
  $('.tocbtn').addEventListener('click', function () { go(ids.contents); });
  addEventListener('keydown', function (e) {
    if (!reader.classList.contains('on')) return;
    if (e.key === 'ArrowRight') flip.flipNext(); else if (e.key === 'ArrowLeft') flip.flipPrev(); else if (e.key === 'Escape') close();
  });
  /* rebuild after a resize or rotation, staying at the same place */
  var rt;
  addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () {
      if (!reader.classList.contains('on') || sizeKey === innerWidth + 'x' + innerHeight) return;
      build(flip.getCurrentPageIndex() / (total - 1));
    }, 250);
  });
  window.__book = { go: function (n) { go(n); }, total: function () { return total; } };
})();
