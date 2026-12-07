/* GoatCounter — private, cookie-free visit statistics */
(function () {
  if (window.goatcounter && window.goatcounter.count) return;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://esam97147.goatcounter.com/count');
  document.head.appendChild(s);
})();

/* ==========================================================================
   صناع الأمل — نظام الإدارة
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
    search: '<circle cx="11" cy="11" r="6.6"/><path d="M16 16l4.2 4.2"/>',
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

/* ==========================================================================
   صناع الأمل · نظام إدارة المركز
   بيانات تجريبية + مخزن محلي. مفيش سيرفر ومفيش بيانات مرضى حقيقية.
   ========================================================================== */

(function () {
  'use strict';

  const DAY = 86400000;

  function iso(d) {
    const x = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
    return x.toISOString().slice(0, 10);
  }
  const todayISO = () => iso(new Date());
  function parseISO(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
  function addDays(s, n) { const d = parseISO(s); d.setDate(d.getDate() + n); return iso(d); }
  function daysBetween(a, b) { return Math.round((parseISO(b) - parseISO(a)) / DAY); }
  function fmtLong(s) {
    try { return new Intl.DateTimeFormat('ar-EG-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long' }).format(parseISO(s)); }
    catch (e) { return s; }
  }
  function fmtShort(s) {
    try { return new Intl.DateTimeFormat('ar-EG-u-nu-latn', { day: 'numeric', month: 'short' }).format(parseISO(s)); }
    catch (e) { return s; }
  }
  function weekdayShort(s) {
    try { return new Intl.DateTimeFormat('ar-EG-u-nu-latn', { weekday: 'short' }).format(parseISO(s)); }
    catch (e) { return ''; }
  }

  const CENTER = {
    name: 'مركز صناع الأمل',
    sub: 'للطب النفسي وعلاج الإدمان',
    phones: ['01040045111', '01040049333', '01040045333'],
    doctor: 'د. أحمد طارق',
    doctorRole: 'المدير الطبي للمركز',
    hours: 'السبت والاثنين والأربعاء، ٢ ظهرًا – ٩ مساءً',
    booking: 'الحجز متاح على مدار ٢٤ ساعة',
    outpatient: 'جلسات خارجية طوال الأسبوع ما عدا الجمعة',
  };

  CENTER.full = 'مركز صناع الأمل للطب النفسي وعلاج الإدمان';
  CENTER.tagline = 'رعاية نفسية وعلاج إدمان، في مكان بيشبه البيت.';
  CENTER.about = 'مركز صناع الأمل للطب النفسي وعلاج الإدمان بيقدّم رعاية للمرضى في فيلا مستقلة، بغرف فردية ومزدوجة، وقسم VIP، ومساحات للجلوس والحديقة. الفريق الطبي بيتابع كل حالة على حدة، من التقييم الأول لحد برنامج المتابعة بعد الخروج.';
  CENTER.photos = [
    { src: 'assets/img/assets/img/center-garden.jpg', cap: 'الحديقة' },
    { src: 'assets/img/room-twin.jpg', cap: 'غرفة مزدوجة' },
    { src: 'assets/img/room-living.jpg', cap: 'صالة الجلوس' },
    { src: 'assets/img/room-vip.jpg', cap: 'قسم VIP' },
    { src: 'assets/img/room-sitting.jpg', cap: 'منطقة هادية' },
  ];

  const TYPES = ['فردية', 'جماعية', 'تقييم أولي', 'أسرة'];

  const NAMES = [
    ['أحمد سعيد', 29, 'ذكر'], ['محمود عبد الله', 34, 'ذكر'], ['سارة فؤاد', 26, 'أنثى'],
    ['كريم مصطفى', 41, 'ذكر'], ['نورا حسن', 31, 'أنثى'], ['عمرو خالد', 23, 'ذكر'],
    ['هبة سمير', 38, 'أنثى'], ['يوسف إبراهيم', 45, 'ذكر'], ['منة الله رضا', 27, 'أنثى'],
    ['طارق فتحي', 36, 'ذكر'], ['ريم عادل', 22, 'أنثى'], ['حسام الدين', 52, 'ذكر'],
    ['دعاء ماهر', 33, 'أنثى'], ['شريف لطفي', 40, 'ذكر'],
  ];

  const NOTES_POOL = [
    'بيتعامل مع ضغط الشغل أحسن، محتاج يشتغل على النوم.',
    'ذكر إنه رجع يتواصل مع أسرته، تحسن واضح في المزاج.',
    'عنده رغبة متكررة وقت الوحدة بالليل، اتفقنا على خطة بديلة.',
    'منتظم في الأدوية، مفيش أعراض جانبية.',
    'طلب تأجيل جلسة الأسبوع الجاي، اتأجلت.',
    'محتاج متابعة أقرب، الأعراض زادت آخر ٥ أيام.',
    'التزم بجلسات المجموعة، بيشارك بفاعلية.',
    'اشتغلنا على التعرف على المحفزات وتجنبها.',
  ];

  function seed() {
    const t = todayISO();
    const patients = NAMES.map((n, i) => {
      const id = 'p' + (i + 1);
      const lastCheckin = addDays(t, -(i % 5 === 0 ? 4 + (i % 3) : i % 3));
      const apps = [];
      const sessions = [];
      // 3 جلسات سابقة لكل مريض
      const OFF = [2, 8, 15, 22];
      for (let k = 1; k <= 4; k++) {
        const d = addDays(t, -(OFF[k - 1] + (i % 3)));
        sessions.push({
          id: 's' + i + '_' + k, date: d,
          time: ['09:00', '11:30', '13:00', '17:00'][k % 4],
          patientId: id, doctor: k % 3 === 0 ? 'د. منى س.' : CENTER.doctor,
          type: TYPES[(i + k) % 4],
          notes: NOTES_POOL[(i + k) % NOTES_POOL.length],
          attendance: (i + k) % 7 === 0 ? 'غاب' : 'حضر',
        });
      }
      return {
        id,
        code: 'A-' + String(100 + i * 7).slice(-3),
        name: n[0], age: n[1], gender: n[2],
        phone: '0100' + String(4000000 + i * 137913).slice(0, 7),
        since: addDays(t, -(20 + i * 9)),
        status: i % 4 === 0 ? 'خارجي' : 'داخل',
        room: i % 4 === 0 ? '—' : ['فردية', 'مزدوجة', 'VIP'][i % 3] + ' ' + (101 + i),
        doctor: i % 5 === 0 ? 'د. منى س.' : CENTER.doctor,
        lastCheckin,
        urges7: [0, 1, 2, 3, 4][i % 5],
        missed: i % 6 === 0 ? 1 : 0,
        notes: [
          { date: addDays(t, -(3 + i % 4)), by: CENTER.doctor, text: NOTES_POOL[i % NOTES_POOL.length] },
          { date: addDays(t, -(11 + i % 5)), by: 'د. منى س.', text: NOTES_POOL[(i + 3) % NOTES_POOL.length] },
        ],
        sessions,
      };
    });

    const appointments = [];
    const times = ['09:00', '09:40', '10:30', '11:15', '12:00', '13:00', '16:00', '17:00', '18:30'];
    for (let d = 0; d < 7; d++) {
      const date = addDays(t, d);
      const count = d === 0 ? 6 : 3 + (d % 3);
      for (let k = 0; k < count; k++) {
        const p = patients[(d * 3 + k) % patients.length];
        appointments.push({
          id: 'a' + d + '_' + k,
          date, time: times[(k + d) % times.length],
          patientId: p.id,
          doctor: k % 4 === 3 ? 'د. منى س.' : CENTER.doctor,
          type: TYPES[(k + d) % 4],
          status: d === 0 ? (k < 3 ? 'تم' : k === 3 ? 'جاري' : 'جاي') : 'جاي',
        });
      }
    }

    return { patients, appointments, today: t };
  }

  /* ---------------- store ---------------- */

  const KEY = 'sanaa.staff.v2';
  let state = null;

  function load() {
    if (state) return state;
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) { state = JSON.parse(raw); if (state && state.patients) return state; }
    } catch (e) { /* ignore */ }
    state = seed();
    save();
    return state;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }
  function reset() { state = seed(); save(); return state; }

  function patient(id) { return load().patients.find((p) => p.id === id); }
  function appointmentsOn(date) {
    return load().appointments.filter((a) => a.date === date).sort((x, y) => x.time.localeCompare(y.time));
  }
  function sessionsOf(id) {
    const p = patient(id);
    return (p ? p.sessions : []).slice().sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
  }
  function addSession(s) {
    const p = patient(s.patientId);
    if (!p) return;
    p.sessions.push({ id: 's' + Date.now(), ...s });
    save();
  }
  function addAppointment(a) {
    load().appointments.push({ id: 'a' + Date.now(), ...a });
    save();
  }
  function addNote(id, text, by) {
    const p = patient(id);
    if (!p) return;
    p.notes.unshift({ date: todayISO(), by: by || CENTER.doctor, text });
    save();
  }
  function setAppointmentStatus(id, status) {
    const a = load().appointments.find((x) => x.id === id);
    if (a) { a.status = status; save(); }
  }
  function checkin(id) {
    const p = patient(id);
    if (p) { p.lastCheckin = todayISO(); save(); }
  }

  function kpis(date) {
    const st = load();
    const apps = appointmentsOn(date);
    const done = apps.filter((a) => a.status === 'تم').length;
    return {
      sessions: done,
      sessionsTotal: apps.length,
      active: st.patients.filter((p) => p.status === 'داخل').length,
      newRegs: st.patients.filter((p) => daysBetween(p.since, date) <= 7).length,
      attendance: Math.round((st.patients.reduce((n, p) => n + (p.sessions.filter((s) => s.attendance === 'حضر').length / Math.max(p.sessions.length, 1)), 0) / st.patients.length) * 100),
    };
  }

  function alerts() {
    const t = todayISO();
    const out = [];
    load().patients.forEach((p) => {
      const gap = daysBetween(p.lastCheckin, t);
      if (gap >= 3) out.push({ id: p.id, kind: 'غايب عن التسجيل', detail: 'آخر تسجيل قبل ' + gap + ' أيام', weight: gap });
      if (p.urges7 >= 3) out.push({ id: p.id, kind: 'رغبات متكررة', detail: p.urges7 + ' رغبات آخر أسبوع', weight: p.urges7 });
      if (p.missed > 0) out.push({ id: p.id, kind: 'موعد فايت', detail: p.missed + ' موعد من غير حضور', weight: 5 });
    });
    const seen = {};
    return out.sort((a, b) => b.weight - a.weight).filter((a) => {
      if (seen[a.id]) return false;
      seen[a.id] = 1;
      return true;
    });
  }

  function weekly() {
    const t = todayISO();
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = addDays(t, -i);
      const count = load().patients.reduce((n, p) => n + p.sessions.filter((s) => s.date === d && s.attendance === 'حضر').length, 0);
      days.push({ date: d, label: weekdayShort(d), count });
    }
    return days;
  }

  function monthly() {
    const t = todayISO();
    const out = [];
    for (let w = 3; w >= 0; w--) {
      let count = 0;
      for (let d = 0; d < 7; d++) {
        const date = addDays(t, -(w * 7 + d));
        count += load().patients.reduce((n, p) => n + p.sessions.filter((s) => s.date === date).length, 0);
      }
      out.push({ label: w === 0 ? 'الأسبوع ده' : 'قبل ' + w + ' أسبوع', count });
    }
    return out;
  }

  function byType() {
    const counts = {};
    load().patients.forEach((p) => p.sessions.forEach((s) => { counts[s.type] = (counts[s.type] || 0) + 1; }));
    return TYPES.map((t) => ({ type: t, count: counts[t] || 0 }));
  }

  window.StaffData = {
    CENTER, TYPES, load, save, reset, patient, appointmentsOn, sessionsOf, addSession,
    addAppointment, addNote, setAppointmentStatus, checkin, kpis, alerts, weekly, monthly, byType,
  };
  window.DateUtil = { iso, todayISO, parseISO, addDays, daysBetween, fmtLong, fmtShort, weekdayShort };
})();

/* ==========================================================================
   صناع الأمل · نظام إدارة المركز — الشاشات
   ========================================================================== */

(function () {
  'use strict';

  const D = window.StaffData;
  const T = window.DateUtil;
  const U = window.UI;
  const icon = U.icon;
  const esc = U.esc;

  const badge = (s) => {
    const map = { 'تم': 'badge', 'جاي': 'badge badge--gray', 'جاري': 'badge badge--amber', 'غاب': 'badge badge--red' };
    return `<span class="${map[s] || 'badge badge--gray'}">${esc(s)}</span>`;
  };

  /* ---------------- login ---------------- */

  function login() {
    return `
    <div class="login">
      <div class="login__card">
        <img class="login__logo" src="assets/img/logo-horizontal.png" alt="صناع الأمل">
        <h1 class="login__t">نظام الإدارة</h1>
        <p class="login__s">لوحة الفريق الطبي والإداري</p>

        <form class="stack" data-form="login">
          <label class="field">
            <span class="field__k">رقم الموبايل</span>
            <input class="input num" name="phone" inputmode="tel" value="01040045111" autocomplete="username">
          </label>
          <label class="field">
            <span class="field__k">كلمة المرور</span>
            <input class="input" name="pass" type="password" value="sanaa2026" autocomplete="current-password">
          </label>
          <button class="btn btn--primary btn--block" type="submit">${icon('lock')} دخول</button>
          <p class="login__demo">نسخة تجريبية · بيانات الدخول <span class="num" dir="ltr">01040045111 / sanaa2026</span></p>
        </form>

        <p class="login__note">كل البيانات تجريبية ومحفوظة على الجهاز. مفيش بيانات مرضى حقيقية.</p>
      </div>
    </div>`;
  }

  /* ---------------- dashboard ---------------- */

  function dashboard() {
    const t = T.todayISO();
    const k = D.kpis(t);
    const apps = D.appointmentsOn(t);
    const alerts = D.alerts().slice(0, 6);

    return `
    <div class="stack">
      <div class="page-head">
        <div>
          <p class="eyebrow">${esc(T.fmtLong(t))}</p>
          <h1 class="page-title">لوحة المركز</h1>
        </div>
        <button class="btn btn--soft btn--sm" data-act="go" data-to="appointments">${icon('calendar')} المواعيد</button>
      </div>

      <div class="kpis">
        <div class="kpi"><span class="kpi__k">جلسات النهاردة</span><span class="kpi__v num">${k.sessions}<span class="kpi__of">/${k.sessionsTotal}</span></span><span class="kpi__d">${k.sessionsTotal - k.sessions} لسه جاي</span></div>
        <div class="kpi"><span class="kpi__k">مرضى نشطين</span><span class="kpi__v num">${k.active}</span><span class="kpi__d">داخل المركز</span></div>
        <div class="kpi"><span class="kpi__k">تسجيلات جديدة</span><span class="kpi__v num">${k.newRegs}</span><span class="kpi__d">آخر ٧ أيام</span></div>
        <div class="kpi"><span class="kpi__k">نسبة الحضور</span><span class="kpi__v num">${k.attendance}%</span><span class="kpi__d">متوسط الفريق</span></div>
      </div>

      <section class="card">
        <div class="card-head"><h2>مواعيد النهاردة</h2><span class="eyebrow">${apps.length} موعد</span></div>
        <div class="list">
          ${apps.map((a) => {
            const p = D.patient(a.patientId);
            return `<div class="row">
              <span class="row__time num">${esc(a.time)}</span>
              <div class="row__b">
                <div class="row__t">${esc(p ? p.name : '—')} <span class="row__code num">${esc(p ? p.code : '')}</span></div>
                <div class="row__s">${esc(a.type)} · ${esc(a.doctor)}</div>
              </div>
              ${badge(a.status)}
              ${a.status !== 'تم' && a.status !== 'غاب'
                ? `<button class="icon-btn icon-btn--sm" data-act="appt-done" data-id="${a.id}" title="تم">${icon('check')}</button>` : ''}
            </div>`;
          }).join('') || '<p class="empty">مفيش مواعيد النهاردة</p>'}
        </div>
      </section>

      <section class="card">
        <div class="card-head"><h2>محتاجين متابعة</h2><span class="eyebrow">${alerts.length}</span></div>
        <div class="list">
          ${alerts.map((a) => {
            const p = D.patient(a.id);
            return `<a class="row" href="#/patients/${a.id}">
              <div class="row__ic row__ic--warn">${icon('alert')}</div>
              <div class="row__b">
                <div class="row__t">${esc(p.name)} <span class="row__code num">${esc(p.code)}</span></div>
                <div class="row__s">${esc(a.kind)} · ${esc(a.detail)}</div>
              </div>
              <span class="row__chev">${icon('chev')}</span>
            </a>`;
          }).join('') || '<p class="empty">كل المتابعات مظبوطة</p>'}
        </div>
      </section>

      <section class="card card--hours">
        <div class="card-head"><h2>مواعيد العيادة</h2><span class="eyebrow">من المركز</span></div>
        <div class="hours">
          <div class="hours__row"><span class="hours__k">${icon('stethoscope')} الكشف</span><span class="hours__v">${esc(D.CENTER.hours)}</span></div>
          <div class="hours__row"><span class="hours__k">${icon('users')} الطبيب</span><span class="hours__v">${esc(D.CENTER.doctor)} — ${esc(D.CENTER.doctorRole)}</span></div>
          <div class="hours__row"><span class="hours__k">${icon('clock')} الحجز</span><span class="hours__v">${esc(D.CENTER.booking)}</span></div>
          <div class="hours__row"><span class="hours__k">${icon('calendar')} خارجي</span><span class="hours__v">${esc(D.CENTER.outpatient)}</span></div>
        </div>
        <a class="btn btn--primary btn--block" href="tel:${D.CENTER.phones[0]}">${icon('phone')} خط الحجز ${esc(D.CENTER.phones[0])}</a>
      </section>
    </div>`;
  }

  /* ---------------- patients ---------------- */

  function patients(q, filter) {
    const all = D.load().patients;
    const query = (q || '').trim();
    const list = all.filter((p) => {
      const okQ = !query || p.name.includes(query) || p.code.toLowerCase().includes(query.toLowerCase()) || p.phone.includes(query);
      const okF = !filter || filter === 'الكل' || p.status === filter;
      return okQ && okF;
    });

    return `
    <div class="stack">
      <div class="page-head">
        <div><p class="eyebrow">${all.length} ملف</p><h1 class="page-title">المرضى</h1></div>
      </div>

      <div class="search">
        ${icon('search')}
        <input class="input" placeholder="ابحث بالاسم أو الكود أو الموبايل" value="${esc(query)}" data-search="patients">
      </div>

      <div class="chips">
        ${['الكل', 'داخل', 'خارجي'].map((f) => `<button class="chip ${(!filter && f === 'الكل') || filter === f ? 'is-on' : ''}" data-filter="patients" data-v="${f}">${f}</button>`).join('')}
      </div>

      <section class="card">
        <div class="list">
          ${list.map((p) => `
            <a class="row" href="#/patients/${p.id}">
              <div class="avatar">${esc(p.name.slice(0, 1))}</div>
              <div class="row__b">
                <div class="row__t">${esc(p.name)} <span class="row__code num">${esc(p.code)}</span></div>
                <div class="row__s">${p.age} سنة · ${esc(p.status)}${p.room !== '—' ? ' · ' + esc(p.room) : ''} · ${esc(p.doctor)}</div>
              </div>
              ${p.urges7 >= 3 ? '<span class="dot dot--red"></span>' : ''}
              <span class="row__chev">${icon('chev')}</span>
            </a>`).join('') || '<p class="empty">مفيش نتايج مطابقة</p>'}
        </div>
      </section>
    </div>`;
  }

  /* ---------------- patient file ---------------- */

  function patientView(id) {
    const p = D.patient(id);
    if (!p) return '<div class="card"><p class="empty">الملف مش موجود</p></div>';
    const sessions = D.sessionsOf(id);
    const attended = sessions.filter((s) => s.attendance === 'حضر').length;
    const rate = sessions.length ? Math.round((attended / sessions.length) * 100) : 0;
    const gap = T.daysBetween(p.lastCheckin, T.todayISO());

    return `
    <div class="stack">
      <a class="back" href="#/patients">${icon('chev')} كل المرضى</a>

      <section class="card card--file">
        <div class="file-head">
          <div class="avatar avatar--lg">${esc(p.name.slice(0, 1))}</div>
          <div class="file-head__b">
            <h1 class="page-title">${esc(p.name)}</h1>
            <p class="row__s">${esc(p.code)} · ${p.age} سنة · ${esc(p.gender)} · ${esc(p.status)}</p>
          </div>
          ${badge(p.status === 'داخل' ? 'جاري' : 'جاي')}
        </div>

        <div class="file-actions">
          <button class="btn btn--primary btn--sm" data-act="session-for" data-id="${p.id}">${icon('plus')} تسجيل جلسة</button>
          <button class="btn btn--soft btn--sm" data-act="appt-for" data-id="${p.id}">${icon('calendar')} حجز موعد</button>
          <button class="btn btn--ghost btn--sm" data-act="checkin" data-id="${p.id}">${icon('check')} تسجيل حضور</button>
          <a class="btn btn--ghost btn--sm" href="tel:${p.phone}">${icon('phone')} اتصال</a>
        </div>

        <div class="file-grid">
          <div><span class="k">الموبايل</span><span class="v num">${esc(p.phone)}</span></div>
          <div><span class="k">الطبيب</span><span class="v">${esc(p.doctor)}</span></div>
          <div><span class="k">الغرفة</span><span class="v">${esc(p.room)}</span></div>
          <div><span class="k">بدأ المتابعة</span><span class="v">${esc(T.fmtShort(p.since))}</span></div>
          <div><span class="k">آخر تسجيل</span><span class="v ${gap >= 3 ? 'warn' : ''}">${gap === 0 ? 'النهاردة' : 'قبل ' + gap + ' أيام'}</span></div>
          <div><span class="k">رغبات آخر أسبوع</span><span class="v num ${p.urges7 >= 3 ? 'warn' : ''}">${p.urges7}</span></div>
        </div>

        <div class="attend">
          <div class="attend__top"><span>نسبة الحضور</span><span class="num">${rate}%</span></div>
          <div class="attend__bar"><span style="width:${rate}%"></span></div>
          <p class="tiny muted">${attended} حضور من ${sessions.length} جلسة</p>
        </div>
      </section>

      <section class="card">
        <div class="card-head"><h2>سجل الجلسات</h2><span class="eyebrow">${sessions.length}</span></div>
        <div class="table-wrap">
          <table class="table">
            <thead><tr><th>التاريخ</th><th>النوع</th><th>الطبيب</th><th>الحضور</th></tr></thead>
            <tbody>
              ${sessions.map((s) => `<tr>
                <td class="num">${esc(T.fmtShort(s.date))} · ${esc(s.time)}</td>
                <td>${esc(s.type)}</td>
                <td>${esc(s.doctor)}</td>
                <td>${badge(s.attendance === 'حضر' ? 'تم' : 'غاب')}</td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <section class="card">
        <div class="card-head"><h2>ملاحظات الفريق</h2><span class="eyebrow">${p.notes.length}</span></div>
        <div class="stack">
          ${p.notes.map((n) => `<div class="note">
            <p class="note__t">${esc(n.text)}</p>
            <p class="note__m">${esc(n.by)} · ${esc(T.fmtShort(n.date))}</p>
          </div>`).join('') || '<p class="empty">مفيش ملاحظات</p>'}
        </div>
        <form class="note-form" data-form="note" data-id="${p.id}">
          <textarea class="input" name="text" rows="2" placeholder="أضف ملاحظة عن الحالة…"></textarea>
          <button class="btn btn--primary btn--sm" type="submit">${icon('pen')} إضافة</button>
        </form>
      </section>
    </div>`;
  }

  /* ---------------- appointments ---------------- */

  function appointments(dayOffset) {
    const t = T.todayISO();
    const off = Number(dayOffset || 0);
    const date = T.addDays(t, off);
    const list = D.appointmentsOn(date);
    const patients = D.load().patients;

    return `
    <div class="stack">
      <div class="page-head">
        <div><p class="eyebrow">${esc(T.fmtLong(date))}</p><h1 class="page-title">المواعيد</h1></div>
        <button class="btn btn--primary btn--sm" data-act="appt-new">${icon('plus')} حجز موعد</button>
      </div>

      <div class="dpick" role="tablist">
        ${[0, 1, 2, 3, 4, 5, 6].map((d) => {
          const dt = T.addDays(t, d);
          return `<button class="dpick__b ${d === off ? 'is-on' : ''}" data-day="${d}">${d === 0 ? 'النهاردة' : d === 1 ? 'بكرة' : esc(T.weekdayShort(dt))}<span class="dpick__d num">${esc(T.fmtShort(dt))}</span></button>`;
        }).join('')}
      </div>

      <section class="card">
        <div class="card-head"><h2>جدول اليوم</h2><span class="eyebrow">${list.length} موعد</span></div>
        <div class="list">
          ${list.map((a) => {
            const p = D.patient(a.patientId);
            return `<div class="row">
              <span class="row__time num">${esc(a.time)}</span>
              <div class="row__b">
                <div class="row__t"><a href="#/patients/${a.patientId}">${esc(p ? p.name : '—')}</a> <span class="row__code num">${esc(p ? p.code : '')}</span></div>
                <div class="row__s">${esc(a.type)} · ${esc(a.doctor)}</div>
              </div>
              ${badge(a.status)}
              ${a.status === 'جاي' ? `<button class="icon-btn icon-btn--sm" data-act="appt-done" data-id="${a.id}" title="تم الحضور">${icon('check')}</button>` : ''}
            </div>`;
          }).join('') || '<p class="empty">مفيش مواعيد في اليوم ده</p>'}
        </div>
      </section>

      <section class="card card--hours">
        <div class="card-head"><h2>مواعيد العيادة</h2><span class="eyebrow">من المركز</span></div>
        <div class="hours">
          <div class="hours__row"><span class="hours__k">${icon('stethoscope')} الكشف</span><span class="hours__v">${esc(D.CENTER.hours)}</span></div>
          <div class="hours__row"><span class="hours__k">${icon('users')} الطبيب</span><span class="hours__v">${esc(D.CENTER.doctor)} — ${esc(D.CENTER.doctorRole)}</span></div>
          <div class="hours__row"><span class="hours__k">${icon('clock')} الحجز</span><span class="hours__v">${esc(D.CENTER.booking)}</span></div>
          <div class="hours__row"><span class="hours__k">${icon('calendar')} خارجي</span><span class="hours__v">${esc(D.CENTER.outpatient)}</span></div>
        </div>
      </section>

      <form class="card form" data-form="appointment">
        <div class="card-head"><h2>حجز موعد جديد</h2></div>
        <label class="field"><span class="field__k">المريض</span>
          <select class="input" name="patientId">
            ${patients.map((p) => `<option value="${p.id}">${esc(p.name)} — ${esc(p.code)}</option>`).join('')}
          </select>
        </label>
        <div class="form__row">
          <label class="field"><span class="field__k">التاريخ</span><input class="input num" type="date" name="date" value="${date}"></label>
          <label class="field"><span class="field__k">الساعة</span><input class="input num" type="time" name="time" value="16:00"></label>
        </div>
        <div class="form__row">
          <label class="field"><span class="field__k">النوع</span>
            <select class="input" name="type">${D.TYPES.map((x) => `<option>${x}</option>`).join('')}</select>
          </label>
          <label class="field"><span class="field__k">الطبيب</span>
            <select class="input" name="doctor"><option>${esc(D.CENTER.doctor)}</option><option>د. منى س.</option></select>
          </label>
        </div>
        <button class="btn btn--primary btn--block" type="submit">${icon('calendar')} احجز</button>
      </form>
    </div>`;
  }

  /* ---------------- sessions ---------------- */

  function sessions() {
    const t = T.todayISO();
    const patients = D.load().patients;
    const recent = patients.flatMap((p) => D.sessionsOf(p.id).map((s) => ({ ...s, name: p.name, code: p.code })))
      .sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time)).slice(0, 12);

    return `
    <div class="stack">
      <div class="page-head"><div><p class="eyebrow">تسجيل ومتابعة</p><h1 class="page-title">الجلسات</h1></div></div>

      <form class="card form" data-form="session">
        <div class="card-head"><h2>تسجيل جلسة</h2></div>
        <label class="field"><span class="field__k">المريض</span>
          <select class="input" name="patientId">${patients.map((p) => `<option value="${p.id}">${esc(p.name)} — ${esc(p.code)}</option>`).join('')}</select>
        </label>
        <div class="form__row">
          <label class="field"><span class="field__k">التاريخ</span><input class="input num" type="date" name="date" value="${t}"></label>
          <label class="field"><span class="field__k">الساعة</span><input class="input num" type="time" name="time" value="17:00"></label>
        </div>
        <div class="form__row">
          <label class="field"><span class="field__k">النوع</span>
            <select class="input" name="type">${D.TYPES.map((x) => `<option>${x}</option>`).join('')}</select>
          </label>
          <label class="field"><span class="field__k">الطبيب</span>
            <select class="input" name="doctor"><option>${esc(D.CENTER.doctor)}</option><option>د. منى س.</option></select>
          </label>
        </div>
        <label class="field"><span class="field__k">الحضور</span>
          <select class="input" name="attendance"><option>حضر</option><option>غاب</option></select>
        </label>
        <label class="field"><span class="field__k">ملاحظات الجلسة</span>
          <textarea class="input" name="notes" rows="3" placeholder="اكتب ملخص الجلسة والخطة…"></textarea>
        </label>
        <button class="btn btn--primary btn--block" type="submit">${icon('check')} حفظ الجلسة</button>
      </form>

      <section class="card">
        <div class="card-head"><h2>آخر الجلسات</h2><span class="eyebrow">${recent.length}</span></div>
        <div class="list">
          ${recent.map((s) => `<a class="row" href="#/patients/${s.patientId}">
            <span class="row__time num">${esc(T.fmtShort(s.date))}</span>
            <div class="row__b">
              <div class="row__t">${esc(s.name)} <span class="row__code num">${esc(s.code)}</span></div>
              <div class="row__s">${esc(s.type)} · ${esc(s.doctor)}</div>
            </div>
            ${badge(s.attendance === 'حضر' ? 'تم' : 'غاب')}
          </a>`).join('')}
        </div>
      </section>
    </div>`;
  }

  /* ---------------- reports ---------------- */

  function bars(items, max) {
    const m = max || Math.max(...items.map((i) => i.count), 1);
    return `<div class="bars">
      ${items.map((i) => `<div class="bar">
        <span class="bar__v num">${i.count}</span>
        <span class="bar__f" style="height:${Math.max(6, Math.round((i.count / m) * 100))}%"></span>
        <span class="bar__l">${esc(i.label)}</span>
      </div>`).join('')}
    </div>`;
  }

  function reports() {
    const t = T.todayISO();
    const k = D.kpis(t);
    const week = D.weekly();
    const month = D.monthly();
    const types = D.byType();
    const total = week.reduce((n, d) => n + d.count, 0);

    return `
    <div class="stack">
      <div class="page-head"><div><p class="eyebrow">آخر ٣٠ يوم</p><h1 class="page-title">التقارير</h1></div></div>

      <div class="kpis kpis--3">
        <div class="kpi"><span class="kpi__k">جلسات الأسبوع</span><span class="kpi__v num">${total}</span></div>
        <div class="kpi"><span class="kpi__k">نسبة الحضور</span><span class="kpi__v num">${k.attendance}%</span></div>
        <div class="kpi"><span class="kpi__k">مرضى نشطين</span><span class="kpi__v num">${k.active}</span></div>
      </div>

      <section class="card">
        <div class="card-head"><h2>الجلسات آخر ٧ أيام</h2></div>
        ${bars(week)}
      </section>

      <section class="card">
        <div class="card-head"><h2>آخر ٤ أسابيع</h2></div>
        ${bars(month)}
      </section>

      <section class="card">
        <div class="card-head"><h2>توزيع أنواع الجلسات</h2></div>
        <div class="types">
          ${types.map((x) => `<div class="types__row">
            <span class="types__k">${esc(x.type)}</span>
            <span class="types__bar"><span style="width:${Math.round((x.count / Math.max(...types.map((y) => y.count), 1)) * 100)}%"></span></span>
            <span class="types__v num">${x.count}</span>
          </div>`).join('')}
        </div>
      </section>

      <p class="tiny muted center">الأرقام دي من بيانات تجريبية على الجهاز — مفيش بيانات مرضى حقيقية.</p>
    </div>`;
  }


  /* ---------------- landing (public center page) ---------------- */

  function center() {
    return `
    <div class="land">
      <header class="land-top">
        <img class="land-logo" src="assets/img/logo-horizontal.png" alt="صناع الأمل">
        <a class="btn btn--primary btn--sm" href="#/staff">${icon('lock')} دخول الفريق</a>
      </header>

      <section class="land-hero">
        <img class="land-hero__img" src="assets/img/assets/img/center-garden.jpg" alt="مركز صناع الأمل">
        <div class="land-hero__in">
          <h1 class="land-hero__t">${esc(D.CENTER.full)}</h1>
          <p class="land-hero__s">${esc(D.CENTER.tagline)}</p>
          <div class="land-hero__act">
            <a class="btn btn--lime" href="tel:${D.CENTER.phones[0]}">${icon('phone')} احجز مكالمة</a>
            <a class="btn btn--ghost-light" href="#/staff">${icon('grid')} لوحة الفريق</a>
          </div>
        </div>
      </section>

      <section class="card">
        <div class="card-head"><h2>عن المركز</h2><span class="eyebrow">من المركز</span></div>
        <p class="land-about">${esc(D.CENTER.about)}</p>
      </section>

      <section class="card card--hours">
        <div class="card-head"><h2>المواعيد والحجز</h2><span class="eyebrow">من المركز</span></div>
        <div class="hours">
          <div class="hours__row"><span class="hours__k">${icon('clock')} الحجز</span><span class="hours__v">${esc(D.CENTER.booking)}</span></div>
          <div class="hours__row"><span class="hours__k">${icon('stethoscope')} الكشف</span><span class="hours__v">${esc(D.CENTER.hours)}</span></div>
          <div class="hours__row"><span class="hours__k">${icon('users')} الطبيب</span><span class="hours__v">${esc(D.CENTER.doctor)} — ${esc(D.CENTER.doctorRole)}</span></div>
          <div class="hours__row"><span class="hours__k">${icon('calendar')} خارجي</span><span class="hours__v">${esc(D.CENTER.outpatient)}</span></div>
        </div>
      </section>

      <div class="section-head"><h2>من جوه المركز</h2><span class="eyebrow">صور المكان</span></div>
      <div class="gallery">
        ${D.CENTER.photos.map((ph) => `<figure><img src="${ph.src}" alt="${esc(ph.cap)}" loading="lazy"><figcaption>${esc(ph.cap)}</figcaption></figure>`).join('')}
      </div>

      <section class="card">
        <div class="card-head"><h2>التواصل</h2><span class="eyebrow">${D.CENTER.phones.length} أرقام</span></div>
        <div class="stack">
          ${D.CENTER.phones.map((ph) => `<a class="row" href="tel:${ph}">
            <div class="row__ic">${icon('phone')}</div>
            <div class="row__b"><div class="row__t num" dir="ltr">${ph}</div><div class="row__s">اتصال مباشر</div></div>
            <span class="badge">اتصال</span>
          </a>`).join('')}
        </div>
      </section>

      <p class="tiny muted center">الصور دي من المركز. النظام ده عرض تجريبي وبياناته وهمية — مفيش بيانات مرضى حقيقية.</p>
    </div>`;
  }

  window.StaffViews = { login, dashboard, patients, patientView, appointments, sessions, reports, center };

})();

/* ==========================================================================
   صناع الأمل · الموقع العام + نظام إدارة المركز
   ========================================================================== */

(function () {
  'use strict';

  const D = window.StaffData;
  const V = window.StaffViews;
  const U = window.UI;
  const T = window.DateUtil;
  const icon = U.icon;
  const esc = U.esc;

  const view = document.getElementById('view');
  const AUTH_KEY = 'sanaa.staff.auth';

  const NAV = [
    { id: 'dashboard', label: 'اللوحة', icon: 'grid' },
    { id: 'patients', label: 'المرضى', icon: 'users' },
    { id: 'appointments', label: 'المواعيد', icon: 'calendar' },
    { id: 'sessions', label: 'الجلسات', icon: 'stethoscope' },
    { id: 'reports', label: 'التقارير', icon: 'chart' },
  ];

  let ui = { q: '', filter: 'الكل', day: 0 };

  const SHOT = new URLSearchParams(location.search).has('shot');
  const authed = () => {
    if (SHOT) return true;
    try { return localStorage.getItem(AUTH_KEY) === '1'; } catch (e) { return false; }
  };
  const setAuth = (v) => { try { localStorage.setItem(AUTH_KEY, v ? '1' : '0'); } catch (e) { /* ignore */ } };

  /* ---------------- shell ---------------- */

  function renderShell(inStaff) {
    const showStaff = inStaff && authed();
    document.body.classList.toggle('is-land', !inStaff);
    document.body.classList.toggle('is-login', inStaff && !authed());

    const side = document.getElementById('sidebar');
    if (side) {
      side.innerHTML = showStaff ? `
        <img class="sidebar__logo" src="assets/img/logo-horizontal.png" alt="صناع الأمل">
        <nav class="side-nav">
          ${NAV.map((n) => `<a href="#/staff/${n.id}" data-nav="${n.id}">${icon(n.icon)}<span>${n.label}</span></a>`).join('')}
          <a href="#/" data-nav="site">${icon('home')}<span>الموقع</span></a>
        </nav>
        <div class="sidebar__foot">
          <p class="sidebar__who">${esc(D.CENTER.name)}<br><span>${esc(D.CENTER.sub)}</span></p>
          <button class="sidebar__out" data-act="logout">${icon('lock')} خروج</button>
          <p class="sidebar__note">نسخة تجريبية · بيانات محلية · مفيش بيانات مرضى حقيقية</p>
        </div>` : '';
    }

    const top = document.getElementById('topbar');
    if (top) {
      top.innerHTML = showStaff ? `
        <a class="topbar__back" href="#/">${icon('chev')} الموقع</a>
        <span class="topbar__spacer"></span>
        <span class="demo-pill">نسخة تجريبية</span>
        <button class="icon-btn" data-act="logout" aria-label="خروج">${icon('lock')}</button>` : '';
    }

    const tab = document.getElementById('tabbar');
    if (tab) {
      tab.innerHTML = showStaff ? NAV.map((n) => `
        <a class="tab" href="#/staff/${n.id}" data-nav="${n.id}">${icon(n.icon)}<span>${n.label}</span></a>`).join('') : '';
    }
  }

  /* ---------------- router ---------------- */

  function parse() {
    const h = location.hash.replace(/^#\/?/, '');
    const parts = h.split('/').filter(Boolean);
    if (parts[0] === 'staff') {
      const name = parts[1] || 'dashboard';
      return { staff: true, name, arg: parts[2] || '' };
    }
    return { staff: false, name: 'center', arg: '' };
  }

  function render() {
    const r = parse();
    renderShell(r.staff);

    let html = '';
    if (!r.staff) {
      html = V.center();
    } else if (!authed()) {
      html = V.login();
    } else {
      switch (r.name) {
        case 'patients': html = r.arg ? V.patientView(r.arg) : V.patients(ui.q, ui.filter); break;
        case 'appointments': html = V.appointments(ui.day); break;
        case 'sessions': html = V.sessions(); break;
        case 'reports': html = V.reports(); break;
        default: html = V.dashboard();
      }
    }

    view.innerHTML = html;
    window.scrollTo(0, 0);

    document.querySelectorAll('[data-nav]').forEach((el) => {
      const base = r.name === 'patients' && r.arg ? 'patients' : r.name;
      el.classList.toggle('is-on', el.dataset.nav === base);
    });
  }

  /* ---------------- toast ---------------- */

  function toast(msg) {
    const el = document.createElement('div');
    el.className = 'toast toast--on';
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => el.classList.remove('toast--on'), 2200);
    setTimeout(() => el.remove(), 2600);
  }

  /* ---------------- events ---------------- */

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-act]');
    if (t) {
      const act = t.dataset.act;
      if (act === 'logout') { setAuth(false); location.hash = '#/staff'; render(); return; }
      if (act === 'appt-done') { D.setAppointmentStatus(t.dataset.id, 'تم'); toast('اتسجل الحضور'); render(); return; }
      if (act === 'checkin') { D.checkin(t.dataset.id); toast('اتسجل حضور المريض النهاردة'); render(); return; }
      if (act === 'session-for') { location.hash = '#/staff/sessions'; return; }
      if (act === 'appt-for' || act === 'appt-new') {
        location.hash = '#/staff/appointments';
        setTimeout(() => document.querySelector('[data-form="appointment"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 120);
        return;
      }
      return;
    }

    const chip = e.target.closest('[data-filter]');
    if (chip) { ui.filter = chip.dataset.v; render(); return; }

    const seg = e.target.closest('[data-day]');
    if (seg) { ui.day = Number(seg.dataset.day); render(); return; }

    if (e.target.closest('[data-install]')) { promptInstall(); return; }
  });

  document.addEventListener('input', (e) => {
    const s = e.target.closest('[data-search]');
    if (s) {
      ui.q = s.value;
      const p = s.selectionStart;
      render();
      const el = document.querySelector('[data-search]');
      if (el) { el.focus(); el.setSelectionRange(p, p); }
    }
  });

  document.addEventListener('submit', (e) => {
    const f = e.target.closest('[data-form]');
    if (!f) return;
    e.preventDefault();
    const data = Object.fromEntries(new FormData(f).entries());
    const kind = f.dataset.form;

    if (kind === 'login') {
      if (data.phone && data.pass) {
        setAuth(true);
        location.hash = '#/staff/dashboard';
        render();
        toast('أهلًا بيك في نظام المركز');
      } else {
        toast('اكتب رقم الموبايل وكلمة المرور');
      }
      return;
    }
    if (kind === 'note') {
      if (!data.text || !data.text.trim()) { toast('اكتب الملاحظة الأول'); return; }
      D.addNote(f.dataset.id, data.text.trim());
      toast('الملاحظة اتضافت');
      render();
      return;
    }
    if (kind === 'appointment') {
      D.addAppointment({ patientId: data.patientId, date: data.date, time: data.time, type: data.type, doctor: data.doctor, status: 'جاي' });
      toast('الموعد اتحجز');
      render();
      return;
    }
    if (kind === 'session') {
      D.addSession({
        patientId: data.patientId, date: data.date, time: data.time,
        type: data.type, doctor: data.doctor, attendance: data.attendance,
        notes: (data.notes || '').trim(),
      });
      toast('الجلسة اتسجلت');
      render();
      return;
    }
  });

  /* ---------------- PWA install ---------------- */

  let deferred = null;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferred = e;
    const b = document.getElementById('install');
    if (b) b.hidden = false;
  });

  function promptInstall() {
    const b = document.getElementById('install');
    if (deferred) {
      deferred.prompt();
      deferred = null;
      if (b) b.hidden = true;
    } else {
      toast('من قائمة المتصفح اختار «إضافة إلى الشاشة الرئيسية»');
    }
  }

  window.addEventListener('appinstalled', () => {
    const b = document.getElementById('install');
    if (b) b.hidden = true;
    toast('التطبيق اتضاف على شاشتك');
  });

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => navigator.serviceWorker.register('service-worker.js').catch(() => {}));
  }

  window.addEventListener('hashchange', render);
  render();
})();
