/* ==========================================================================
   صناع الأمل · رفيق التعافي
   Patient views — part 3: learn, article, emergency, center, onboarding
   ========================================================================== */

(function () {
  'use strict';

  const D = window.APP_DATA;
  const S = window.Store;
  const U = window.UI;
  const T = window.DateUtil;
  const icon = U.icon;
  const esc = U.esc;

  const Draft = { onb: null };

  /* ---------------- learn ---------------- */

  function learn() {
    const [first, ...rest] = D.articles;
    return `
    <div class="stack">
      <div>
        <p class="eyebrow">تعلّم</p>
        <h1 style="font-size:23px;margin-top:4px">حاجات بتفرق فعلاً</h1>
        <p class="small muted" style="margin-top:6px">محتوى قصير، مكتوب بلغة بسيطة، عن اللي بتمر بيه في التعافي.</p>
      </div>

      <a class="learn-card reveal" data-act="go" data-to="learn/${first.id}">
        <div class="learn-card__media">
          <img src="assets/img/${first.cover}" alt="">
          <span class="learn-card__tag">${esc(first.tag)}</span>
        </div>
        <div class="learn-card__body">
          <div class="learn-card__t">${esc(first.title)}</div>
          <div class="learn-card__e">${esc(first.excerpt)}</div>
          <div class="learn-card__m"><span>${first.read} دقايق قراءة</span><span>ابدأ من هنا</span></div>
        </div>
      </a>

      <div class="learn-grid">
        ${rest.map((a) => `
        <a class="learn-card reveal" data-act="go" data-to="learn/${a.id}">
          <div class="learn-card__media">
            <img src="assets/img/${a.cover}" alt="">
            <span class="learn-card__tag">${esc(a.tag)}</span>
          </div>
          <div class="learn-card__body">
            <div class="learn-card__t">${esc(a.title)}</div>
            <div class="learn-card__e">${esc(a.excerpt)}</div>
            <div class="learn-card__m"><span>${a.read} دقايق</span></div>
          </div>
        </a>`).join('')}
      </div>

      <div class="card" style="margin-top:6px">
        <div class="card-head"><h3>محتاج تتكلم مع حد؟</h3></div>
        <p class="small muted" style="line-height:1.8;margin-bottom:12px">فريق المركز بيجاوب على الأسئلة، ومش لازم تكون مريض عندنا عشان تسأل.</p>
        <a class="btn btn--soft btn--block" href="tel:${D.center.phones[0]}">${icon('phone')} اتصل بالمركز</a>
      </div>
    </div>`;
  }

  function article(id) {
    const a = D.articles.find((x) => x.id === id);
    if (!a) return learn();
    const idx = D.articles.findIndex((x) => x.id === id);
    const next = D.articles[(idx + 1) % D.articles.length];
    return `
    <div class="article">
      <button class="btn btn--sm btn--ghost" data-act="go" data-to="learn" style="margin-bottom:14px">${icon('chev')} كل المقالات</button>
      <div class="article__cover">
        <img src="assets/img/${a.cover}" alt="">
      </div>
      <span class="badge">${esc(a.tag)}</span>
      <h1 style="margin-top:10px">${esc(a.title)}</h1>
      <div class="article__meta">${a.read} دقايق قراءة · مركز صناع الأمل</div>
      <div class="article__body">
        ${a.sections.map((s) => `
          <h3>${esc(s.h)}</h3>
          <p>${esc(s.p)}</p>
          ${s.list ? '<ul>' + s.list.map((li) => '<li>' + esc(li) + '</li>').join('') + '</ul>' : ''}
        `).join('')}
      </div>

      <div class="takeaway">
        <b>الخلاصة</b>
        <p>${esc(a.takeaway)}</p>
      </div>

      <p class="disclaimer">المحتوى ده معلومات عامة للتوعية، ومش بديل عن تشخيص أو استشارة طبية. لو الأعراض شديدة أو مستمرة، اتكلم مع دكتور. ولو حسّيت إنك محتاج حد يكلمك، أرقام المركز في صفحة الطوارئ.</p>

      <div class="stack" style="margin-top:18px">
        <a class="btn btn--primary btn--block" href="tel:${D.center.phones[0]}">${icon('phone')} اتصل بالمركز</a>
        <a class="btn btn--ghost btn--block" data-act="go" data-to="learn/${next.id}">المقال اللي بعده: ${esc(next.title)}</a>
      </div>
    </div>`;
  }

  /* ---------------- emergency ---------------- */

  function sos() {
    return `
    <div class="sos-page">
      <div class="sos-inner">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
          <button class="btn btn--sm" style="background:rgba(255,255,255,.1);color:#fff" data-act="go" data-to="home">
            ${icon('chev')} رجوع
          </button>
          <img src="assets/img/logo-mark-white.png" alt="" style="height:30px;opacity:.85">
        </div>

        <div class="breath">
          <div class="breath__ring">
            <div class="breath__phase">شهيق · حبس · زفير</div>
            <div class="breath__count num">4</div>
          </div>
        </div>
        <h1 class="sos-title">خد نفس. انت مش لوحدك.</h1>
        <p class="sos-sub">لو في رغبة قوية دلوقتي: التنفّس البطيء بيهدي الجسم في دقيقة، وبعدها مكالمة واحدة بتفرق.</p>

        <div class="call-list">
          ${D.center.phones.map((ph, i) => `
            <a class="call" href="tel:${ph}">
              <span class="call__ic">${icon('phone')}</span>
              <span class="call__b">
                <span class="call__t">${i === 0 ? 'اتصل بالمركز' : 'رقم تاني للمركز'}</span>
                <span class="call__n num">${ph}</span>
              </span>
              <span class="call__go">اتصال</span>
            </a>`).join('')}
        </div>

        <div class="sos-note">
          ${esc(D.center.emergencyNote)}
        </div>

        <button class="btn btn--block" style="margin-top:16px;background:rgba(255,255,255,.1);color:#fff" data-act="go" data-to="urges/new">
          ${icon('drop')} سجل الرغبة الأول
        </button>
      </div>
    </div>`;
  }

  /* ---------------- center ---------------- */

  function center() {
    return `
    <div class="stack">
      <a class="about-hero reveal" style="display:block">
        <img src="assets/img/center-street.jpg" alt="واجهة مركز صناع الأمل">
        <div class="about-hero__in">
          <h2>${esc(D.center.full)}</h2>
          <p>${esc(D.center.tagline)}</p>
        </div>
      </a>

      <section class="card reveal">
        <p style="font-size:14px;line-height:1.9;color:var(--ink-2)">${esc(D.center.about)}</p>
      </section>

      <section class="card reveal">
        <div class="card-head"><h3>المواعيد والحجز</h3><span class="eyebrow">من المركز</span></div>
        <div class="stack">
          ${D.center.visits.map((v) => `
            <div class="row">
              <div class="row__ic">${icon(v.icon)}</div>
              <div class="row__b">
                <div class="row__t" style="font-size:13.5px;line-height:1.6;text-wrap:balance">${esc(v.t)}</div>
                ${v.s ? `<div class="row__s">${esc(v.s)}</div>` : ''}
              </div>
            </div>`).join('')}
        </div>
        <a class="btn btn--primary btn--block" style="margin-top:12px" href="tel:${D.center.phones[0]}">${icon('phone')} احجز دلوقتي</a>
      </section>

      <div class="section-head"><h2>من جوه المركز</h2><span class="eyebrow">صور المكان</span></div>
      <div class="gallery reveal">
        <figure><img src="assets/img/assets/img/center-garden.jpg" alt=""><figcaption>الحديقة</figcaption></figure>
        <figure><img src="assets/img/room-twin.jpg" alt=""><figcaption>غرفة مزدوجة</figcaption></figure>
        <figure><img src="assets/img/room-living.jpg" alt=""><figcaption>صالة الجلوس</figcaption></figure>
        <figure><img src="assets/img/room-vip.jpg" alt=""><figcaption>قسم VIP</figcaption></figure>
        <figure><img src="assets/img/room-sitting.jpg" alt=""><figcaption>منطقة هادية</figcaption></figure>
      </div>

      <section class="card reveal">
        <div class="card-head"><h3>التواصل</h3><span class="eyebrow">٣ أرقام</span></div>
        <div class="stack">
          ${D.center.phones.map((ph) => `
            <a class="row" href="tel:${ph}" style="text-decoration:none">
              <div class="row__ic">${icon('phone')}</div>
              <div class="row__b">
                <div class="row__t num" style="direction:ltr;text-align:right">${ph}</div>
                <div class="row__s">اتصال مباشر</div>
              </div>
              <span class="badge">اتصال</span>
            </a>`).join('')}
        </div>
      </section>

      <p class="tiny muted center">الصور دي من المركز. التطبيق ده عرض تجريبي وبياناته وهمية.</p>
    </div>`;
  }

  /* ---------------- onboarding ---------------- */

  function startOnboarding() {
    Draft.onb = { step: 0, name: '', startDate: T.todayISO(), goalDays: 30, why: '' };
    return onboarding();
  }

  function onboarding() {
    const o = Draft.onb || (Draft.onb = { step: 0, name: '', startDate: T.todayISO(), goalDays: 30, why: '' });

    if (o.step === 0) {
      return `
      <div class="onb">
        <div class="onb__inner">
          <img class="onb__logo" src="assets/img/logo-lockup.png" alt="مركز صناع الأمل للطب النفسي وعلاج الإدمان">
          <h1>رفيق التعافي<br>من صناع الأمل</h1>
          <p class="onb__lead">تطبيق بسيط يمشي معاك يوم بيوم: تسجّل حالك، تعدّي الرغبات، وتوصل للمركز في ثانية.</p>

          <div class="onb__body">
            <div class="pts">
              <div class="pt">
                <span class="pt__ic">${icon('flame')}</span>
                <div><b>عداد الأيام النظيفة</b><span>وكل محطة بتوصلها</span></div>
              </div>
              <div class="pt">
                <span class="pt__ic">${icon('wind')}</span>
                <div><b>خطوات لعدّي الرغبة</b><span>تنفّس، تأجيل، ومكالمة</span></div>
              </div>
              <div class="pt">
                <span class="pt__ic">${icon('phone')}</span>
                <div><b>زر طوارئ</b><span>أرقام المركز على بعد ضغطة</span></div>
              </div>
            </div>
          </div>

          <div class="onb__foot">
            <button class="btn btn--primary btn--block" data-act="onb-next">يلا نبدأ</button>
            <button class="btn btn--ghost btn--block" style="margin-top:8px" data-act="onb-demo">شوف نسخة تجريبية جاهزة</button>
            <p class="tiny muted center" style="margin-top:14px">بياناتك بتتخزن على جهازك بس. التطبيق عرض تجريبي.</p>
          </div>
        </div>
      </div>`;
    }

    if (o.step === 1) {
      return `
      <div class="onb">
        <div class="onb__inner">
          <div class="dots"><i class="on"></i><i class="on"></i><i></i></div>
          <h1>نعرفك بنفسك</h1>
          <p class="onb__lead">الاسم اللي تحب نقولك بيه، واليوم اللي بتبدأ منه.</p>

          <div class="onb__body">
            <div class="field">
              <label for="ob-name">الاسم</label>
              <input class="input" id="ob-name" data-act="onb-name" value="${esc(o.name)}" placeholder="مثلًا: أحمد">
            </div>
            <div class="field">
              <label for="ob-date">بدأت رحلتك يوم</label>
              <input class="input" id="ob-date" type="date" data-act="onb-date" value="${o.startDate}">
            </div>
            <div class="field">
              <span class="field__label">هدفك الأول</span>
              <div class="chips">
                ${[7, 14, 30, 60, 90].map((g) => `<button class="chip ${o.goalDays === g ? 'is-on' : ''}" data-act="onb-goal" data-v="${g}">${g} يوم</button>`).join('')}
              </div>
            </div>
          </div>

          <div class="onb__foot">
            <button class="btn btn--primary btn--block" data-act="onb-next">التالي</button>
            <button class="btn btn--ghost btn--block" style="margin-top:8px" data-act="onb-back">رجوع</button>
          </div>
        </div>
      </div>`;
    }

    return `
    <div class="onb">
      <div class="onb__inner">
        <div class="dots"><i class="on"></i><i class="on"></i><i class="on"></i></div>
        <h1>إيه اللي بتحاول توصله؟</h1>
        <p class="onb__lead">جملة واحدة لنفسك. هتظهرلك في الأيام اللي محتاجها.</p>

        <div class="onb__body">
          <div class="field">
            <textarea class="input" data-act="onb-why" placeholder="مثلًا: أرجع لشغلي وأنا صاحي، وأكون موجود لأهلي.">${esc(o.why)}</textarea>
            <p class="field__hint">اختياري — تقدر تسيبه فاضي.</p>
          </div>

          <div class="card" style="background:var(--amber-bg);border-color:#F0DDB4">
            <p class="tiny" style="color:var(--amber);line-height:1.8;font-weight:700">
              نسخة تجريبية: التطبيق ده عرض تجريبي لمركز صناع الأمل. مفيش أي بيانات مرضى حقيقية، ومش بديل عن المتابعة الطبية.
            </p>
          </div>
        </div>

        <div class="onb__foot">
          <button class="btn btn--primary btn--block" data-act="onb-finish">ابدأ رحلتي</button>
          <button class="btn btn--ghost btn--block" style="margin-top:8px" data-act="onb-back">رجوع</button>
        </div>
      </div>
    </div>`;
  }

  window.Views3 = { learn, article, sos, center, onboarding, startOnboarding, Draft };
})();
