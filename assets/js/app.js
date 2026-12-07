/* ==========================================================================
   صناع الأمل · رفيق التعافي
   App shell: navigation, router, events.
   ========================================================================== */

(function () {
  'use strict';

  const D = window.APP_DATA;
  const S = window.Store;
  const U = window.UI;
  const T = window.DateUtil;
  const icon = U.icon;
  const esc = U.esc;

  const params = new URLSearchParams(location.search);
  const view = document.getElementById('view');

  /* ---------------- shell ---------------- */

  function navItems() {
    return D.nav.map((n) => ({ ...n }));
  }

  function renderSidebar() {
    const el = document.getElementById('sidebar');
    if (!el) return;
    el.innerHTML = `
      <img class="sidebar__logo" src="assets/img/logo-horizontal.png" alt="صناع الأمل">
      <nav class="side-nav" aria-label="التنقل">
        ${navItems().map((n) => `
          <a href="#/${n.id}" data-nav="${n.id}">${icon(n.icon)}<span>${n.label}</span></a>`).join('')}
        <a href="#/center" data-nav="center">${icon('pin')}<span>المركز</span></a>
        <a href="#/dashboard" data-nav="dashboard">${icon('grid')}<span>لوحة المركز</span></a>
      </nav>
      <div class="sidebar__foot">
        <a class="sidebar__sos" href="tel:${D.center.phones[0]}">${icon('phone')} اتصل بالمركز</a>
        <p class="sidebar__note">نسخة تجريبية · بيانات محلية على الجهاز · مفيش بيانات مرضى حقيقية</p>
      </div>`;
  }

  function renderTopbar() {
    const el = document.getElementById('topbar');
    if (!el) return;
    el.innerHTML = `
      <img class="topbar__logo" src="assets/img/logo-horizontal.png" alt="صناع الأمل">
      <span class="topbar__spacer"></span>
      <span class="demo-pill">نسخة تجريبية</span>
      <button class="icon-btn" data-act="menu" aria-label="القائمة">${icon('menu')}</button>`;
  }

  function renderTabbar() {
    const el = document.getElementById('tabbar');
    if (!el) return;
    el.innerHTML = D.nav.map((n) => {
      if (n.sos) {
        return `<a class="tab tab--sos" href="#/sos" data-nav="sos" aria-label="طوارئ">
          <span class="sos-fab">${icon('phone')}</span>
          <span>طوارئ</span>
        </a>`;
      }
      return `<a class="tab" href="#/${n.id}" data-nav="${n.id}">
        ${icon(n.icon)}<span>${n.label}</span>
      </a>`;
    }).join('');
  }

  function setActive(route) {
    const base = route.split('/')[0];
    document.querySelectorAll('[data-nav]').forEach((el) => {
      el.classList.toggle('is-active', el.getAttribute('data-nav') === base);
    });
  }

  /* ---------------- router ---------------- */

  function parseHash() {
    const h = location.hash.replace(/^#\/?/, '');
    return h || 'home';
  }

  function render() {
    if (window.Views2 && window.Views2.stopTimers) window.Views2.stopTimers();

    const route = parseHash();
    const st = S.state;
    let html = '';

    if (!st.profile.onboarded && !route.startsWith('onboarding')) {
      location.hash = '#/onboarding';
      return;
    }

    const [seg, sub] = route.split('/');

    switch (seg) {
      case 'onboarding':
        html = window.Views3.onboarding();
        break;
      case 'home':
        html = window.Views1.home();
        break;
      case 'checkin':
        if (sub === 'done') html = window.Views1.checkinSaved();
        else html = window.Views1.checkin();
        break;
      case 'urges':
        html = sub === 'new' ? window.Views2.urgeFlow() : window.Views2.urges();
        break;
      case 'progress':
        html = window.Views2.progress();
        break;
      case 'learn':
        html = sub ? window.Views3.article(sub) : window.Views3.learn();
        break;
      case 'sos':
        html = window.Views3.sos();
        break;
      case 'center':
        html = window.Views3.center();
        break;
      case 'dashboard':
        html = window.Dashboard.dashboard();
        break;
      default:
        html = window.Views1.home();
    }

    const isOnb = seg === 'onboarding';
    document.body.classList.toggle('is-sos', seg === 'sos');
    document.body.classList.toggle('is-onb', isOnb);
    const shell = document.querySelector('.app');
    if (shell) {
      shell.style.display = isOnb ? 'block' : '';
    }
    if (isOnb) {
      view.style.maxWidth = 'none';
      view.style.padding = '0';
      document.getElementById('tabbar').style.display = 'none';
      document.getElementById('topbar').style.display = 'none';
    } else {
      view.style.maxWidth = '';
      view.style.padding = '';
      document.getElementById('tabbar').style.display = '';
      document.getElementById('topbar').style.display = '';
    }

    view.innerHTML = '<div class="fade-in">' + html + '</div>';
    setActive(route);
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    U.afterRender();
  }

  /* ---------------- settings sheet ---------------- */

  function openMenu() {
    U.sheet(`
      <div class="sheet__grab"></div>
      <h3>القائمة</h3>
      <p class="tiny muted" style="margin-bottom:10px">عرض تجريبي لمركز صناع الأمل · بياناتك على جهازك بس</p>
      <button class="sheet__item" data-act="go" data-to="dashboard">${icon('grid')} لوحة المركز (عرض تجريبي)</button>
      <button class="sheet__item" data-act="go" data-to="center">${icon('pin')} عن المركز وأرقام التواصل</button>
      <button class="sheet__item" data-act="go" data-to="progress">${icon('chart')} تقدمي</button>
      <button class="sheet__item" data-act="reset-demo">${icon('spark')} إعادة تحميل البيانات التجريبية</button>
      <button class="sheet__item" data-act="restart">${icon('pen')} بدء رحلة جديدة من الأول</button>
      <button class="sheet__item" data-act="close-sheet" style="color:var(--muted)">${icon('x')} إغلاق</button>
    `);
  }

  function openBreathe() {
    U.sheet(`
      <div class="sheet__grab"></div>
      <div style="text-align:center;padding:8px 0 4px">
        <h3 style="font-size:18px">دقيقة تنفّس</h3>
        <p class="small muted" style="margin-top:6px">شهيق ٤ ثواني، حبس ٧، زفير ٨. كررها ٥ مرات.</p>
      </div>
      <div class="breath" style="padding:22px 0">
        <div class="breath__ring" style="background:radial-gradient(circle at 50% 40%,rgba(22,137,76,.14),rgba(22,137,76,.03) 60%,transparent 70%);box-shadow:0 0 0 1px var(--mint-200)">
          <div class="breath__phase" style="color:var(--muted)">شهيق · حبس · زفير</div>
          <div class="breath__count num" style="color:var(--g-700)">٤</div>
        </div>
      </div>
      <button class="btn btn--primary btn--block" data-act="close-sheet">خلصت</button>
    `);
  }

  /* ---------------- events ---------------- */

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-act]');
    if (!t) return;
    const act = t.getAttribute('data-act');
    const v = t.getAttribute('data-v');
    const D1 = window.Views1.Draft;
    const D2 = window.Views2.Draft;
    const D3 = window.Views3.Draft;

    switch (act) {
      case 'go': {
        const to = t.getAttribute('data-to');
        if (to) { location.hash = '#/' + to; if (location.hash.endsWith(to)) render(); }
        break;
      }
      case 'close-sheet':
        if (e.target === t) U.closeSheet();
        break;
      case 'menu': openMenu(); break;
      case 'breathe': openBreathe(); break;
      case 'switch-view':
        location.hash = '#/home';
        break;
      case 'reset-demo':
        S.useDemo(); U.closeSheet(); location.hash = '#/home'; render(); U.toast('اتحمّلت البيانات التجريبية');
        break;
      case 'restart':
        S.reset(); U.closeSheet(); location.hash = '#/onboarding'; render();
        break;

      /* check-in */
      case 'quick-mood': {
        window.Views1.startCheckin(Number(v));
        location.hash = '#/checkin'; render();
        break;
      }
      case 'set-mood':
        if (D1.checkin) { D1.checkin.mood = Number(v); render(); }
        break;
      case 'set-sleep':
        if (D1.checkin) { D1.checkin.sleep = Number(v); render(); }
        break;
      case 'toggle-tag': {
        const d = D1.checkin;
        if (!d) break;
        const i = d.tags.indexOf(v);
        if (i >= 0) d.tags.splice(i, 1); else d.tags.push(v);
        render();
        break;
      }
      case 'save-checkin': {
        const d = D1.checkin;
        if (!d || !d.mood) break;
        S.saveCheckin({ ...d });
        location.hash = '#/checkin/done'; render();
        break;
      }

      /* urges */
      case 'urge-new':
        window.Views2.startUrge();
        location.hash = '#/urges/new'; render();
        break;
      case 'urge-next': {
        const u = D2.urge;
        if (!u) break;
        if (u.step === 1 && !u.trigger) break;
        u.step = Math.min(3, u.step + 1);
        render();
        break;
      }
      case 'urge-back': {
        const u = D2.urge;
        if (!u) break;
        if (u.step === 1) { location.hash = '#/urges'; render(); break; }
        u.step -= 1;
        render();
        break;
      }
      case 'urge-trigger': {
        const u = D2.urge;
        if (u) { u.trigger = v; render(); }
        break;
      }
      case 'toggle-step': {
        const u = D2.urge;
        const i = Number(t.getAttribute('data-i'));
        if (!u) break;
        const k = u.steps.indexOf(i);
        if (k >= 0) u.steps.splice(k, 1); else u.steps.push(i);
        render();
        break;
      }
      case 'start-breath':
        window.Views2.startBreath();
        break;
      case 'urge-result': {
        const u = D2.urge;
        if (!u) break;
        S.addUrge({
          at: T.todayISO(),
          intensity: u.intensity,
          trigger: u.trigger,
          steps: u.steps,
          resolved: v === '1',
        });
        D2.urge = null;
        location.hash = '#/urges'; render();
        U.toast(v === '1' ? 'عدّت الموجة ✓' : 'اتسجلت — اتصل بالمركز لو محتاج');
        break;
      }

      /* onboarding */
      case 'onb-next': {
        const o = D3.onb;
        if (!o) break;
        o.step += 1;
        render();
        break;
      }
      case 'onb-back': {
        const o = D3.onb;
        if (!o) break;
        o.step = Math.max(0, o.step - 1);
        render();
        break;
      }
      case 'onb-goal': {
        const o = D3.onb;
        if (o) { o.goalDays = Number(v); render(); }
        break;
      }
      case 'onb-demo':
        S.useDemo();
        location.hash = '#/home'; render();
        break;
      case 'onb-finish': {
        const o = D3.onb;
        S.setProfile({
          name: (o.name || '').trim() || 'صاحبي',
          startDate: o.startDate || T.todayISO(),
          goalDays: o.goalDays,
          why: o.why,
          onboarded: true,
        });
        location.hash = '#/home'; render();
        U.toast('أهلاً بيك · كل يوم بيفرق');
        break;
      }
      default: break;
    }
  });

  document.addEventListener('input', (e) => {
    const t = e.target.closest('[data-act]');
    if (!t) return;
    const act = t.getAttribute('data-act');
    const D1 = window.Views1.Draft;
    const D2 = window.Views2.Draft;
    const D3 = window.Views3.Draft;

    if (act === 'set-craving' && D1.checkin) {
      D1.checkin.craving = Number(t.value);
      const out = document.getElementById('crv');
      if (out) out.textContent = t.value;
      const badge = out && out.parentElement.querySelector('.badge');
      if (badge) {
        const n = Number(t.value);
        badge.textContent = n > 6 ? 'عالية' : n > 4 ? 'متوسطة' : 'منخفضة';
        badge.className = 'badge ' + (n > 6 ? 'badge--red' : n > 4 ? 'badge--amber' : '');
      }
    }
    if (act === 'note' && D1.checkin) D1.checkin.note = t.value;
    if (act === 'urge-intensity' && D2.urge) {
      D2.urge.intensity = Number(t.value);
      const out = document.getElementById('iv');
      if (out) out.textContent = t.value;
    }
    if (act === 'onb-name' && D3.onb) D3.onb.name = t.value;
    if (act === 'onb-why' && D3.onb) D3.onb.why = t.value;
  });

  document.addEventListener('change', (e) => {
    const t = e.target.closest('[data-act]');
    if (!t) return;
    if (t.getAttribute('data-act') === 'onb-date' && window.Views3.Draft.onb) {
      window.Views3.Draft.onb.startDate = t.value;
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') U.closeSheet();
  });

  window.addEventListener('hashchange', render);

  /* ---------------- boot ---------------- */

  function boot() {
    if (params.has('shot')) document.documentElement.classList.add('shot');
    S.load();
    if (params.get('demo') === '1' || params.get('shot') === '1') {
      S.useDemo();
      S.state.profile.onboarded = true;
      S.save();
    }
    // shot helper: open the urge flow at a given step with a prefilled draft
    const us = params.get('urgeStep');
    if (us) {
      window.Views2.Draft.urge = {
        step: Number(us), intensity: 7, trigger: 'ضغط شغل',
        steps: [0, 3], resolved: null, startedAt: Date.now(),
      };
    }
    const ob = params.get('obStep');
    if (ob) {
      window.Views3.Draft.onb = { step: Number(ob), name: 'أحمد', startDate: '2026-11-24', goalDays: 30, why: '' };
    }
    renderSidebar();
    renderTopbar();
    renderTabbar();
    if (!location.hash) location.hash = S.state.profile.onboarded ? '#/home' : '#/onboarding';
    render();

    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  }

  boot();
})();
