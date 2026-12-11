/* DMAM English — Stockage local : profils, progression, cartes mémoire (répétition espacée), journal d'activité */
window.DMAM = window.DMAM || {};

DMAM.util = {
  esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  },
  uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); },
  pad(n) { return String(n).padStart(2, "0"); },
  dateKey(d) { d = d || new Date(); return d.getFullYear() + "-" + DMAM.util.pad(d.getMonth() + 1) + "-" + DMAM.util.pad(d.getDate()); },
  parseKey(k) { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); },
  addDays(k, n) { const d = DMAM.util.parseKey(k); d.setDate(d.getDate() + n); return DMAM.util.dateKey(d); },
  daysBetween(a, b) { return Math.round((DMAM.util.parseKey(b) - DMAM.util.parseKey(a)) / 86400000); },
  /* lundi de la semaine (clé de semaine) */
  weekKey(k) { const d = DMAM.util.parseKey(k || DMAM.util.dateKey()); const wd = (d.getDay() + 6) % 7; d.setDate(d.getDate() - wd); return DMAM.util.dateKey(d); },
  /* 1 = lundi … 7 = dimanche */
  weekday(k) { const d = DMAM.util.parseKey(k || DMAM.util.dateKey()); return ((d.getDay() + 6) % 7) + 1; },
  fmtDate(k) { return DMAM.util.parseKey(k).toLocaleDateString("fr-FR", { day: "numeric", month: "short" }); },
  shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  sample(a, n) { return DMAM.util.shuffle(a).slice(0, n); },
  wordCount(t) { return (String(t).trim().match(/[A-Za-zÀ-ÿ0-9'’-]+/g) || []).length; },
  norm(s) {
    return String(s).toLowerCase().replace(/[’`]/g, "'").replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();
  }
};

DMAM.Store = (function () {
  const KEY = "dmam-english-v1";
  const U = DMAM.util;
  let db;
  try { db = JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { db = null; }
  if (!db || !db.profiles) db = { profiles: {}, current: null };

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(db)); }
    catch (e) { alert("Impossible d'enregistrer la progression (stockage plein ?). Exportez vos données depuis Paramètres."); }
  }

  function blankProfile(name) {
    return {
      id: U.uid(), name: name || "Apprenant", job: "", createdAt: U.dateKey(),
      domain: "", situations: ["", "", ""], targetDate: "", dailyMinutes: 60, practiceTime: "07:00",
      level: 1, block: 0, levelStart: U.dateKey(), blockStart: U.dateKey(),
      placement: null, setupDone: false,
      cards: {}, progress: {}, days: {}, weeks: {}, errors: [], writings: [], reviews: [],
      exitTests: {}, startChecklist: {}, customVocab: [], domainSteps: {}, notes: "",
      settings: { accent: "en-GB", rate: 0.9, immersion: false, sounds: true }
    };
  }

  const S = {
    save,
    all() { return Object.values(db.profiles); },
    get p() { return db.profiles[db.current] || null; },
    create(name) { const p = blankProfile(name); db.profiles[p.id] = p; db.current = p.id; save(); return p; },
    select(id) { if (db.profiles[id]) { db.current = id; save(); } },
    remove(id) { delete db.profiles[id]; if (db.current === id) db.current = Object.keys(db.profiles)[0] || null; save(); },
    update(fn) { const p = S.p; if (!p) return; fn(p); save(); },
    exportJSON() { return JSON.stringify({ app: "dmam-english", version: 1, exported: new Date().toISOString(), profile: S.p }, null, 2); },
    importJSON(txt) {
      const data = JSON.parse(txt);
      const p = data.profile || data;
      if (!p || !p.id || !p.cards) throw new Error("Fichier non reconnu");
      const fresh = blankProfile(p.name);
      const merged = Object.assign(fresh, p);
      merged.settings = Object.assign(blankProfile().settings, p.settings || {});
      db.profiles[merged.id] = merged; db.current = merged.id; save(); return merged;
    },

    /* ---------- niveau, bloc, domaine ---------- */
    level() { return DMAM.LEVELS[(S.p.level || 1) - 1]; },
    block() { const L = S.level(); return L.blocks[Math.min(S.p.block || 0, L.blocks.length - 1)]; },
    findBlock(id) { for (const L of DMAM.LEVELS) for (const b of L.blocks) if (b.id === id) return { level: L, block: b }; return null; },
    domain() {
      const p = S.p; const base = DMAM.DOMAINS.find(d => d.id === p.domain);
      if (base) return Object.assign({}, base, { vocab: base.vocab.concat(p.customVocab || []) });
      return { id: "custom", name: p.customDomainName || "Mon domaine", icon: "⭐", situations: p.situations, exitTask: "Réussir mes 3 situations cibles en anglais", vocab: p.customVocab || [], sentences: (p.customVocab || []).map(v => v.ex).filter(Boolean), email: "", roleplay: { role: "un partenaire professionnel", situation: p.situations[0] || "" } };
    },
    isDomainDay(k) {
      const wd = U.weekday(k); const n = S.level().domainDays;
      const map = { 2: [3, 5], 3: [2, 4, 5], 4: [1, 2, 4, 5] };
      return (map[n] || [5]).includes(wd);
    },
    setLevel(level, block) {
      S.update(p => { p.level = level; p.block = block || 0; p.levelStart = U.dateKey(); p.blockStart = U.dateKey(); });
    },
    setBlock(i) { S.update(p => { p.block = i; p.blockStart = U.dateKey(); }); },
    weekInLevel() { return Math.max(1, Math.floor(U.daysBetween(S.p.levelStart, U.dateKey()) / 7) + 1); },

    /* ---------- progression des blocs ---------- */
    ACTIVITIES: [["vocab", "Vocabulaire"], ["grammar", "Grammaire"], ["dialogue", "Dialogue"], ["reading", "Lecture"], ["exercises", "Exercices"], ["speak", "Oral"], ["write", "Écrit"]],
    markActivity(blockId, act, score) {
      S.update(p => {
        p.progress[blockId] = p.progress[blockId] || {};
        const prev = p.progress[blockId][act];
        const val = score == null ? 100 : Math.round(score);
        if (prev == null || val > prev) p.progress[blockId][act] = val;
      });
    },
    blockCompletion(blockId) {
      const pr = (S.p.progress || {})[blockId] || {};
      const done = S.ACTIVITIES.filter(([a]) => pr[a] != null).length;
      return Math.round(done / S.ACTIVITIES.length * 100);
    },

    /* ---------- journal quotidien ---------- */
    day(k) {
      k = k || U.dateKey();
      const p = S.p; p.days[k] = p.days[k] || { activeSec: 0, steps: {}, oralSec: 0, writtenWords: 0, newWords: 0, reviews: 0, acts: [] };
      return p.days[k];
    },
    log(entry) {
      S.update(() => {
        const d = S.day();
        if (entry.oralSec) d.oralSec += entry.oralSec;
        if (entry.writtenWords) d.writtenWords += entry.writtenWords;
        if (entry.newWords) d.newWords += entry.newWords;
        if (entry.reviews) d.reviews += entry.reviews;
        if (entry.label) { d.acts.push({ t: Date.now(), label: entry.label, score: entry.score }); if (d.acts.length > 60) d.acts.shift(); }
      });
    },
    addActive(sec) { if (!S.p) return; S.day().activeSec += sec; save(); },
    markStep(n) { S.update(() => { S.day().steps[n] = true; }); },
    practisedDay(k) { const d = (S.p.days || {})[k]; return !!d && (d.activeSec >= 300 || Object.keys(d.steps || {}).length >= 2 || (d.acts || []).length >= 3); },
    streak() {
      let k = U.dateKey(), n = 0, guard = 0;
      if (!S.practisedDay(k)) k = U.addDays(k, -1);
      while (guard++ < 2000) {
        if (S.practisedDay(k)) { n++; k = U.addDays(k, -1); }
        else if (U.weekday(k) === 7) k = U.addDays(k, -1); /* le dimanche est un jour de repos */
        else break;
      }
      return n;
    },
    weekStats(wk) {
      const p = S.p; let days = 0, words = 0, oral = 0, written = 0, minutes = 0;
      for (let i = 0; i < 7; i++) {
        const k = U.addDays(wk, i); const d = p.days[k];
        if (!d) continue;
        if (S.practisedDay(k) && i < 6) days++;
        words += d.newWords || 0; oral += d.oralSec || 0; written += d.writtenWords || 0; minutes += Math.round((d.activeSec || 0) / 60);
      }
      const w = p.weeks[wk] || {};
      return { wk, days, words, oralMin: Math.round(oral / 60), written, minutes, realTask: !!w.realTask, error: w.error || "", realTaskText: w.realTaskText || "", comprehension: w.comprehension || "" };
    },

    /* ---------- cartes mémoire (SM-2 simplifié) ---------- */
    cardId(src, en) { return src + "::" + en.toLowerCase(); },
    addCard(src, v) {
      const id = S.cardId(src, v.en);
      if (S.p.cards[id]) return false;
      S.p.cards[id] = { id, src, en: v.en, fr: v.fr, ex: v.ex || "", img: v.img || "", due: Date.now(), interval: 0, ease: 2.5, reps: 0, lapses: 0, added: U.dateKey(), seen: 0, right: 0 };
      return true;
    },
    introduce(src, items) {
      let n = 0;
      S.update(() => { items.forEach(v => { if (S.addCard(src, v)) n++; }); });
      if (n) S.log({ newWords: n });
      return n;
    },
    dueCards() { const now = Date.now(); return Object.values(S.p.cards).filter(c => c.due <= now).sort((a, b) => a.due - b.due); },
    newCandidates(limit) {
      const out = []; const p = S.p;
      const pushFrom = (src, list) => { for (const v of list) { if (out.length >= limit) return; if (!p.cards[S.cardId(src, v.en)] && !out.find(o => o.v.en === v.en)) out.push({ src, v }); } };
      if (S.isDomainDay()) pushFrom("domain:" + S.domain().id, S.domain().vocab);
      const L = S.level();
      for (let i = 0; i <= (p.block || 0) && i < L.blocks.length; i++) pushFrom(L.blocks[i].id, L.blocks[i].vocab);
      pushFrom("domain:" + S.domain().id, S.domain().vocab);
      return out;
    },
    grade(id, g) {
      S.update(p => {
        const c = p.cards[id]; if (!c) return;
        const day = 86400000;
        c.seen = (c.seen || 0) + 1;
        if (g === 0) { c.reps = 0; c.lapses++; c.interval = 0; c.ease = Math.max(1.3, c.ease - 0.2); c.due = Date.now() + 60 * 1000; }
        else {
          c.right = (c.right || 0) + 1;
          if (g === 1) { c.interval = Math.max(1, (c.interval || 1) * 1.2); c.ease = Math.max(1.3, c.ease - 0.15); }
          else if (g === 2) { c.interval = c.reps === 0 ? 1 : c.reps === 1 ? 3 : c.interval * c.ease; }
          else { c.interval = (c.reps === 0 ? 3 : c.reps === 1 ? 6 : c.interval * c.ease * 1.3); c.ease += 0.15; }
          c.reps++;
          c.due = Date.now() + Math.round(c.interval * day) - 3600000;
        }
      });
      S.log({ reviews: 1 });
    },
    cardStats() {
      const cards = Object.values(S.p.cards);
      return { total: cards.length, known: cards.filter(c => c.reps >= 1).length, mature: cards.filter(c => c.interval >= 21).length, due: S.dueCards().length };
    },

    /* ---------- carnet d'erreurs ---------- */
    addError(e) {
      S.update(p => {
        if (p.errors.find(x => x.wrong === e.wrong && x.right === e.right)) return;
        p.errors.unshift({ id: U.uid(), date: U.dateKey(), wrong: e.wrong || "", right: e.right || "", rule: e.rule || "", count: 1, fixed: false });
      });
    }
  };

  /* compteur de temps actif : visible + interaction dans les 2 dernières minutes */
  let lastInteraction = Date.now();
  ["click", "keydown", "touchstart", "pointerdown"].forEach(ev => document.addEventListener(ev, () => { lastInteraction = Date.now(); }, { passive: true }));
  setInterval(() => {
    if (S.p && S.p.setupDone && document.visibilityState === "visible" && Date.now() - lastInteraction < 120000) S.addActive(15);
  }, 15000);

  return S;
})();

/* ---------- enregistrements audio (IndexedDB) ---------- */
DMAM.Rec = (function () {
  let dbp;
  function open() {
    if (dbp) return dbp;
    dbp = new Promise((res, rej) => {
      if (!window.indexedDB) return rej(new Error("IndexedDB indisponible"));
      const r = indexedDB.open("dmam-english-audio", 1);
      r.onupgradeneeded = () => { const s = r.result.createObjectStore("rec", { keyPath: "id" }); s.createIndex("profile", "profile"); };
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    });
    return dbp;
  }
  function tx(mode, fn) { return open().then(db => new Promise((res, rej) => { const t = db.transaction("rec", mode); const st = t.objectStore("rec"); const out = fn(st); t.oncomplete = () => res(out && out.result !== undefined ? out.result : out); t.onerror = () => rej(t.error); })); }
  return {
    save(rec) { rec.id = rec.id || DMAM.util.uid(); rec.date = rec.date || DMAM.util.dateKey(); rec.t = Date.now(); return tx("readwrite", st => st.put(rec)).then(() => rec); },
    list(profile) { return tx("readonly", st => st.index("profile").getAll(profile)).then(r => (r || []).sort((a, b) => b.t - a.t)); },
    remove(id) { return tx("readwrite", st => st.delete(id)); },
    update(id, patch) { return tx("readonly", st => st.get(id)).then(r => { if (!r) return; Object.assign(r, patch); return tx("readwrite", st => st.put(r)); }); }
  };
})();
