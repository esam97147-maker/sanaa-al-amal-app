/* ==========================================================================
   صناع الأمل · رفيق التعافي
   UI kit: icons, small helpers, charts, reveal, toast, sheet.
   ========================================================================== */

(function () {
  'use strict';

  const ICONS = {
    home: '<path d="M3 10.6 12 3.4l9 7.2V20a1 1 0 0 1-1 1h-5.2v-6.2H9.2V21H4a1 1 0 0 1-1-1z"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 15.5V18M12 10v8M17 5.5V18"/>',
    phone: '<path d="M6.4 3.2h3.1l1.5 3.9-2 1.5a12.4 12.4 0 0 0 6.4 6.4l1.5-2 3.9 1.5v3.1a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 4.4 5.4a2 2 0 0 1 2-2.2z"/>',
    book: '<path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h12.5v16.5H7a2.5 2.5 0 0 0-2.5 2.5z"/><path d="M8 7.5h8M8 11h6"/>',
    list: '<path d="M8.5 6.5H20M8.5 12H20M8.5 17.5H20"/><path d="M4 6.5h.01M4 12h.01M4 17.5h.01"/>',
    plus: '<path d="M12 5.5v13M5.5 12h13"/>',
    check: '<path d="M4.5 12.6 9.4 17.4 19.8 6.6"/>',
    flame: '<path d="M12 3.2s5.2 4.6 5.2 9.3a5.2 5.2 0 0 1-10.4 0c0-2 1-3.6 2.1-4.6.1 2 1 3.1 2.1 3.1 0-3.1 1-5.3 1-7.8z"/>',
    moon: '<path d="M20.5 14.8A8.7 8.7 0 0 1 9.2 3.5a8.7 8.7 0 1 0 11.3 11.3z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4"/>',
    wind: '<path d="M3 8.5h9.2a3 3 0 1 0-3-3"/><path d="M3 16.5h12a3 3 0 1 1-3 3"/><path d="M3 12.5h17"/>',
    shield: '<path d="M12 3.2 5 6.1v5.2c0 4.6 2.9 8.1 7 10 4.1-1.9 7-5.4 7-10V6.1z"/><path d="M9.3 12.2 11.3 14l3.4-3.6"/>',
    calendar: '<path d="M7.5 3v3M16.5 3v3M4 9.5h16"/><rect x="4" y="5.5" width="16" height="15" rx="1.5"/>',
    users: '<path d="M15.5 20.5v-1.2a4 4 0 0 0-4-4H7.5a4 4 0 0 0-4 4v1.2"/><circle cx="9.5" cy="7.8" r="3.6"/><path d="M21 20.5v-1.2a4 4 0 0 0-3-3.85M16.2 4.3a3.6 3.6 0 0 1 0 6.9"/>',
    clock: '<circle cx="12" cy="12" r="8.6"/><path d="M12 7.6V12l3 1.9"/>',
    chev: '<path d="M14.5 6 8.5 12l6 6"/>',
    chevL: '<path d="M9.5 6l6 6-6 6"/>',
    x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    spark: '<path d="M12 3.2 13.7 8l4.8 1.7-4.8 1.7L12 16.2l-1.7-4.8L5.5 9.7 10.3 8z"/><path d="M18.4 15.4l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
    drop: '<path d="M12 3.4s6.1 6.4 6.1 10.4a6.1 6.1 0 0 1-12.2 0C5.9 9.8 12 3.4 12 3.4z"/>',
    pen: '<path d="M4 20h4.2L19 9.2l-4.2-4.2L4 15.8z"/><path d="M14.8 5l4.2 4.2"/>',
    heart: '<path d="M12 20.3s-7.6-4.7-7.6-10A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.6 2.9c0 5.3-7.6 10-7.6 10z"/>',
    alert: '<path d="M10.3 4.2 2.6 17.6a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z"/><path d="M12 9.2v4M12 16.6h.01"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    lock: '<path d="M7.5 10.5V8a4.5 4.5 0 0 1 9 0v2.5"/><rect x="4.5" y="10.5" width="15" height="10" rx="2"/>',
    pin: '<path d="M12 21s7-6.2 7-11.2a7 7 0 1 0-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.6" r="2.6"/>',
    msg: '<path d="M20.6 11.7a8.2 8.2 0 0 1-11.9 7.3L4 20.4l1.5-4.4a8.2 8.2 0 1 1 15.1-4.3z"/>',
    arrow: '<path d="M20 12H4M10 6l-6 6 6 6"/>',
    arrowUp: '<path d="M12 20V4M6 10l6-6 6 6"/>',
    play: '<path d="M8 5.5v13l11-6.5z"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/>',
    stethoscope: '<path d="M6 3.5v6a4 4 0 0 0 8 0v-6"/><path d="M6 3.5h-1.5M14 3.5h1.5"/><path d="M10 13.5v3a4 4 0 0 0 8 0v-2"/><circle cx="18" cy="12" r="2"/>',
  };

  function icon(name, cls) {
    const p = ICONS[name] || ICONS.check;
    return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function n(v) { return String(v); }

  /* mood faces drawn as SVG so they look the same on every device */
  const MOUTHS = {
    1: 'M8.2 17.4c1.7-2.1 5.9-2.1 7.6 0',
    2: 'M8.4 16.6c1.8-1.3 5.4-1.3 7.2 0',
    3: 'M8.6 16.2h6.8',
    4: 'M8.2 14.9c1.8 2.1 5.8 2.1 7.6 0',
    5: 'M8 14.2c1.6 3.1 6.4 3.1 8 0',
  };

  function face(v) {
    const mouth = MOUTHS[v] || MOUTHS[3];
    const eyes = v === 5
      ? '<path d="M7.6 9.6c.5-.7 1.3-.7 1.8 0M14.6 9.6c.5-.7 1.3-.7 1.8 0"/>'
      : '<circle cx="8.9" cy="9.6" r="1.15" fill="currentColor" stroke="none"/>' +
        '<circle cx="15.1" cy="9.6" r="1.15" fill="currentColor" stroke="none"/>';
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" ' +
      'stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.2"/>' +
      eyes + '<path d="' + mouth + '"/></svg>';
  }

  /* ---------- smooth line + area ---------- */

  function smoothPath(pts) {
    if (pts.length < 2) return '';
    let d = 'M' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1);
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[i + 2] || p2;
      const t = 0.18;
      const c1x = p1[0] + (p2[0] - p0[0]) * t;
      const c1y = p1[1] + (p2[1] - p0[1]) * t;
      const c2x = p2[0] - (p3[0] - p1[0]) * t;
      const c2y = p2[1] - (p3[1] - p1[1]) * t;
      d += ' C' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ',' + c2x.toFixed(1) + ' ' + c2y.toFixed(1) +
        ',' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1);
    }
    return d;
  }

  /* mood chart: last N days, 1..5 scale */
  function moodChart(series, w, h) {
    const pad = { t: 12, r: 8, b: 22, l: 8 };
    const iw = w - pad.l - pad.r;
    const ih = h - pad.t - pad.b;
    const pts = [];
    series.forEach((s, i) => {
      if (s.mood == null) return;
      const x = pad.l + (iw * i) / Math.max(1, series.length - 1);
      const y = pad.t + ih - ((s.mood - 1) / 4) * ih;
      pts.push([x, y]);
    });
    const path = smoothPath(pts);
    const area = pts.length
      ? path + ' L' + pts[pts.length - 1][0].toFixed(1) + ' ' + (pad.t + ih) +
        ' L' + pts[0][0].toFixed(1) + ' ' + (pad.t + ih) + ' Z'
      : '';
    const labels = series.map((s, i) => {
      if (i % 4 !== 0 && i !== series.length - 1) return '';
      const x = pad.l + (iw * i) / Math.max(1, series.length - 1);
      return '<text class="axis" x="' + x.toFixed(1) + '" y="' + (h - 6) + '" text-anchor="middle">' +
        String(parseInt(s.date.slice(8), 10)) + '</text>';
    }).join('');
    const grid = [1, 3, 5].map((v) => {
      const y = pad.t + ih - ((v - 1) / 4) * ih;
      return '<line class="grid-line" x1="' + pad.l + '" x2="' + (w - pad.r) + '" y1="' + y + '" y2="' + y + '"/>';
    }).join('');
    const dots = pts.map((p, i) => (i === pts.length - 1
      ? '<circle class="dot" cx="' + p[0] + '" cy="' + p[1] + '" r="4"/>'
      : '')).join('');
    return '<svg class="chart" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="مزاجك آخر ' + series.length + ' يوم">' +
      '<defs><linearGradient id="mg" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#16894C" stop-opacity=".22"/>' +
      '<stop offset="100%" stop-color="#16894C" stop-opacity="0"/>' +
      '</linearGradient></defs>' +
      grid +
      (area ? '<path d="' + area + '" fill="url(#mg)"/>' : '') +
      (path ? '<path class="line" d="' + path + '"/>' : '') +
      dots + labels + '</svg>';
  }

  /* bars */
  function barChart(data, w, h, highlightLast) {
    const pad = { t: 10, r: 4, b: 20, l: 4 };
    const iw = w - pad.l - pad.r;
    const ih = h - pad.t - pad.b;
    const max = Math.max.apply(null, data.map((d) => d.n)) || 1;
    const bw = Math.min(26, (iw / data.length) * 0.56);
    const step = iw / data.length;
    const bars = data.map((d, i) => {
      const bh = Math.max(3, (d.n / max) * ih);
      const x = pad.l + step * i + (step - bw) / 2;
      const y = pad.t + ih - bh;
      const hot = highlightLast && i === data.length - 1;
      return '<rect class="bar' + (hot ? ' is-hot' : '') + '" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) +
        '" width="' + bw.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="' + Math.min(7, bw / 2) + '"/>';
    }).join('');
    const labels = data.map((d, i) => {
      const x = pad.l + step * i + step / 2;
      return '<text class="axis" x="' + x.toFixed(1) + '" y="' + (h - 5) + '" text-anchor="middle">' + esc(d.d) + '</text>';
    }).join('');
    return '<svg class="chart" viewBox="0 0 ' + w + ' ' + h + '" role="img">' + bars + labels + '</svg>';
  }

  /* ---------- toast / sheet ---------- */

  let toastTimer = null;
  function toast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function closeSheet() {
    const b = document.querySelector('.backdrop');
    if (b) b.remove();
  }

  function sheet(html) {
    closeSheet();
    const root = document.getElementById('sheet-root');
    const b = document.createElement('div');
    b.className = 'backdrop';
    b.setAttribute('data-act', 'close-sheet');
    b.innerHTML = '<div class="sheet" role="dialog" aria-modal="true">' + html + '</div>';
    b.addEventListener('click', (e) => {
      if (e.target === b) closeSheet();
    });
    root.appendChild(b);
  }

  /* ---------- motion ---------- */

  let observer = null;
  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      document.documentElement.classList.add('no-io');
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            observer.unobserve(e.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    }
    els.forEach((el, i) => {
      if (!el.style.transitionDelay) el.style.transitionDelay = Math.min(i * 45, 260) + 'ms';
      observer.observe(el);
    });
    // for screenshots: reveal everything right away
    if (new URLSearchParams(location.search).has('shot')) {
      setTimeout(() => els.forEach((el) => el.classList.add('in')), 60);
    }
  }

  function countUp(el, to, dur) {
    const start = performance.now();
    const from = 0;
    const d = dur || 900;
    function frame(t) {
      const p = Math.min(1, (t - start) / d);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(from + (to - from) * e);
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function initCounters() {
    document.querySelectorAll('[data-count]').forEach((el) => {
      const to = Number(el.getAttribute('data-count'));
      if (new URLSearchParams(location.search).has('shot')) { el.textContent = to; return; }
      countUp(el, to, 1000);
    });
  }

  function afterRender() {
    initReveal();
    initCounters();
  }

  window.UI = { icon, face, esc, n, moodChart, barChart, toast, sheet, closeSheet, afterRender, smoothPath };
})();
