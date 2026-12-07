/* ==========================================================================
   صناع الأمل · رفيق التعافي
   Patient views — part 2: urge log + urge flow + progress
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
    urge: null,
  };
  let breathTimer = null;

  function stopTimers() {
    if (breathTimer) { clearInterval(breathTimer); breathTimer = null; }
  }

  /* ---------------- urge log ---------------- */

  function urges() {
    const list = S.state.urges;
    const weekFrom = T.addDays(T.todayISO(), -6);
    const week = list.filter((u) => u.at >= weekFrom);
    const avg = list.length ? (list.reduce((a, u) => a + u.intensity, 0) / list.length).toFixed(1) : '0';
    const counts = {};
    list.forEach((u) => { counts[u.trigger] = (counts[u.trigger] || 0) + 1; });
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];

    return `
    <div class="stack">
      <div>
        <p class="eyebrow">سجل الرغبات</p>
        <h1 style="font-size:23px;margin-top:4px">الموجات اللي عدّت</h1>
        <p class="small muted" style="margin-top:6px">كل مرة تسجّل فيها رغبة، بتعرف نمطك أكتر — وإيه اللي بيشتغل معاك.</p>
      </div>

      <div class="stats reveal">
        <div class="stat">
          <div class="stat__k">آخر ٧ أيام</div>
          <div class="stat__v num">${week.length}<small>مرة</small></div>
          <div class="stat__d">${week.length <= 2 ? 'أقل من المتوسط' : 'في المدى الطبيعي'}</div>
        </div>
        <div class="stat">
          <div class="stat__k">متوسط القوة</div>
          <div class="stat__v num">${avg}<small>/9</small></div>
          <div class="stat__d">${top ? 'أكتر trigger: ' + esc(top[0]) : 'لسه مفيش بيانات'}</div>
        </div>
      </div>

      <button class="btn btn--primary btn--block" data-act="urge-new">
        ${icon('plus')} سجل رغبة دلوقتي
      </button>

      <div class="section-head"><h2>السجل</h2><span class="eyebrow">${list.length} تسجيل</span></div>

      <div class="list">
        ${list.length ? list.map((u) => `
          <div class="row reveal">
            <div class="row__ic" style="${u.intensity >= 7 ? 'background:var(--red-bg);color:var(--red)' : ''}">${icon('drop')}</div>
            <div class="row__b">
              <div class="row__t">${esc(u.trigger)} · قوة ${u.intensity}</div>
              <div class="row__s">${T.fmtLong(u.at)} · ${u.steps.length} خطوة استخدمتها</div>
            </div>
            <span class="badge ${u.resolved ? '' : 'badge--amber'}">${u.resolved ? 'عدّت' : 'مستمرة'}</span>
          </div>`).join('')
          : '<p class="small muted">لسه مفيش تسجيلات. أول رغبة تسجلها هتظهر هنا.</p>'}
      </div>

      <div class="card" style="margin-top:6px">
        <div class="card-head"><h3>حاجة مهمة</h3></div>
        <p class="small muted" style="line-height:1.8">تسجيل الرغبة مش اعتراف بضعف. هو اللي بيخليك تشوف إنك عدّيت موجات كتير قبل كده — وده أقوى دليل إنك قادر.</p>
      </div>
    </div>`;
  }

  /* ---------------- urge flow ---------------- */

  function startUrge() {
    Draft.urge = { step: 1, intensity: 5, trigger: '', steps: [], resolved: null, startedAt: Date.now() };
    return urgeFlow();
  }

  function urgeFlow() {
    const u = Draft.urge;
    if (!u) return startUrge();

    if (u.step === 2) {
      return `
      <div class="stack">
        <div style="display:flex;align-items:center;justify-content:space-between">
          <button class="btn btn--sm btn--ghost" data-act="urge-back">${icon('chev')} رجوع</button>
          <span class="badge">خطوة ٢ من ٣</span>
        </div>

        <div>
          <h1 style="font-size:22px">عدّي الموجة معايا</h1>
          <p class="small muted" style="margin-top:6px">علّم على اللي عملته. مش لازم كلهم — واحدة كفاية تبدأ بيها.</p>
        </div>

        <section class="card" style="background:linear-gradient(180deg,#fff,var(--mint-50))">
          <div class="breath breath--light" style="padding-top:0">
            <div class="breath__ring" id="breathRing" style="width:170px;height:170px">
              <div class="breath__phase" id="breathPhase">تنفّس ٤-٧-٨</div>
              <div class="breath__count num" id="breathCount">60</div>
            </div>
          </div>
          <button class="btn btn--soft btn--block" data-act="start-breath" id="breathBtn">${icon('wind')} ابدأ دقيقة تنفّس</button>
        </section>

        <div>
          ${D.coping.map((c, i) => `
            <button class="check ${u.steps.includes(i) ? 'is-on' : ''}" data-act="toggle-step" data-i="${i}">
              <span class="check__box">${icon('check')}</span>
              <span style="flex:1">
                <span class="check__t" style="display:block">${esc(c.t)}</span>
                <span class="check__s">${esc(c.s)}</span>
              </span>
            </button>`).join('')}
        </div>

        <button class="btn btn--primary btn--block" data-act="urge-next">
          ${icon('chevL')} خلصت الخطوات
        </button>
      </div>`;
    }

    if (u.step === 3) {
      return `
      <div class="stack">
        <span class="badge">خطوة ٣ من ٣</span>
        <h1 style="font-size:22px">إيه اللي حصل؟</h1>
        <p class="small muted">مفيش إجابة غلط هنا. السؤال ده عشان تعرف إيه اللي بيشتغل معاك.</p>
        <div class="stack" style="margin-top:8px">
          <button class="check" data-act="urge-result" data-v="1">
            <span class="check__box" style="background:var(--mint-100);border-color:var(--mint-200);color:var(--g-600)">${icon('check')}</span>
            <span style="flex:1">
              <span class="check__t" style="display:block">الموجة عدّت</span>
              <span class="check__s">مهما كانت خفيفة، دي خطوة لقدام.</span>
            </span>
          </button>
          <button class="check" data-act="urge-result" data-v="0">
            <span class="check__box" style="background:var(--amber-bg);border-color:#F0DDB4;color:var(--amber)">${icon('alert')}</span>
            <span style="flex:1">
              <span class="check__t" style="display:block">لسه صعبة</span>
              <span class="check__s">ده وقت مناسب تتصل بالمركز أو بشخص تثق فيه.</span>
            </span>
          </button>
        </div>
        <a class="btn btn--danger btn--block" href="tel:${D.center.phones[0]}">${icon('phone')} اتصل بالمركز</a>
      </div>`;
    }

    return `
    <div class="stack">
      <div style="display:flex;align-items:center;justify-content:space-between">
        <button class="btn btn--sm btn--ghost" data-act="go" data-to="urges">${icon('x')} إلغاء</button>
        <span class="badge">خطوة ١ من ٣</span>
      </div>

      <div>
        <h1 style="font-size:22px">سجل رغبة</h1>
        <p class="small muted" style="margin-top:6px">خد ١٠ ثواني. تسجيلها بيقلل قوتها.</p>
      </div>

      <section class="card">
        <div class="field" style="margin-bottom:6px">
          <span class="field__label">قوتها دلوقتي</span>
          <div style="display:flex;align-items:baseline;gap:8px">
            <b class="num" style="font-size:38px;line-height:1" id="iv">${u.intensity}</b>
            <span class="small muted">من ١٠</span>
          </div>
          <input class="range" type="range" min="1" max="10" step="1" value="${u.intensity}" data-act="urge-intensity" aria-label="قوة الرغبة">
          <div class="range-scale"><span>خفيفة</span><span>قوية جدًا</span></div>
        </div>
      </section>

      <section class="card">
        <div class="field" style="margin:0">
          <span class="field__label">إيه اللي فتحها؟</span>
          <div class="chips">
            ${D.triggers.map((t) => `<button class="chip ${u.trigger === t ? 'is-on' : ''}" data-act="urge-trigger" data-v="${esc(t)}">${esc(t)}</button>`).join('')}
          </div>
        </div>
      </section>

      <button class="btn btn--primary btn--block" data-act="urge-next" ${u.trigger ? '' : 'disabled'}>
        ${icon('chev')} يلا نعديها
      </button>
      <p class="tiny muted center">لو حسّيت إنك في خطر، استخدم زر الطوارئ فورًا.</p>
    </div>`;
  }

  function startBreath() {
    stopTimers();
    const ring = document.getElementById('breathRing');
    const cnt = document.getElementById('breathCount');
    const phase = document.getElementById('breathPhase');
    const btn = document.getElementById('breathBtn');
    if (!cnt) return;
    let left = 60;
    if (ring) ring.style.animationDuration = '12s';
    if (btn) btn.innerHTML = window.UI.icon('wind') + ' جاري التنفّس...';
    cnt.textContent = left;
    breathTimer = setInterval(() => {
      left--;
      if (!document.getElementById('breathCount')) { stopTimers(); return; }
      cnt.textContent = left > 0 ? left : 'خلص';
      const cycle = (60 - left) % 12;
      if (phase) phase.textContent = cycle < 4 ? 'شهيق' : cycle < 7 ? 'حبس' : 'زفير';
      if (left <= 0) {
        stopTimers();
        if (btn) btn.innerHTML = window.UI.icon('check') + ' تمام، كررها لو محتاج';
      }
    }, 1000);
  }

  /* ---------------- progress ---------------- */

  function heatmap() {
    const today = T.todayISO();
    const offset = (T.parseISO(today).getDay() + 1) % 7; // السبت = 0
    const start = T.addDays(today, -(11 * 7 + offset));
    const cells = [];
    for (let i = 0; i < 84; i++) {
      const d = T.addDays(start, i);
      if (d > today) { cells.push('<i class="void"></i>'); continue; }
      const c = S.checkinFor(d);
      const lvl = c ? c.mood : 0;
      cells.push(`<i data-l="${lvl}" class="${d === today ? 'today' : ''}" title="${d}"></i>`);
    }
    return `
      <div class="heat-wrap">
        <div class="heat">${cells.join('')}</div>
        <div class="heat-legend">
          <span>أقل</span>
          <i style="background:var(--line-2)"></i>
          <i style="background:var(--mint-100)"></i>
          <i style="background:var(--mint-200)"></i>
          <i style="background:#7DC79A"></i>
          <i style="background:var(--g-500)"></i>
          <i style="background:var(--g-700)"></i>
          <span>أحسن</span>
        </div>
      </div>`;
  }

  function progress() {
    const days = S.cleanDays();
    const series = S.moodSeries(14);
    const best = S.longestStreak();
    const avg = S.avgCraving(14);
    const totalUrges = S.state.urges.length;
    const next = S.nextMilestone();
    const money = S.moneySaved();

    return `
    <div class="stack">
      <div>
        <p class="eyebrow">تقدمي</p>
        <h1 style="font-size:23px;margin-top:4px">الصورة الكبيرة</h1>
        <p class="small muted" style="margin-top:6px">الأرقام دي بتحكي رحلتك من غير ما تحكم عليك.</p>
      </div>

      <div class="stats reveal">
        <div class="stat">
          <div class="stat__k">أيام نظيفة</div>
          <div class="stat__v num">${days}</div>
          <div class="stat__d">${next ? 'فاضل ' + (next - days) + ' للمحطة الجاية' : 'كمّل'}</div>
        </div>
        <div class="stat">
          <div class="stat__k">أطول سلسلة</div>
          <div class="stat__v num">${best}<small>يوم</small></div>
          <div class="stat__d">${S.streak()} حاليًا</div>
        </div>
        <div class="stat">
          <div class="stat__k">متوسط الرغبة</div>
          <div class="stat__v num">${avg.toFixed(1)}<small>/9</small></div>
          <div class="stat__d ${avg > 5 ? 'down' : ''}">آخر ١٤ يوم</div>
        </div>
        <div class="stat">
          <div class="stat__k">رغبات مسجلة</div>
          <div class="stat__v num">${totalUrges}</div>
          <div class="stat__d">وكلها عدّت</div>
        </div>
      </div>

      <section class="card reveal">
        <div class="card-head">
          <h3>المزاج آخر ١٤ يوم</h3>
          <span class="eyebrow">من ٥</span>
        </div>
        ${U.moodChart(series, 320, 150)}
      </section>

      <section class="card reveal">
        <div class="card-head">
          <h3>خريطة الأيام</h3>
          <span class="eyebrow">١٢ أسبوع</span>
        </div>
        ${heatmap()}
      </section>

      <section class="card reveal">
        <div class="card-head">
          <h3>المحطات</h3>
          <span class="eyebrow">${days} يوم</span>
        </div>
        <div class="stack" style="margin-top:4px">
          ${D.milestones.map((m) => {
            const done = days >= m;
            const pct = Math.min(100, (days / m) * 100);
            return `
            <div style="display:flex;align-items:center;gap:12px">
              <div class="row__ic" style="width:34px;height:34px;${done ? 'background:var(--g-500);color:#fff' : ''}">
                ${done ? icon('check') : icon('flame')}
              </div>
              <div style="flex:1">
                <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:700">
                  <span>${m} يوم</span>
                  <span class="muted">${done ? 'تم' : pct.toFixed(0) + '%'}</span>
                </div>
                <div class="hero__bar" style="background:var(--line-2);height:6px;margin-top:6px">
                  <span style="width:${pct}%;background:${done ? 'var(--g-500)' : 'var(--lime)'}"></span>
                </div>
              </div>
            </div>`;
          }).join('')}
        </div>
      </section>

      <section class="card reveal">
        <div class="card-head"><h3>فلوس وفّرتها</h3><span class="eyebrow">تقديري</span></div>
        <div style="display:flex;align-items:baseline;gap:8px">
          <b class="num" style="font-size:32px;letter-spacing:-1px">${money.toLocaleString('en-US')}</b>
          <span class="small muted">جنيه مصري</span>
        </div>
        <p class="tiny muted" style="margin-top:6px">على أساس ${S.state.profile.dailyCost} ج.م في اليوم × ${days} يوم.</p>
      </section>
    </div>`;
  }

  window.Views2 = { urges, urgeFlow, startUrge, progress, startBreath, stopTimers, Draft };
})();
