/* ==========================================================================
   صناع الأمل · رفيق التعافي
   Patient views — part 1: home + daily check-in
   ========================================================================== */

(function () {
  'use strict';

  const D = window.APP_DATA;
  const S = window.Store;
  const U = window.UI;
  const T = window.DateUtil;
  const icon = U.icon;
  const esc = U.esc;

  const Draft = {
    checkin: null,
  };

  function greeting() {
    const h = new Date().getHours();
    if (h < 12) return 'صباح الخير';
    if (h < 18) return 'مساء الخير';
    return 'مساء الخير';
  }

  /* ---------------- ring ---------------- */

  function ring(days, pct, size) {
    const R = 52;
    const C = 2 * Math.PI * R;
    const off = C * (1 - Math.min(1, pct / 100));
    return `
      <div class="ring">
        <svg viewBox="0 0 118 118" aria-hidden="true">
          <circle class="ring__bg" cx="59" cy="59" r="${R}"/>
          <circle class="ring__fg" cx="59" cy="59" r="${R}"
            stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/>
        </svg>
        <div class="ring__inner">
          <div class="ring__num num" data-count="${days}">${days}</div>
          <div class="ring__unit">يوم نظيف</div>
        </div>
      </div>`;
  }

  /* ---------------- home ---------------- */

  function home() {
    const p = S.state.profile;
    const today = T.todayISO();
    const days = S.cleanDays();
    const next = S.nextMilestone();
    const prev = [...D.milestones].reverse().find((m) => m <= days) || 0;
    const pct = next ? Math.min(100, ((days - prev) / (next - prev)) * 100) : 100;
    const checkin = S.checkinFor(today);
    const week = S.lastDays(7);
    const tip = D.tips[days % D.tips.length];
    const money = S.moneySaved();
    const streak = S.streak();

    const promptCard = checkin
      ? `<section class="card reveal">
          <div class="card-head">
            <h3>تسجيل النهاردة</h3>
            <span class="badge">تم ✓</span>
          </div>
          <div class="row" style="border:0;padding:0;background:none">
            <div class="row__ic">${icon('check')}</div>
            <div class="row__b">
              <div class="row__t">${esc(D.moods.find((m) => m.v === checkin.mood)?.label || '')} · رغبة ${checkin.craving}/9</div>
              <div class="row__s">شكرًا إنك سجلت النهاردة.</div>
            </div>
            <button class="btn btn--sm btn--ghost" data-act="go" data-to="checkin">تعديل</button>
          </div>
        </section>`
      : `<section class="card reveal">
          <div class="card-head">
            <h3>إزاي حاسس النهاردة؟</h3>
            <span class="eyebrow">دقيقة واحدة</span>
          </div>
          <div class="moods">
            ${D.moods.map((m) => `<button class="mood" data-act="quick-mood" data-v="${m.v}" aria-label="${m.label}">
              <span class="face">${U.face(m.v)}</span>${m.label}</button>`).join('')}
          </div>
          <p class="tiny muted" style="margin-top:12px">التسجيل اليومي بيرسم نمطك على المدى، وبيخلي الرغبات أسهل في التوقع.</p>
        </section>`;

    return `
    <div class="home">
      <section class="hero home__hero reveal">
        <img class="hero__img" src="assets/img/assets/img/center-garden.jpg" alt="حديقة مركز صناع الأمل">
        <div class="hero__scrim"></div>
        <div class="hero__in">
          <div class="hero__brand">
            <img src="assets/img/logo-mark-white.png" alt="">
            <span>مركز صناع الأمل</span>
          </div>
          <p class="hero__greet">${greeting()}${p.name ? '، ' + esc(p.name) : ''} · ${T.fmtLong(today)}</p>
          <h1 class="hero__title">كل يوم بتعديه<br><em>بتبني حاجة</em>.</h1>

          <div class="glass">
            <div class="hero__body">
              ${ring(days, pct)}
              <div class="hero__meta">
                <div class="hero__label">رحلتك من ${T.fmtShort(p.startDate)}</div>
                <div class="hero__sub">${next ? 'فاضل ' + (next - days) + ' يوم' : 'وصلت لأطول محطة'}</div>
                <div class="hero__bar"><span style="width:${pct.toFixed(0)}%"></span></div>
                <div class="hero__next">${next ? 'المحطة الجاية: ' + next + ' يوم' : 'كمّل زي ما انت'}</div>
              </div>
            </div>
            <div class="hero__stats">
              <div class="hero__stat"><b class="num">${streak}</b><span>سلسلة تسجيل</span></div>
              <div class="hero__stat"><b class="num">${S.avgCraving(7).toFixed(1)}</b><span>متوسط الرغبة</span></div>
              <div class="hero__stat"><b class="num">${money.toLocaleString('en-US')}</b><span>ج.م اتوفّرت*</span></div>
            </div>
          </div>
        </div>
      </section>

      ${promptCard}

      <div class="quick reveal">
        <button data-act="go" data-to="urges/new">
          <span class="qi">${icon('drop')}</span>
          سجل رغبة
        </button>
        <button data-act="breathe">
          <span class="qi">${icon('wind')}</span>
          تنفّس دقيقة
        </button>
        <a href="tel:${D.center.phones[0]}" class="qi-sos-wrap">
          <span class="qi qi--sos">${icon('phone')}</span>
          اتصل بالمركز
        </a>
      </div>

      <section class="card reveal">
        <div class="card-head">
          <h3>آخر ٧ أيام</h3>
          <span class="eyebrow">${week.filter((w) => w.done).length} من 7</span>
        </div>
        <div class="week">
          ${week.map((w) => `
            <div class="day-dot ${w.done ? 'done' : ''} ${w.today ? 'today' : ''}">
              <i>${w.done ? icon('check') : ''}</i>
              <span>${T.weekdayShort(w.date)}</span>
            </div>`).join('')}
        </div>
      </section>

      <section class="tip reveal">
        <img src="assets/img/room-sitting.jpg" alt="">
        <div class="tip__body">
          <div class="tip__k">نصيحة اليوم</div>
          <div class="tip__t">${esc(tip)}</div>
          <a class="btn btn--sm btn--soft" style="margin-top:12px" data-act="go" data-to="learn">
            ${icon('book')} اقرأ عن الرغبات
          </a>
        </div>
      </section>

      <a class="about-hero reveal" data-act="go" data-to="center" style="display:block">
        <img src="assets/img/center-street.jpg" alt="مدخل مركز صناع الأمل">
        <div class="about-hero__in">
          <h2>المركز على بعد مكالمة</h2>
          <p>فريق طبي متابع، وغرف هادية، وحديقة بتفرق في المزاج.</p>
        </div>
      </a>

      <p class="tiny muted center" style="margin-top:16px;line-height:1.7">
        * تقدير تقريبي على أساس ${p.dailyCost} ج.م في اليوم. <br>
        نسخة تجريبية ببيانات وهمية — مفيش بيانات مرضى حقيقية.
      </p>
    </div>`;
  }

  /* ---------------- check-in ---------------- */

  function startCheckin(mood) {
    const today = T.todayISO();
    const existing = S.checkinFor(today);
    Draft.checkin = existing
      ? Object.assign({}, existing, { tags: [...(existing.tags || [])] })
      : { date: today, mood: mood || 0, craving: 3, sleep: 7, tags: [], note: '' };
    return checkin();
  }

  function checkin() {
    const d = Draft.checkin;
    if (!d) return startCheckin();
    return `
    <div class="stack">
      <button class="btn btn--sm btn--ghost" data-act="go" data-to="home">${icon('chev')} رجوع</button>

      <div>
        <p class="eyebrow">تسجيل ${T.fmtLong(d.date)}</p>
        <h1 style="font-size:22px;margin-top:4px">إزاي عدّى يومك؟</h1>
      </div>

      <section class="card">
        <div class="field" style="margin:0">
          <span class="field__label">مزاجك عمومًا</span>
          <div class="moods">
            ${D.moods.map((m) => `<button class="mood ${d.mood === m.v ? 'is-on' : ''}" data-act="set-mood" data-v="${m.v}">
              <span class="face">${U.face(m.v)}</span>${m.label}</button>`).join('')}
          </div>
        </div>
      </section>

      <section class="card">
        <div class="field" style="margin-bottom:6px">
          <span class="field__label">قوة الرغبة النهاردة</span>
          <div style="display:flex;align-items:baseline;gap:8px;margin-bottom:6px">
            <b class="num" style="font-size:30px;line-height:1" id="crv">${d.craving}</b>
            <span class="small muted">من ٩</span>
            <span class="badge ${d.craving > 6 ? 'badge--red' : d.craving > 4 ? 'badge--amber' : ''}" style="margin-inline-start:auto">
              ${d.craving > 6 ? 'عالية' : d.craving > 4 ? 'متوسطة' : 'منخفضة'}
            </span>
          </div>
          <input class="range" type="range" min="1" max="9" step="1" value="${d.craving}"
                 data-act="set-craving" aria-label="قوة الرغبة">
          <div class="range-scale"><span>هادية</span><span>قوية جدًا</span></div>
        </div>
      </section>

      <section class="card">
        <div class="field" style="margin:0">
          <span class="field__label">نمت كام ساعة؟</span>
          <div class="seg">
            ${[4, 5, 6, 7, 8, 9].map((h) => `<button class="${d.sleep === h ? 'is-on' : ''}" data-act="set-sleep" data-v="${h}">${h}</button>`).join('')}
          </div>
          <p class="field__hint">النوم من أقوى عوامل الرغبة — ساعة زيادة بتفرق.</p>
        </div>
      </section>

      <section class="card">
        <div class="field" style="margin-bottom:12px">
          <span class="field__label">إيه اللي كان صعب النهاردة؟</span>
          <div class="chips">
            ${D.triggers.map((t) => `<button class="chip ${d.tags.includes(t) ? 'is-on' : ''}" data-act="toggle-tag" data-v="${esc(t)}">${esc(t)}</button>`).join('')}
          </div>
        </div>
        <div class="field" style="margin:0">
          <span class="field__label">ملاحظة لنفسك (اختياري)</span>
          <textarea class="input" data-act="note" placeholder="اكتب حاجة عدّت على خير، أو حاجة مضايقاك...">${esc(d.note)}</textarea>
        </div>
      </section>

      <button class="btn btn--primary btn--block" data-act="save-checkin" ${d.mood ? '' : 'disabled'}>
        ${icon('check')} احفظ تسجيل النهاردة
      </button>
      <p class="tiny muted center">التسجيل بيتخزن على جهازك بس.</p>
    </div>`;
  }

  function checkinSaved() {
    const d = Draft.checkin;
    return `
    <div class="done">
      <div class="done__ic">${icon('check')}</div>
      <h2>اتسجل ✓</h2>
      <p>${d.mood >= 4 ? 'يوم كويس، وسجّلته. الأيام دي هي اللي بتشيلك في الأيام الصعبة.'
        : d.mood === 3 ? 'الأيام العادية جزء من الطريق. سجّلت، وده اللي بيفرق.'
        : 'أصعب يوم لسه عدّى وانت سجلته. ده مش تفصيلة صغيرة.'}</p>
      <div class="card" style="margin-top:24px;text-align:start">
        <div class="row" style="border:0;padding:0">
          <div class="row__ic">${icon('drop')}</div>
          <div class="row__b">
            <div class="row__t">الرغبة: ${d.craving} من ٩</div>
            <div class="row__s">${d.tags.length ? 'أصعب حاجة: ' + esc(d.tags.join('، ')) : 'مفيش triggers مسجلة'}</div>
          </div>
        </div>
      </div>
      <div class="stack" style="margin-top:20px">
        <button class="btn btn--primary btn--block" data-act="go" data-to="home">تمام</button>
        <button class="btn btn--ghost btn--block" data-act="go" data-to="urges/new">في رغبة دلوقتي؟</button>
      </div>
    </div>`;
  }

  window.Views1 = { home, checkin, startCheckin, checkinSaved, Draft, ring };
})();
