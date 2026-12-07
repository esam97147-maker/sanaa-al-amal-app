/* ==========================================================================
   صناع الأمل · رفيق التعافي
   Store: local persistence + date and streak helpers.
   كل البيانات بتتخزن محليًا على الجهاز (localStorage). مفيش سيرفر ومفيش إرسال.
   ========================================================================== */

(function () {
  'use strict';

  const KEY = 'sanaa.refiq.v1';

  /* ---------- dates ---------- */

  const DAY = 86400000;

  function iso(d) {
    const x = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
    return x.toISOString().slice(0, 10);
  }
  function todayISO() { return iso(new Date()); }
  function parseISO(s) {
    const [y, m, d] = s.split('-').map(Number);
    return new Date(y, m - 1, d);
  }
  function addDays(s, n) {
    const d = parseISO(s);
    d.setDate(d.getDate() + n);
    return iso(d);
  }
  function daysBetween(a, b) {
    return Math.round((parseISO(b) - parseISO(a)) / DAY);
  }
  function fmtLong(s) {
    try {
      return new Intl.DateTimeFormat('ar-EG-u-nu-latn', {
        weekday: 'long', day: 'numeric', month: 'long',
      }).format(parseISO(s));
    } catch (e) { return s; }
  }
  function fmtShort(s) {
    try {
      return new Intl.DateTimeFormat('ar-EG-u-nu-latn', { day: 'numeric', month: 'short' }).format(parseISO(s));
    } catch (e) { return s; }
  }
  function weekdayShort(s) {
    try {
      return new Intl.DateTimeFormat('ar-EG-u-nu-latn', { weekday: 'narrow' }).format(parseISO(s));
    } catch (e) { return ''; }
  }

  /* ---------- demo seed (deterministic) ---------- */

  function rng(seed) {
    let s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function seedDemo() {
    const r = rng(20261207);
    const today = todayISO();
    const start = addDays(today, -13);
    const tags = window.APP_DATA.triggers;
    const notes = [
      '', '', '',
      'بدأت أحس إن الصبح بقى أهدى شوية.',
      'قعدت مع أخويا واتكلمنا في حاجات عادية.',
      'يوم طويل في الشغل، بس عدّى.',
      'الرغبة جت بعد المغرب وعدّت بالتنفس.',
      'مشيت ٢٠ دقيقة قبل النوم.',
    ];
    const checkins = [];
    for (let i = 13; i >= 1; i--) {
      if (i === 9 || i === 5) continue; // يومين من غير تسجيل
      const mood = 2 + Math.round(r() * 3);
      checkins.push({
        date: addDays(today, -i),
        mood,
        craving: Math.max(1, Math.min(9, 8 - mood + Math.round(r() * 3) - 1)),
        sleep: 5 + Math.round(r() * 4),
        tags: r() > 0.55 ? [tags[Math.floor(r() * tags.length)]] : [],
        note: notes[Math.floor(r() * notes.length)],
      });
    }

    const urges = [
      { at: addDays(today, -11), intensity: 7, trigger: 'ضغط شغل', steps: [0, 3, 5], resolved: true },
      { at: addDays(today, -9), intensity: 5, trigger: 'وحدة', steps: [0, 2], resolved: true },
      { at: addDays(today, -7), intensity: 8, trigger: 'أصحاب', steps: [0, 3, 4, 5], resolved: true },
      { at: addDays(today, -4), intensity: 4, trigger: 'ملل', steps: [0, 1], resolved: true },
      { at: addDays(today, -2), intensity: 6, trigger: 'ذكرى', steps: [0, 2, 5], resolved: true },
      { at: addDays(today, -1), intensity: 3, trigger: 'قلة نوم', steps: [0, 1, 2], resolved: true },
    ].map((u, i) => ({ id: 'u' + i, ...u }));

    return {
      version: 1,
      demo: true,
      profile: {
        name: 'أحمد',
        startDate: start,
        goalDays: 30,
        dailyCost: 250,
        why: 'أرجع لشغلي وأنا صاحي، وأكون موجود لأهلي.',
        onboarded: true,
        joinedAt: today,
      },
      checkins,
      urges,
      staff: false,
    };
  }

  /* ---------- store ---------- */

  const Store = {
    state: null,

    load() {
      try {
        const raw = localStorage.getItem(KEY);
        if (raw) {
          const s = JSON.parse(raw);
          if (s && s.profile) return (this.state = s);
        }
      } catch (e) { /* التخزين مقفول — نكمل في الذاكرة */ }
      return (this.state = this.fresh());
    },

    fresh() {
      return {
        version: 1,
        demo: true,
        profile: { name: '', startDate: todayISO(), goalDays: 30, dailyCost: 250, why: '', onboarded: false, joinedAt: todayISO() },
        checkins: [],
        urges: [],
        staff: false,
      };
    },

    useDemo() {
      this.state = seedDemo();
      this.save();
      return this.state;
    },

    reset() {
      this.state = this.fresh();
      this.save();
      return this.state;
    },

    save() {
      try { localStorage.setItem(KEY, JSON.stringify(this.state)); } catch (e) { /* ignore */ }
    },

    patch(part) {
      Object.assign(this.state, part);
      this.save();
    },

    /* ---------- profile ---------- */

    setProfile(p) {
      Object.assign(this.state.profile, p);
      this.save();
    },

    /* ---------- check-ins ---------- */

    checkinFor(date) {
      return this.state.checkins.find((c) => c.date === date) || null;
    },

    saveCheckin(entry) {
      const list = this.state.checkins;
      const i = list.findIndex((c) => c.date === entry.date);
      if (i >= 0) list[i] = entry; else list.push(entry);
      list.sort((a, b) => (a.date < b.date ? 1 : -1));
      this.save();
    },

    /* ---------- urges ---------- */

    addUrge(u) {
      this.state.urges.unshift({ id: 'u' + Date.now(), ...u });
      this.save();
    },

    /* ---------- derived ---------- */

    cleanDays() {
      const p = this.state.profile;
      if (!p.startDate) return 0;
      return Math.max(0, daysBetween(p.startDate, todayISO()) + 1);
    },

    streak() {
      const set = new Set(this.state.checkins.map((c) => c.date));
      let d = todayISO();
      if (!set.has(d)) d = addDays(d, -1);
      let n = 0;
      while (set.has(d)) { n++; d = addDays(d, -1); }
      return n;
    },

    longestStreak() {
      const dates = this.state.checkins.map((c) => c.date).sort();
      let best = 0, run = 0, prev = null;
      for (const d of dates) {
        if (prev && daysBetween(prev, d) === 1) run++; else run = 1;
        if (run > best) best = run;
        prev = d;
      }
      return best;
    },

    lastDays(n) {
      const out = [];
      const set = new Set(this.state.checkins.map((c) => c.date));
      for (let i = n - 1; i >= 0; i--) {
        const d = addDays(todayISO(), -i);
        out.push({ date: d, done: set.has(d), today: i === 0 });
      }
      return out;
    },

    avgCraving(n) {
      const from = addDays(todayISO(), -(n - 1));
      const list = this.state.checkins.filter((c) => c.date >= from);
      if (!list.length) return 0;
      return list.reduce((a, c) => a + (c.craving || 0), 0) / list.length;
    },

    moodSeries(n) {
      const out = [];
      for (let i = n - 1; i >= 0; i--) {
        const d = addDays(todayISO(), -i);
        const c = this.checkinFor(d);
        out.push({ date: d, mood: c ? c.mood : null, craving: c ? c.craving : null });
      }
      return out;
    },

    nextMilestone() {
      const d = this.cleanDays();
      const m = window.APP_DATA.milestones.find((x) => x > d);
      return m || null;
    },

    moneySaved() {
      const p = this.state.profile;
      return this.cleanDays() * (p.dailyCost || 0);
    },
  };

  window.Store = Store;
  window.DateUtil = { iso, todayISO, parseISO, addDays, daysBetween, fmtLong, fmtShort, weekdayShort };
})();
