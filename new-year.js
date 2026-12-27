/* new-year.js: the site's New Year look (added 27 December 2026). Every page that uses site.css loads
   this first thing in its <head>.

   TO TAKE IT DOWN EARLY, OR KEEP IT UP LONGER: change END. From that day the look, the New Year words
   and the New Year gifts all go by themselves, and the site is back to its usual colours.
   Next year: change YEAR and END, and the words marked data-new-year in the pages.

   What it does while it's on:
     - puts the class "new-year" on <html>, which the NEW YEAR block in site.css hangs its colours on
     - draws the night sky (Scrabo Tower, the Mournes, a harbour, the three of us, and the fireworks)
       behind anything marked data-ny-sky; click or tap the sky to let one off
     - puts a one-line greeting under the menu on every page without a sky of its own
     - counts down to midnight on New Year's Eve in anything with the class ny-count
   Anything marked data-until="2027-01-06" goes on that day, New Year look or not. */
(function () {
  'use strict';
  var YEAR = 2027;
  var END = new Date(2027, 1, 1);              // 1 February 2027 is the first day without it
  var MIDNIGHT = new Date(YEAR, 0, 1);
  var on = new Date() < END;
  if (on) document.documentElement.classList.add('new-year');

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-until]').forEach(function (el) {
      var d = el.getAttribute('data-until').split('-');
      if (new Date() >= new Date(+d[0], +d[1] - 1, +d[2])) el.parentNode.removeChild(el);
    });
    if (!on) return;
    var skies = [].map.call(document.querySelectorAll('[data-ny-sky]'), sky);
    if (!skies.length) ribbon();
    countdown(skies);
  });

  /* ---- The greeting under the menu ---- */
  function ribbon() {
    var nav = document.querySelector('nav');
    if (!nav) return;
    var a = document.createElement('a');
    a.className = 'ny-ribbon';
    a.href = 'free-stuff.html#new-year';
    a.innerHTML = '<i aria-hidden="true"></i><span>Happy New Year<b> from 3BL_Indie</b></span><span class="go">Free gifts</span><i aria-hidden="true"></i>';
    nav.parentNode.insertBefore(a, nav.nextSibling);
  }

  /* ---- The countdown: by the visitor's own clock, and gone once it's midnight ---- */
  function countdown(skies) {
    var els = document.querySelectorAll('.ny-count');
    if (!els.length) return;
    function some(n, what) { return n + ' ' + what + (n === 1 ? '' : 's'); }
    var before = new Date() < MIDNIGHT, timer;
    function tick() {
      var s = Math.ceil((MIDNIGHT - new Date()) / 1000);
      if (s <= 0) {
        els.forEach(function (el) { el.hidden = true; });
        clearInterval(timer);
        if (before) skies.forEach(function (k) { k.finale(); });
        return;
      }
      var d = Math.floor(s / 86400), h = Math.floor(s / 3600) % 24, m = Math.floor(s / 60) % 60, words;
      if (d) words = some(d, 'day') + ', ' + some(h, 'hour') + ' and ' + some(m, 'minute');
      else if (h) words = some(h, 'hour') + ', ' + some(m, 'minute') + ' and ' + some(s % 60, 'second');
      else words = (m ? some(m, 'minute') + ' and ' : '') + some(s % 60, 'second');
      els.forEach(function (el) { el.hidden = false; el.querySelector('b').textContent = words; });
    }
    tick();
    if (before) timer = setInterval(tick, 1000);
  }

  /* ---- The sky ----
     A small picture, blown up: one of its dots is 4 of the screen's (3 on a phone), so it's cheap to draw
     and it matches the logo. Three layers that never change (the sky, the land, and us in front) with the
     fireworks drawn between the first two and their reflections between the last two. */
  function sky(host) {
    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var cv = document.createElement('canvas'), g = cv.getContext('2d');
    cv.className = 'ny-sky';
    cv.setAttribute('aria-hidden', 'true');
    host.insertBefore(cv, host.firstChild);

    var W, H, TOP, SHORE, DOTS, narrow, back, land, fore, words = [], was = '', sparks = [], rockets = [], glows = [];
    var RAMPS = [                                     // hot, bright, going, nearly out
      ['#fff8e0', '#ffd36b', '#d9822b', '#5c3324'],   // gold
      ['#ffe9d0', '#ff8c2b', '#c4511f', '#54231f'],   // the logo's orange
      ['#e4fdff', '#1fc8da', '#15798f', '#143a55'],   // the logo's cyan
      ['#ffe3f1', '#ff4fa3', '#a92b75', '#481a47'],   // pink
      ['#f1ffd9', '#8fd14f', '#4b8a3a', '#1f3f35'],   // green
      ['#f0e9ff', '#a98bff', '#6549b8', '#2c2560']    // violet
    ];

    function layer(paint) {
      var c = document.createElement('canvas'); c.width = W; c.height = H;
      paint(c.getContext('2d')); return c;
    }
    // The same "random" numbers every time, so the stars don't jump about when the window changes size.
    function dice(seed) { return function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }
    function dot(c, col, x, y, w, h) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), w || 1, h || 1); }

    // Where the words and buttons are, in the sky's own dots, so that nothing goes off behind them.
    function readWords() {
      var box = host.getBoundingClientRect(), range = document.createRange();
      words = [];
      host.querySelectorAll('h1,h2,p,.btn').forEach(function (el) {
        range.selectNodeContents(el);
        var b = el.classList.contains('btn') ? el.getBoundingClientRect() : range.getBoundingClientRect();
        if (b.width) words.push([(b.left - box.left) / DOTS, (b.top - box.top) / DOTS, (b.right - box.left) / DOTS, (b.bottom - box.top) / DOTS]);
      });
    }
    // How far this box is from the nearest word: nothing or less means it's on one.
    function clear(x0, y0, x1, y1) {
      var far = 999;
      words.forEach(function (w) {
        var dx = Math.max(w[0] - x1, x0 - w[2]), dy = Math.max(w[1] - y1, y0 - w[3]);
        far = Math.min(far, dx > 0 && dy > 0 ? Math.sqrt(dx * dx + dy * dy) : Math.max(dx, dy));
      });
      return far;
    }

    function paintBack(c) {
      var cols = ['#070a18', '#0a0e20', '#0d1229', '#121735', '#1a1c42', '#261f4c', '#362350'];
      var grid = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], x, y, i;
      for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
        var at = Math.pow(Math.min(1, y / SHORE), 1.5) * (cols.length - 1), n = Math.floor(at);
        if ((at - n) * 16 > grid[(y % 4) * 4 + x % 4] + 0.5) n++;     // one colour dots into the next
        dot(c, cols[Math.min(n, cols.length - 1)], x, y);
      }
      var r = dice(1798), many = Math.round(W * SHORE / 210);
      for (i = 0; i < many; i++) {
        var bright = r() < 0.25; x = r() * W; y = r() * r() * SHORE * 0.9;
        dot(c, clear(x, y, x, y) < 3 ? '#1f2750' : bright ? '#c7d2ff' : '#59659c', x, y);
      }
    }

    function ridge(c, peaks, col, edge, snow) {
      for (var x = 0; x < W; x++) {
        var top = 0, tall = 0;
        for (var i = 0; i < peaks.length; i++) {
          var p = peaks[i], d = x - p[0], up = p[1] * (1 - Math.pow(Math.abs(d) / (d < 0 ? p[2] : p[3] || p[2]), p[4] || 1));
          if (up > top) { top = up; tall = p[1]; }
        }
        if (top <= 0) continue;
        top = Math.round(top + Math.sin(x * 1.7) * 0.5 + Math.sin(x * 0.43) * 0.6);
        if (top <= 0) continue;
        dot(c, col, x, SHORE - top, 1, top);
        dot(c, edge, x, SHORE - top);
        var white = snow ? Math.round(top - tall * 0.72 + (x * 7 % 5) * 0.5) : 0;
        if (white > 0) dot(c, '#8f9ad0', x, SHORE - top, 1, white);
        if (white > 1) dot(c, '#dfe6ff', x, SHORE - top, 1, Math.ceil(white / 2));
      }
    }

    function house(c, x, w, h, wall, r) {
      var y = SHORE - h, i, roof = Math.ceil(w / 4);
      dot(c, wall, x, y, w, h);
      for (i = 0; i < roof; i++) dot(c, '#15183a', x - 1 + i, y - 1 - i, w + 2 - i * 2, 1);
      dot(c, '#15183a', x + w - 3, y - roof - 1, 2, 2);
      for (i = 1; i + 1 < w; i += 3) {
        dot(c, r() < 0.72 ? '#ffd36b' : '#1c2046', x + i, y + 1, 2, 2);
        if (h > 6) dot(c, r() < 0.6 ? '#ffb84a' : '#1c2046', x + i, y + 4, 2, 2);
      }
    }

    function paintLand(c) {
      var mid = narrow ? W * 0.42 : W * 0.63, r = dice(53), x, i;
      ridge(c, [[mid, 27, 40, 34], [mid - 17, 22, 30], [mid - 46, 18, 30], [mid + 31, 19, 26, 32], [mid + 62, 11, 26, 34], [mid - 78, 9, 34]],
        '#191d42', '#2c3270', true);                                     // the Mournes, Slieve Donard highest
      for (x = 0; x < W; x++) {                                          // the drumlins
        var top = Math.round(5 + Math.sin(x / 19 + 1) * 2.4 + Math.sin(x / 8.5) * 1.2);
        dot(c, '#10142f', x, SHORE - top, 1, top); dot(c, '#1d2350', x, SHORE - top);
      }
      var hill = narrow ? W * 0.83 : W * 0.87;                           // Scrabo, and its tower
      ridge(c, [[hill, 17, 24, 46, 2.2]], '#0d1129', '#232a5c', false);
      var tx = Math.round(hill) - 4, ty = SHORE - 17;
      dot(c, '#2b3163', tx, ty - 13, 8, 14); dot(c, '#414a8c', tx, ty - 13, 2, 14);
      dot(c, '#2b3163', tx - 1, ty - 16, 2, 5); dot(c, '#2b3163', tx + 7, ty - 16, 2, 5);
      dot(c, '#414a8c', tx - 1, ty - 16, 1, 5);
      dot(c, '#2b3163', tx - 1, ty - 17); dot(c, '#2b3163', tx + 8, ty - 17);
      for (i = 0; i < 4; i++) dot(c, i % 2 ? '#353c78' : '#414a8c', tx + i, ty - 15 - i * 2, 8 - i * 2, 2);
      dot(c, '#ffd36b', tx + 3, ty - 10, 2, 2); dot(c, '#ffd36b', tx + 3, ty - 5, 2, 2);

      var from = Math.round(narrow ? W * 0.2 : W * 0.44), walls = ['#565c92', '#6d5d8a', '#4b6c94', '#7a6a86', '#5d6aa0'];
      for (i = 0, x = from; i < (narrow ? 5 : 8); i++) {                 // the harbour
        var w = 7 + Math.round(r() * 4), h = 6 + Math.round(r() * 2.4);
        house(c, x, w, h, walls[i % 5], r); x += w + (i === 3 ? 9 : 1);
        if (i === 3) {                                                   // the church between them
          dot(c, '#454b80', x - 7, SHORE - 11, 5, 11);
          for (var s = 0; s < 7; s++) dot(c, '#15183a', x - 7 + Math.floor(s / 3), SHORE - 12 - s, 5 - Math.floor(s / 3) * 2, 1);
          dot(c, '#ffd36b', x - 5, SHORE - 8, 1, 3);
        }
      }
      var lx = from - 13;                                                // the lighthouse at the end of its pier
      dot(c, '#2a3060', lx - 3, SHORE - 2, 16, 2);
      dot(c, '#cdd4f2', lx, SHORE - 14, 4, 12); dot(c, '#8a93c2', lx + 3, SHORE - 14, 1, 12);
      dot(c, '#b8405a', lx, SHORE - 10, 4, 3);
      dot(c, '#fff3c4', lx, SHORE - 17, 4, 3); dot(c, '#ffd36b', lx + 3, SHORE - 17, 1, 3);
      dot(c, '#2a3060', lx, SHORE - 18, 4, 1); dot(c, '#2a3060', lx - 1, SHORE - 14, 6, 1);

      dot(c, '#0b1029', 0, SHORE, W, H - SHORE);                         // the lough
      dot(c, '#262d63', 0, SHORE, W, 1);
      for (i = 0; i < W * 0.5; i++) dot(c, r() < 0.5 ? '#141b40' : '#1b2350', r() * W, SHORE + 1 + r() * (H - SHORE), 2 + r() * 5, 1);
      for (i = 0; i < (narrow ? 14 : 26); i++) dot(c, r() < 0.5 ? '#a8763c' : '#6b4c3a', from + r() * (x - from), SHORE + 1 + r() * r() * 7, 2 + r() * 2, 1);
      for (i = 1; i < 8; i++) dot(c, '#b9a878', lx + (i % 2), SHORE + i, 3, 1);
    }

    function paintFore(c) {
      var at = Math.round(narrow ? W * 0.6 : W * 0.74), x, i;             // the three of us on the near bank
      for (x = 0; x < W; x++) {
        var d = Math.abs(x - at) / (narrow ? 34 : 46), up = Math.round(8 * (1 - d * d) + Math.sin(x * 2.1) * 0.6);
        if (up > 0) { dot(c, '#060814', x, H - up, 1, up); if (x % 3) dot(c, '#141a33', x, H - up); }
      }
      // the figures of the logo, dot for dot
      var figs = [[1, 2, 3, 2], [0, 4, 5, 2], [1, 6, 3, 2], [1, 8, 1, 2], [3, 8, 1, 2], [0, 10, 2, 1], [3, 10, 2, 1],
        [9, 0, 3, 2], [7, 2, 7, 4], [8, 6, 5, 1], [8, 7, 2, 3], [11, 7, 2, 3], [7, 10, 3, 1], [11, 10, 3, 1],
        [17, 2, 3, 2], [16, 4, 5, 2], [17, 6, 3, 2], [17, 8, 1, 2], [19, 8, 1, 2], [16, 10, 2, 1], [19, 10, 2, 1]];
      for (i = 0; i < figs.length; i++) dot(c, '#ff8c2b', at - 10 + figs[i][0], H - 18 + figs[i][1], figs[i][2], figs[i][3]);
    }

    function size() {
      var w = host.clientWidth, h = host.clientHeight;
      narrow = w < 700; DOTS = narrow ? 3 : 4;
      readWords();
      var is = [w, h].concat(words.map(function (b) { return b.map(Math.round); })).join();
      if (is === was) return;
      was = is;
      W = cv.width = Math.ceil(w / DOTS); H = cv.height = Math.ceil(h / DOTS);
      SHORE = H - 12; TOP = Math.ceil(61 / DOTS);                          // the menu lies over everything above TOP
      back = layer(paintBack); land = layer(paintLand); fore = layer(paintFore);
      sparks = []; rockets = []; glows = [];
      if (still) posed(); else draw(0);
    }

    /* The fireworks. Speeds are in dots a second. */
    function any(a, b) { return a + Math.random() * (b - a); }
    function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

    function burst(x, y, kind, ramp) {
      var n, i, a, v, far = narrow ? 0.62 : 1;
      ramp = ramp || pick(RAMPS); kind = kind || pick(['ball', 'ball', 'ring', 'willow', 'two']);
      glows.push({ x: x, y: y, t: 0, c: ramp[1] });
      if (kind === 'ring') {
        for (i = 0, n = 44; i < n; i++) { a = i / n * 6.283; add(x, y, a, 46 * far, 1.9, ramp, 0.8, 2); }
        for (i = 0; i < 30; i++) add(x, y, any(0, 6.283), any(6, 24) * far, any(1.2, 1.8), RAMPS[0], 1);
      } else if (kind === 'willow') {
        for (i = 0; i < 72; i++) add(x, y, any(0, 6.283), any(10, 44) * far, any(2, 3.1), RAMPS[0], 1, 4);
      } else {
        var inner = kind === 'two' ? pick(RAMPS) : ramp;
        for (i = 0, n = 104; i < n; i++) { v = Math.sqrt(Math.random()); add(x, y, any(0, 6.283), v * 52 * far, any(1.4, 2.3), v < 0.6 ? inner : ramp, 1, 2); }
      }
    }
    function add(x, y, a, v, life, ramp, squash, tail) {
      sparks.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * squash, t: 0, life: life, ramp: ramp, tail: tail || 1 });
    }

    // The year, written in sparks: every lit square of each number is four of them.
    var NUM = { 0: '01110100011000110001100011000101110', 1: '00100011000010000100001000010001110', 2: '01110100010000100110010001000011111',
      3: '01110100010000100110000011000101110', 4: '00010001100101010010111110001000010', 5: '11111100001111000001000011000101110',
      6: '01110100001000011110100011000101110', 7: '11111000010001000100010000100001000', 8: '01110100011000101110100011000101110', 9: '01110100011000101111000010000101110' };
    function year(at, posedNow) {
      var s = at.s, x = at.x, y = at.y, str = String(YEAR), wide = str.length * 6 * s - s, k, i, q;
      glows.push({ x: x, y: y, t: 0, c: '#ffd36b', big: true });
      for (k = 0; k < str.length; k++) {
        var bits = NUM[str[k]];
        for (i = 0; i < 35; i++) if (bits[i] === '1') for (q = 0; q < 4; q++) {
          var tx = x - wide / 2 + k * 6 * s + (i % 5) * s + (q % 2) * s / 2, ty = y - 3.5 * s + Math.floor(i / 5) * s + (q > 1 ? s / 2 : 0);
          sparks.push({ x: posedNow ? tx : x, y: posedNow ? ty : y, tx: tx, ty: ty, ox: x, oy: y, vx: 0, vy: 0, t: posedNow ? 1.6 : 0, life: any(4.4, 5.6), ramp: RAMPS[0], tail: 1 });
        }
      }
    }

    function rocket(x, y, then) { rockets.push({ x: x + any(-5, 5), y: SHORE, sx: 0, tx: x, ty: y, t: 0, then: then }); }
    // Of a dozen places picked at random, the one with the most clear sky round it.
    function launch() {
      var best, most = -999;
      for (var i = 0; i < 12; i++) {
        var x = any(W * 0.05, W * 0.95), y = any(TOP + 6, SHORE - (narrow ? 38 : 48)), room = Math.min(narrow ? 13 : 24, clear(x, y, x, y)) + any(0, 4);
        if (room > most) { most = room; best = [x, y]; }
      }
      rocket(best[0], best[1]);
    }
    // The biggest the year can be written without touching the words, as near as it can get to the middle of the
    // clear side. Nowhere for it: then it isn't written.
    function yearSpot() {
      for (var s = narrow ? 3 : 4; s > 1; s--) {
        var w = 23 * s / 2, h = 7 * s / 2, best = null, least = 1e9;
        for (var x = w + 3; x < W - w - 2; x += 2) for (var y = TOP + h + 3; y < SHORE - 30 - h; y += 1) {
          if (clear(x - w, y - h, x + w, y + h) < 3) continue;
          var off = Math.abs(x - W * 0.76) + Math.abs(y - SHORE * 0.36) * 1.5;
          if (off < least) { least = off; best = { x: x, y: y, s: s }; }
        }
        if (best) return best;
      }
      return null;
    }
    function writeYear() {
      var at = yearSpot();
      if (at) rocket(at.x, at.y, function () { year(at); });
    }

    function step(dt) {
      var i, p;
      for (i = rockets.length; i--;) {
        p = rockets[i]; p.t += dt;
        var f = Math.min(1, p.t / 0.75), e = 1 - (1 - f) * (1 - f);
        if (!p.sx) p.sx = p.x;
        p.y = SHORE + (p.ty - SHORE) * e; p.x = p.sx + (p.tx - p.sx) * e;
        if (f >= 1) { rockets.splice(i, 1); if (p.then) p.then(); else burst(p.tx, p.ty); }
      }
      for (i = sparks.length; i--;) {
        p = sparks[i]; p.t += dt;
        if (p.t >= p.life) { sparks.splice(i, 1); continue; }
        if (p.tx !== undefined && p.t < p.life - 1.3) {                    // out to its place in the number, and stay there
          var o = Math.min(1, p.t / 0.55), k = 1 - Math.pow(1 - o, 3);
          p.x = p.ox + (p.tx - p.ox) * k; p.y = p.oy + (p.ty - p.oy) * k; continue;
        }
        var drag = Math.pow(0.16, dt); p.vx *= drag; p.vy = p.vy * drag + 11 * dt;
        p.x += p.vx * dt; p.y += p.vy * dt;
      }
      for (i = glows.length; i--;) { glows[i].t += dt; if (glows[i].t > 0.5) glows.splice(i, 1); }
    }

    function draw(time) {
      var i, k, p;
      g.drawImage(back, 0, 0);
      for (i = 0; i < 9; i++) {                                           // a few of the stars twinkle
        var sx = (i * 97 + 31) % W, sy = (i * i * 13 + 5) % Math.max(8, SHORE * 0.55);
        if (Math.sin(time * (1.1 + i * 0.23) + i * 2) > 0.55 && clear(sx, sy, sx, sy) > 3) dot(g, '#ffffff', sx, sy);
      }
      for (i = 0; i < glows.length; i++) {
        p = glows[i]; var r = p.big ? 70 : 42, light = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
        light.addColorStop(0, p.c); light.addColorStop(1, 'rgba(0,0,0,0)');
        g.globalAlpha = 0.34 * (1 - p.t / 0.5); g.fillStyle = light; g.fillRect(p.x - r, p.y - r, r * 2, r * 2); g.globalAlpha = 1;
      }
      for (i = 0; i < rockets.length; i++) {
        p = rockets[i]; dot(g, '#fff8e0', p.x, p.y); dot(g, '#ff8c2b', p.x, p.y + 1, 1, 2); dot(g, '#5c3324', p.x, p.y + 3, 1, 3);
      }
      for (i = 0; i < sparks.length; i++) {
        p = sparks[i]; var age = p.t / p.life, c = age < 0.12 ? 0 : age < 0.62 ? 1 : age < 0.86 ? 2 : 3;
        if (p.tx !== undefined) c = p.t < p.life - 1.3 ? (Math.sin(p.t * 9 + p.tx * 3 + p.ty) > 0.62 ? 0 : 1) : p.t < p.life - 0.6 ? 2 : 3;
        for (k = p.tail; k > 1; k--) dot(g, p.ramp[Math.min(3, c + k - 1)], p.x - p.vx * 0.035 * (k - 1), p.y - p.vy * 0.035 * (k - 1));
        dot(g, p.ramp[c], p.x, p.y);
      }
      g.drawImage(land, 0, 0);
      for (i = 0; i < sparks.length; i += 2) {                            // and again in the water, broken up
        p = sparks[i]; if (p.y > SHORE || p.t / p.life > 0.7 || p.tx !== undefined && i % 6) continue;
        var ry = SHORE + 1 + (SHORE - p.y) * 0.16;
        if (ry < H) dot(g, p.ramp[2], p.x + Math.sin(ry * 2 + time * 3) * 1.6, ry, 2, 1);
      }
      g.drawImage(fore, 0, 0);
    }

    // For anyone who has asked their computer for less movement: one good moment, and it stays put.
    function posed() {
      var at = yearSpot(), spots = [[0.53, 0.24, 'ball', 3], [0.95, 0.16, 'ring', 2], [0.93, 0.5, 'two', 4], [0.6, 0.56, 'ball', 1], [0.5, 0.7, 'ring', 2], [0.86, 0.68, 'ball', 3]];
      if (at) year(at, true);
      var keep = sparks; sparks = [];
      spots.forEach(function (s) { if (clear(W * s[0], H * s[1], W * s[0], H * s[1]) > (narrow ? 14 : 23) && H * s[1] < SHORE - 30) burst(W * s[0], H * s[1], s[2], RAMPS[s[3]]); });
      for (var i = 0; i < 14; i++) step(0.045);
      sparks = sparks.concat(keep); glows = [];
      draw(2);
    }

    var seen = true, last = 0, began = 0, next = 0, nextYear = 0.4;
    function frame(ms) {
      requestAnimationFrame(frame);
      if (!seen || document.hidden) { last = 0; return; }
      if (last && ms - last < 30) return;                                 // thirty pictures a second is plenty
      var dt = last ? Math.min(0.06, (ms - last) / 1000) : 0.033; last = ms;
      began += dt;
      if (began > nextYear) { writeYear(); nextYear = began + 21; next = began + 2.6; }
      // Busy to begin with, then one every couple of seconds so that it doesn't pull at your eye as you read.
      if (began > next) { launch(); next = began + (began < 16 ? any(0.45, 1.3) : any(1.6, 3.4)); }
      step(dt); draw(began);
    }

    size();
    if (window.ResizeObserver) new ResizeObserver(size).observe(host);    // the window changes, or the words wrap
    else window.addEventListener('resize', size);
    if (!still) {
      if (window.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; }).observe(host);
      host.addEventListener('pointerdown', function (e) {
        if (e.target.closest && e.target.closest('a,button') || rockets.length > 9) return;
        var b = cv.getBoundingClientRect();
        rocket((e.clientX - b.left) / b.width * W, Math.min(SHORE - 6, (e.clientY - b.top) / b.height * H));
      });
      requestAnimationFrame(frame);
    }
    return { finale: function () {
      if (still) return;
      writeYear(); nextYear = began + 14;
      for (var i = 0; i < 16; i++) setTimeout(launch, 900 + i * 260);
    } };
  }
})();
