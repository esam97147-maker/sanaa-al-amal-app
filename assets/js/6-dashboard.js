/* ==========================================================================
   صناع الأمل · رفيق التعافي
   Staff dashboard (demo) — appointments + anonymised stats
   ========================================================================== */

(function () {
  'use strict';

  const D = window.APP_DATA;
  const U = window.UI;
  const T = window.DateUtil;
  const icon = U.icon;
  const esc = U.esc;

  function statusBadge(s) {
    if (s === 'تم') return '<span class="badge">تم</span>';
    if (s === 'جاري') return '<span class="badge badge--amber">جاري</span>';
    return '<span class="badge badge--gray">جاي</span>';
  }

  function dashboard() {
    const st = D.staff;
    const today = T.todayISO();
    const done = st.appointments.filter((a) => a.status === 'تم').length;

    return `
    <div class="stack">
      <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:12px;flex-wrap:wrap">
        <div>
          <p class="eyebrow">لوحة المركز · عرض تجريبي</p>
          <h1 style="font-size:23px;margin-top:4px">النهاردة في المركز</h1>
          <p class="small muted" style="margin-top:4px">${T.fmtLong(today)}</p>
        </div>
        <button class="btn btn--sm btn--ghost" data-act="switch-view">${icon('home')} واجهة المريض</button>
      </div>

      <div class="kpis reveal">
        ${st.kpis.map((k) => `
          <div class="kpi">
            <div class="kpi__k">${icon(k.icon)} ${esc(k.k)}</div>
            <div class="kpi__v num">${k.v}</div>
            <div class="kpi__d">${esc(k.d)}</div>
          </div>`).join('')}
      </div>

      <div class="grid-2">
        <section class="card reveal">
          <div class="card-head">
            <h3>مواعيد النهاردة</h3>
            <span class="eyebrow">${done} من ${st.appointments.length} خلصوا</span>
          </div>
          <div>
            ${st.appointments.map((a) => `
              <div class="appt">
                <div class="appt__time num">${a.time}</div>
                <div class="appt__b">
                  <div class="appt__t">${esc(a.type)}</div>
                  <div class="appt__s">${esc(a.doctor)} · <span class="appt__code">${a.code}</span></div>
                </div>
                ${statusBadge(a.status)}
              </div>`).join('')}
          </div>
        </section>

        <div class="stack">
          <section class="card reveal">
            <div class="card-head">
              <h3>تسجيلات الأسبوع</h3>
              <span class="eyebrow">يوميًا</span>
            </div>
            ${U.barChart(st.week, 300, 132, true)}
          </section>

          <section class="card reveal">
            <div class="card-head">
              <h3>محتاجين متابعة</h3>
              <span class="badge badge--amber">${st.alerts.length}</span>
            </div>
            <div class="stack">
              ${st.alerts.map((a) => `
                <div class="row" style="border:0;background:var(--mint-50);padding:11px 12px">
                  <div class="row__ic" style="width:32px;height:32px;background:#fff">
                    ${icon(a.level === 'red' ? 'alert' : a.level === 'amber' ? 'clock' : 'users')}
                  </div>
                  <div class="row__b">
                    <div class="row__t" style="font-size:12.5px">${esc(a.text)}</div>
                    <div class="row__s"><span class="appt__code">${a.code}</span></div>
                  </div>
                </div>`).join('')}
            </div>
          </section>

          <section class="card reveal">
            <div class="card-head"><h3>ملاحظة</h3></div>
            <p class="tiny muted" style="line-height:1.8">كل الأسماء هنا أكواد مستعارة وبيانات تجريبية. النظام الحقيقي بيتعامل مع بيانات المرضى بسرية تامة، والوصول مقصور على الفريق المعالج.</p>
          </section>
        </div>
      </div>
    </div>`;
  }

  window.Dashboard = { dashboard };
})();
