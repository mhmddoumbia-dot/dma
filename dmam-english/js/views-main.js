/* DMAM English — Écrans : accueil, profils, configuration, placement, séance du jour */
window.DMAM = window.DMAM || {};
DMAM.V = DMAM.V || {};

(function () {
  const U = DMAM.util, St = DMAM.Store, C = DMAM.C, esc = U.esc, V = DMAM.V;

  const pct = (a, b) => b ? Math.min(100, Math.round(a / b * 100)) : 0;
  const bar = (v, cls) => `<div class="progress ${cls || ""}"><div style="width:${v}%"></div></div>`;
  V.bar = bar;

  /* ================= Profils ================= */
  V.welcome = function (el) {
    const all = St.all();
    el.innerHTML = `
      <section class="hero">
        <div class="hero-logo">DMAM<span>English</span></div>
        <h1>Votre programme d'autoformation en anglais</h1>
        <p>De zéro à l'aisance professionnelle en trois niveaux (A1 → C2), adapté à votre domaine. Écoute, vocabulaire illustré, prononciation avec reconnaissance vocale, dialogues, écriture corrigée, cartes mémoire et suivi de progression.</p>
      </section>
      ${all.length ? `<div class="card"><h3>Choisir mon profil</h3><div class="profile-list">${all.map(p => `
        <button class="profile" data-id="${p.id}"><span class="avatar">${esc((p.name || "?").slice(0, 1).toUpperCase())}</span>
          <span><strong>${esc(p.name)}</strong><small>Niveau ${p.level} · ${esc((DMAM.DOMAINS.find(d => d.id === p.domain) || { name: p.customDomainName || "domaine à choisir" }).name)}</small></span></button>`).join("")}</div></div>` : ""}
      <div class="card"><h3>${all.length ? "Nouvel apprenant" : "Commencer"}</h3>
        <p class="muted small">Chaque collaborateur de DMAM peut avoir son propre profil sur cet appareil. Tout est enregistré localement, sans compte ni connexion.</p>
        <form class="row gap wrap" data-ref="f"><input class="input" name="name" required maxlength="40" placeholder="Votre prénom"><button class="btn primary">Créer mon profil →</button></form>
        <p class="small muted">Vous avez une sauvegarde ? <label class="link">Importer un fichier<input type="file" accept=".json,application/json" hidden data-ref="imp"></label></p>
      </div>`;
    el.querySelectorAll(".profile").forEach(b => b.onclick = () => { St.select(b.dataset.id); location.hash = "#/home"; DMAM.render(); });
    el.querySelector('[data-ref="f"]').onsubmit = e => { e.preventDefault(); St.create(e.target.name.value.trim()); location.hash = "#/setup"; DMAM.render(); };
    el.querySelector('[data-ref="imp"]').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      f.text().then(t => { try { St.importJSON(t); location.hash = "#/home"; DMAM.render(); } catch (err) { alert("Import impossible : " + err.message); } });
    };
  };

  /* ================= Configuration initiale (étape 0 du programme) ================= */
  V.setup = function (el) {
    const p = St.p; let step = 1;
    const answers = p.placement ? p.placement.answers.slice() : new Array(12).fill(false);
    function draw() {
      const steps = ["Profil", "Domaine", "Rythme", "Placement"];
      el.innerHTML = `
        <div class="wizard-steps">${steps.map((s, i) => `<span class="${i + 1 === step ? "cur" : i + 1 < step ? "done" : ""}">${i + 1}. ${s}</span>`).join("")}</div>
        <div class="card" data-ref="body"></div>`;
      const b = el.querySelector('[data-ref="body"]');
      if (step === 1) {
        b.innerHTML = `<h2>Bienvenue ${esc(p.name)} 👋</h2>
          <p>Ce programme vous conduit de zéro à l'aisance professionnelle en anglais. Il se suit seul, 60 minutes par jour, 6 jours par semaine (30 minutes possible : comptez le double de temps).</p>
          <label>Votre prénom<input class="input" name="name" value="${esc(p.name)}"></label>
          <label>Votre métier / poste<input class="input" name="job" value="${esc(p.job)}" placeholder="ex. comptable, chargé de projet, technicien…"></label>
          <div class="row end"><button class="btn primary" data-act="next">Suivant →</button></div>`;
        b.querySelector('[data-act="next"]').onclick = () => { St.update(x => { x.name = b.querySelector('[name="name"]').value.trim() || x.name; x.job = b.querySelector('[name="job"]').value.trim(); }); step = 2; draw(); };
      } else if (step === 2) {
        b.innerHTML = `<h2>Choisir votre domaine</h2>
          <p class="muted">Le domaine est le secteur dans lequel vous voulez utiliser l'anglais en priorité. Il occupe 2 jours sur 6 au niveau Débutant, 3 au niveau Intermédiaire, 4 au niveau Expert.</p>
          <div class="domain-grid">${DMAM.DOMAINS.map(d => `<button class="domain-btn ${p.domain === d.id ? "selected" : ""}" data-d="${d.id}"><span>${d.icon}</span>${esc(d.name)}</button>`).join("")}
            <button class="domain-btn ${p.domain === "custom" ? "selected" : ""}" data-d="custom"><span>⭐</span>Autre domaine</button></div>
          <label data-ref="cust" ${p.domain === "custom" ? "" : "hidden"}>Nom de votre domaine<input class="input" name="cname" value="${esc(p.customDomainName || "")}" placeholder="ex. transport, droit, tourisme…"></label>
          <h3>Mes 3 situations cibles</h3><p class="small muted">Ex. « présenter mon entreprise à un partenaire étranger ». Chaque situation devient un objectif mesurable.</p>
          ${[0, 1, 2].map(i => `<input class="input" name="sit${i}" value="${esc(p.situations[i] || "")}" placeholder="Situation ${i + 1}">`).join("")}
          <label>Date à laquelle je veux les réussir<input class="input" type="date" name="date" value="${esc(p.targetDate)}"></label>
          <div class="row between"><button class="btn ghost" data-act="prev">← Retour</button><button class="btn primary" data-act="next">Suivant →</button></div>`;
        b.querySelectorAll("[data-d]").forEach(btn => btn.onclick = () => {
          b.querySelectorAll("[data-d]").forEach(x => x.classList.toggle("selected", x === btn));
          b.querySelector('[data-ref="cust"]').hidden = btn.dataset.d !== "custom";
          const d = DMAM.DOMAINS.find(x => x.id === btn.dataset.d);
          if (d) [0, 1, 2].forEach(i => { const inp = b.querySelector(`[name="sit${i}"]`); if (!inp.value) inp.value = d.situations[i] || ""; });
          St.update(x => { x.domain = btn.dataset.d; });
        });
        const saveSit = () => St.update(x => { x.situations = [0, 1, 2].map(i => b.querySelector(`[name="sit${i}"]`).value.trim()); x.targetDate = b.querySelector('[name="date"]').value; x.customDomainName = b.querySelector('[name="cname"]').value.trim(); });
        b.querySelector('[data-act="prev"]').onclick = () => { saveSit(); step = 1; draw(); };
        b.querySelector('[data-act="next"]').onclick = () => { if (!St.p.domain) { alert("Choisissez un domaine."); return; } saveSit(); step = 3; draw(); };
      } else if (step === 3) {
        b.innerHTML = `<h2>Votre rythme</h2>
          <p>La routine fait la progression : mieux vaut 60 minutes régulières que 5 heures le dimanche. Chaque jour suit 4 blocs : <strong>écouter ou lire</strong>, <strong>mots et structures</strong>, <strong>parler ou écrire</strong>, <strong>réinvestir</strong>.</p>
          <div class="row gap wrap">${[30, 45, 60].map(m => `<label class="radio-card"><input type="radio" name="min" value="${m}" ${p.dailyMinutes === m ? "checked" : ""}><strong>${m} min/jour</strong><small>${m === 60 ? "rythme conseillé" : m === 30 ? "durées × 2" : "intermédiaire"}</small></label>`).join("")}</div>
          <label>Heure quotidienne de pratique (à noter dans votre agenda)<input class="input" type="time" name="time" value="${esc(p.practiceTime)}"></label>
          <div class="row between"><button class="btn ghost" data-act="prev">← Retour</button><button class="btn primary" data-act="next">Suivant →</button></div>`;
        const saveR = () => St.update(x => { const r = b.querySelector('[name="min"]:checked'); x.dailyMinutes = r ? Number(r.value) : 60; x.practiceTime = b.querySelector('[name="time"]').value; x.startChecklist.schedule = true; });
        b.querySelector('[data-act="prev"]').onclick = () => { saveR(); step = 2; draw(); };
        b.querySelector('[data-act="next"]').onclick = () => { saveR(); step = 4; draw(); };
      } else {
        b.innerHTML = `<h2>Test de placement (auto-évaluation)</h2>
          <p class="muted">Cochez ce que vous réussissez aujourd'hui, sans traducteur et sans notes. Vous commencez au niveau du premier groupe où vous avez moins de 3 « oui » sur 4.</p>
          <div data-ref="pl"></div>
          <div class="row between"><button class="btn ghost" data-act="prev">← Retour</button><button class="btn primary" data-act="finish">Voir mon niveau →</button></div>`;
        V.placementForm(b.querySelector('[data-ref="pl"]'), answers);
        b.querySelector('[data-act="prev"]').onclick = () => { step = 3; draw(); };
        b.querySelector('[data-act="finish"]').onclick = () => {
          const res = V.applyPlacement(answers);
          b.innerHTML = `<h2>Votre niveau de départ</h2><div class="level-result"><div class="big-emoji">🎯</div><h3>${esc(res.label)}</h3><p>${esc(DMAM.LEVELS[res.level - 1].outcome)}</p></div>
            <div class="card soft"><strong>Contrôle par la pratique :</strong> l'auto-évaluation surestime souvent l'oral. Vérifiez avec 3 tâches (parler 2 min, écrire 100 mots, comprendre un audio) dans <a href="#/placement">Tests → Placement</a>. Si la pratique contredit l'auto-évaluation, descendez d'un niveau.</div>
            <div class="row end"><button class="btn primary big" data-act="go">Commencer le programme →</button></div>`;
          b.querySelector('[data-act="go"]').onclick = () => { St.update(x => { x.setupDone = true; }); location.hash = "#/home"; };
        };
      }
    }
    draw();
  };

  V.placementForm = function (el, answers) {
    let k = 0;
    el.innerHTML = DMAM.PLACEMENT.groups.map(g => `<fieldset class="pl-group"><legend>${esc(g.title)}</legend>${g.items.map(it => { const i = k++; return `<label class="check"><input type="checkbox" data-a="${i}" ${answers[i] ? "checked" : ""}> ${esc(it)}</label>`; }).join("")}</fieldset>`).join("");
    el.querySelectorAll("[data-a]").forEach(c => c.onchange = () => { answers[Number(c.dataset.a)] = c.checked; });
  };
  V.applyPlacement = function (answers) {
    const cnt = g => answers.slice(g * 4, g * 4 + 4).filter(Boolean).length;
    const res = DMAM.computePlacement(cnt(0), cnt(1), cnt(2));
    St.update(p => { p.placement = { answers: answers.slice(), date: U.dateKey(), level: res.level, block: res.block, label: res.label }; });
    St.setLevel(res.level, res.block);
    return res;
  };

  /* ================= Plan de séance du jour ================= */
  V.dayPlan = function (k) {
    k = k || U.dateKey();
    const p = St.p, L = St.level(), b = St.block(), D = St.domain(), wd = U.weekday(k);
    const n = U.daysBetween(p.createdAt, k);
    const mins = Math.round(p.dailyMinutes / 4);
    const oralSec = L.id === 1 ? 60 : L.id === 2 ? 180 : 300;
    if (wd === 7) return { type: "rest", title: "Dimanche : repos", subtitle: "Repos, ou 15 minutes de lecture ou de film en anglais pour le plaisir.", steps: [] };
    if (wd === 6) return {
      type: "review", title: "Samedi : bilan de la semaine", subtitle: "Enregistrement oral, texte corrigé, fiche de suivi.",
      steps: [
        { key: "listen", title: "Réécoute de la semaine", desc: "Réécoutez le dialogue du bloc sans texte, puis avec.", mins, run: el => C.dialogue(el, b.dialogue) },
        { key: "cards", title: "Révision des cartes", desc: "Révisez toutes les cartes du jour.", mins, run: (el, done) => C.cards(el, { onDone: done, doneLabel: "Étape suivante →" }) },
        { key: "speak", title: "Enregistrement oral de la semaine", desc: b.speaking.prompt, mins, run: (el, done) => C.recorder(el, { prompt: b.speaking.prompt, hints: b.speaking.hints, seconds: Math.max(60, b.speaking.seconds), kind: "weekly", onDone: () => done() }) },
        { key: "write", title: "Texte de la semaine", desc: b.writing.prompt, mins, run: (el, done) => C.writing(el, Object.assign({ key: b.id }, b.writing), { onDone: () => { St.markActivity(b.id, "write"); done(); } }) }
      ]
    };
    if (St.isDomainDay(k)) return {
      type: "domain", title: "Journée domaine : " + D.name, subtitle: "Votre secteur sert de matériau : vocabulaire, phrases modèles, situation réelle.",
      steps: [
        { key: "listen", title: "Écouter ou lire (domaine)", desc: "Écoutez les phrases modèles et le document type de votre secteur.", mins, run: el => V.domainListening(el, D) },
        { key: "words", title: "Mots et structures (domaine)", desc: "Cartes du jour (les mots du domaine sont prioritaires) puis exercices.", mins, run: (el, done) => C.cards(el, { doneLabel: "Exercices du domaine →", onDone: () => DMAM.Quiz.run(el, DMAM.Build.forVocab(D.vocab, 10), { label: "Vocabulaire domaine", onDone: done, doneLabel: "Étape suivante →" }) }) },
        { key: "speak", title: "Parler (domaine)", desc: "Prononcez les phrases modèles de votre secteur.", mins, run: (el, done) => C.speakList(el, U.sample(D.sentences, 5), { onDone: done }) },
        { key: "reinvest", title: "Réinvestir : situation cible", desc: "Jouez une situation réelle : préparez avec l'assistant IA, puis enregistrez-vous.", mins, run: (el, done) => {
          const sit = (p.situations || []).filter(Boolean)[n % Math.max(1, (p.situations || []).filter(Boolean).length)] || D.situations[0];
          el.innerHTML = `<div class="card soft"><strong>Situation :</strong> ${esc(sit)}<p class="small">Consigne pour l'assistant IA (jeu de rôle) :</p><pre class="prompt">${esc(DMAM.fillPrompt(DMAM.AI_PROMPTS[1].text, { situation: sit }))}</pre><button class="btn small" data-act="cp">Copier</button></div><div data-ref="rec"></div>`;
          el.querySelector('[data-act="cp"]').onclick = e => DMAM.copy(DMAM.fillPrompt(DMAM.AI_PROMPTS[1].text, { situation: sit }), e.target);
          C.recorder(el.querySelector('[data-ref="rec"]'), { prompt: "En anglais : " + sit, seconds: oralSec, kind: "domain", onDone: () => done() });
        } }
      ]
    };
    const g = b.grammar[n % b.grammar.length];
    const listenDialogue = n % 2 === 0;
    const speakDay = n % 2 === 0;
    return {
      type: "core", title: "Routine des quatre blocs", subtitle: `Bloc ${b.num} : ${b.title} — ${b.themes}`,
      steps: [
        listenDialogue
          ? { key: "listen", title: "Écouter : " + b.dialogue.title, desc: "3 écoutes : sans texte, avec texte, sans texte. Puis jeu de rôle.", mins, run: (el, done) => C.dialogue(el, b.dialogue, { accents: L.id === 3, onDone: s => { St.markActivity(b.id, "dialogue", s); } }) }
          : { key: "listen", title: "Lire et écouter : " + b.reading.title, desc: "Écoutez, lisez, répondez aux questions.", mins, run: (el, done) => C.reading(el, b.reading, { onDone: s => St.markActivity(b.id, "reading", s) }) },
        { key: "words", title: "Mots et structures", desc: `Cartes mémoire (${L.newCardsPerDay} nouveaux mots max), puis la règle du jour : ${g.title}.`, mins, run: (el, done) => C.cards(el, { doneLabel: "Règle de grammaire du jour →", onDone: () => C.grammar(el, [g], { onDone: s => { St.markActivity(b.id, "grammar", s); } }) }) },
        speakDay
          ? { key: "speak", title: "Parler : shadowing", desc: "Imitez le rythme des phrases du bloc et obtenez un score de prononciation.", mins, run: (el, done) => C.speakList(el, b.sentences, { onDone: s => { St.markActivity(b.id, "speak", s); done(); } }) }
          : { key: "write", title: "Écrire", desc: b.writing.prompt, mins, run: (el, done) => C.writing(el, Object.assign({ key: b.id }, b.writing), { onDone: () => { St.markActivity(b.id, "write"); done(); } }) },
        { key: "reinvest", title: "Réinvestir", desc: "Refaites la tâche du jour avec d'autres mots, ou enregistrez un court résumé oral.", mins, run: (el, done) => C.recorder(el, { prompt: b.speaking.prompt + " Changez les informations (noms, chiffres, lieux).", hints: b.speaking.hints, seconds: oralSec, kind: "daily", onDone: () => done() }) }
      ]
    };
  };

  V.domainListening = function (el, D) {
    el.innerHTML = `<h4>Phrases modèles</h4><ul class="examples">${D.sentences.map(s => `<li><button class="icon-btn" data-say="${esc(s)}">🔊</button> ${esc(s)}</li>`).join("")}</ul>
      ${D.email ? `<h4>Document type</h4><div class="row gap"><button class="btn" data-act="mail">▶️ Écouter</button><button class="btn ghost" data-act="stop">⏹️</button></div><pre class="model">${esc(D.email)}</pre>` : ""}`;
    el.querySelectorAll("[data-say]").forEach(b => b.onclick = () => DMAM.Speech.speak(b.dataset.say));
    const m = el.querySelector('[data-act="mail"]'); if (m) { m.onclick = () => DMAM.Speech.speak(D.email.replace(/\[.*?\]/g, "")); el.querySelector('[data-act="stop"]').onclick = () => DMAM.Speech.stop(); }
  };

  /* ================= Accueil ================= */
  V.home = function (el) {
    const p = St.p, L = St.level(), b = St.block(), D = St.domain(), plan = V.dayPlan();
    const day = St.day(), cs = St.cardStats(), streak = St.streak();
    const minsToday = Math.round(day.activeSec / 60);
    const doneSteps = plan.steps.filter(s => day.steps[s.key]).length;
    const dayNum = U.daysBetween(p.createdAt, U.dateKey()) + 1;
    const startPlan = dayNum <= 30 ? DMAM.START_PLAN.find(x => x.days.includes(dayNum)) : null;
    const chk = {
      placement: !!p.placement, domain: !!p.domain && (p.situations || []).some(Boolean), schedule: !!p.startChecklist.schedule,
      cards: cs.total > 0, firstRec: !!p.startChecklist.firstRec
    };
    const chkItems = [["placement", "Faire l'auto-évaluation des 12 affirmations", "#/placement"], ["domain", "Écrire mon domaine et mes 3 situations cibles", "#/domain"], ["schedule", "Choisir mon horaire de 60 minutes et le noter dans mon agenda", "#/settings"], ["cards", "Commencer les cartes mémoire", "#/cards"], ["firstRec", "Enregistrer ma première minute orale (point de référence)", "#/record"]];
    const last7 = [...Array(7)].map((_, i) => U.addDays(U.dateKey(), i - 6));
    const maxMin = Math.max(p.dailyMinutes, ...last7.map(k => Math.round(((p.days[k] || {}).activeSec || 0) / 60)));
    el.innerHTML = `
      <header class="page-head">
        <div><h1>Bonjour ${esc(p.name)} 👋</h1>
        <p class="muted">Niveau ${L.id} · ${esc(L.name)} (${esc(L.cefr)}) · Bloc ${b.num} : ${esc(b.title)} · semaine ${St.weekInLevel()} sur ${L.weeks}</p></div>
        <span class="chip big">${D.icon} ${esc(D.name)}</span>
      </header>
      <div class="stats-row">
        <div class="stat"><b>🔥 ${streak}</b><span>jour(s) d'affilée</span></div>
        <div class="stat"><b>${minsToday}<small>/${p.dailyMinutes}</small></b><span>minutes aujourd'hui</span>${bar(pct(minsToday, p.dailyMinutes))}</div>
        <div class="stat"><b>${cs.known}</b><span>mots appris</span></div>
        <div class="stat ${cs.due ? "bad" : ""}"><b>${cs.due}</b><span>cartes à réviser</span></div>
      </div>
      <div class="grid2">
        <section class="card today-card">
          <div class="row between"><h2>▶️ Séance du jour</h2><span class="chip">${plan.type === "domain" ? "Domaine" : plan.type === "review" ? "Bilan" : plan.type === "rest" ? "Repos" : "Tronc commun"}</span></div>
          <p><strong>${esc(plan.title)}</strong><br><span class="muted">${esc(plan.subtitle)}</span></p>
          ${plan.steps.length ? `<ol class="steps">${plan.steps.map((s, i) => `<li class="${day.steps[s.key] ? "done" : ""}"><a href="#/today/${i + 1}"><span class="n">${day.steps[s.key] ? "✔" : i + 1}</span><span><strong>${esc(s.title)}</strong><small>${s.mins} min</small></span></a></li>`).join("")}</ol>
          ${bar(pct(doneSteps, plan.steps.length), "green")}
          <a class="btn primary big block" href="#/today/${Math.min(plan.steps.length, doneSteps + 1)}">${doneSteps === 0 ? "Commencer la séance" : doneSteps >= plan.steps.length ? "Séance terminée ✔ — refaire une étape" : "Continuer la séance"}</a>`
          : `<p>Profitez-en pour lire ou regarder 15 minutes en anglais pour le plaisir.</p><a class="btn" href="#/block/${b.id}/reading">Lecture légère</a> <a class="btn ghost" href="#/cards">Réviser quelques cartes</a>`}
        </section>
        <section class="card">
          <h3>📚 Bloc en cours</h3>
          <p><strong>${esc(b.title)}</strong> — ${esc(b.themes)}</p><p class="small muted">Grammaire : ${esc(b.grammarSummary)}</p>
          ${bar(St.blockCompletion(b.id))}<p class="small">${St.blockCompletion(b.id)} % des activités du bloc réalisées</p>
          <div class="row gap wrap"><a class="btn" href="#/block/${b.id}">Ouvrir le bloc</a>${St.blockCompletion(b.id) >= 85 && p.block < L.blocks.length - 1 ? `<button class="btn primary" data-act="nextblock">Passer au bloc ${b.num + 1} →</button>` : ""}${p.block === L.blocks.length - 1 && St.blockCompletion(b.id) >= 70 ? `<a class="btn primary" href="#/test">Passer le test de sortie</a>` : ""}</div>
          <h3>📈 7 derniers jours</h3>
          <div class="mini-chart">${last7.map(k => { const m = Math.round(((p.days[k] || {}).activeSec || 0) / 60); return `<div class="col" title="${U.fmtDate(k)} : ${m} min"><div class="b ${St.practisedDay(k) ? "ok" : ""}" style="height:${pct(m, maxMin)}%"></div><span>${"LMMJVSD"[U.weekday(k) - 1]}</span></div>`; }).join("")}</div>
        </section>
      </div>
      ${Object.values(chk).some(v => !v) ? `<section class="card"><h3>🚀 Pour commencer aujourd'hui</h3><ul class="checklist">${chkItems.map(([k, t, h]) => `<li class="${chk[k] ? "done" : ""}"><a href="${h}">${chk[k] ? "✔" : "○"} ${esc(t)}</a></li>`).join("")}</ul></section>` : ""}
      ${startPlan ? `<section class="card soft"><h3>🗓️ Plan de démarrage — jour ${dayNum} / 30</h3><p><strong>${esc(startPlan.title)}</strong> : ${esc(startPlan.actions)}</p><a class="small" href="#/progress">Voir le plan des 30 premiers jours</a></section>` : ""}
      <div class="quick">
        <a href="#/cards">🃏<span>Cartes</span></a><a href="#/pron">👄<span>Prononciation</span></a><a href="#/write">✍️<span>Écrire</span></a>
        <a href="#/record">🎙️<span>Parler</span></a><a href="#/domain">🎯<span>Mon domaine</span></a><a href="#/assistant">🤖<span>Assistant IA</span></a>
      </div>`;
    const nb = el.querySelector('[data-act="nextblock"]'); if (nb) nb.onclick = () => { St.setBlock(p.block + 1); DMAM.render(); };
  };

  /* ================= Séance du jour (étape par étape) ================= */
  V.today = function (el, args) {
    const plan = V.dayPlan(); const day = St.day();
    const n = Number(args[0] || 0);
    if (!plan.steps.length) {
      el.innerHTML = `<header class="page-head"><h1>${esc(plan.title)}</h1></header><div class="card"><p>${esc(plan.subtitle)}</p><p>Suggestions : relire un texte d'un bloc précédent, regarder une vidéo de votre domaine avec sous-titres anglais, ou réviser quelques cartes.</p><a class="btn" href="#/course">Parcours</a> <a class="btn ghost" href="#/cards">Cartes</a></div>`;
      return;
    }
    if (!n) { location.hash = "#/today/1"; return; }
    const s = plan.steps[Math.min(n, plan.steps.length) - 1];
    const idx = plan.steps.indexOf(s);
    el.innerHTML = `
      <header class="page-head"><div><h1>Séance du jour</h1><p class="muted">${esc(plan.title)}</p></div><a class="btn ghost" href="#/home">Quitter</a></header>
      <div class="step-tabs">${plan.steps.map((x, i) => `<a href="#/today/${i + 1}" class="${i === idx ? "cur" : ""} ${day.steps[x.key] ? "done" : ""}">${day.steps[x.key] ? "✔" : i + 1}. ${esc(x.title.split(":")[0])}</a>`).join("")}</div>
      <section class="card">
        <div class="row between wrap"><div><h2>${idx + 1}. ${esc(s.title)}</h2><p class="muted">${esc(s.desc)}</p></div><div class="soft-timer" data-ref="timer">⏱️ ${s.mins}:00</div></div>
        <div data-ref="content"></div>
      </section>
      <div class="row between"><span></span><button class="btn primary big" data-act="done">${day.steps[s.key] ? "✔ Étape terminée" : "Valider cette étape"} ${idx + 1 < plan.steps.length ? "→" : "🎉"}</button></div>`;
    const finishStep = () => {
      St.markStep(s.key);
      St.log({ label: "Séance : " + s.title });
      if (idx + 1 < plan.steps.length) location.hash = "#/today/" + (idx + 2);
      else { el.innerHTML = `<div class="result-card"><div class="big-emoji">🎉</div><h2>Séance terminée !</h2><p>Bravo, la régularité fait la progression. À demain${St.p.practiceTime ? " à " + esc(St.p.practiceTime) : ""} !</p><a class="btn primary" href="#/home">Retour à l'accueil</a> <a class="btn ghost" href="#/progress">Mon suivi</a></div>`; }
    };
    el.querySelector('[data-act="done"]').onclick = finishStep;
    s.run(el.querySelector('[data-ref="content"]'), () => { St.markStep(s.key); const b = el.querySelector('[data-act="done"]'); if (b) { b.textContent = "✔ Étape terminée " + (idx + 1 < plan.steps.length ? "→" : "🎉"); b.classList.add("pulse"); } });
    /* minuteur indicatif (non bloquant) */
    let left = s.mins * 60; const t = el.querySelector('[data-ref="timer"]');
    const iv = setInterval(() => { if (!document.body.contains(t)) return clearInterval(iv); left = Math.max(0, left - 1); t.textContent = "⏱️ " + Math.floor(left / 60) + ":" + U.pad(left % 60); if (!left) t.classList.add("reached"); }, 1000);
  };

  /* ================= Placement (refaire) ================= */
  V.placement = function (el) {
    const p = St.p; const answers = p.placement ? p.placement.answers.slice() : new Array(12).fill(false);
    el.innerHTML = `<header class="page-head"><h1>Test de placement</h1></header>
      <section class="card"><h2>1. Auto-évaluation : 12 affirmations</h2><p class="muted">Cochez celles que vous réussissez aujourd'hui, sans traducteur et sans notes (20 minutes).</p>
        <div data-ref="pl"></div><div data-ref="res">${p.placement ? `<p class="chip">Dernier résultat (${U.fmtDate(p.placement.date)}) : ${esc(p.placement.label)}</p>` : ""}</div>
        <button class="btn primary" data-act="calc">Calculer et appliquer mon niveau</button></section>
      <section class="card"><h2>2. Contrôle par la pratique : 3 tâches</h2><p class="muted">L'auto-évaluation surestime souvent le niveau à l'oral. Si la pratique la contredit, descendez d'un niveau : mieux vaut consolider que s'épuiser.</p>
        <div class="tabs" data-ref="tabs"><button data-t="0" class="cur">🎙️ Parler</button><button data-t="1">✍️ Écrire</button><button data-t="2">👂 Comprendre</button></div><div data-ref="task"></div>
        <div class="row gap wrap"><button class="btn ghost" data-act="down" ${St.p.level <= 1 ? "disabled" : ""}>⬇️ Descendre d'un niveau</button></div></section>`;
    V.placementForm(el.querySelector('[data-ref="pl"]'), answers);
    el.querySelector('[data-act="calc"]').onclick = () => { const r = V.applyPlacement(answers); St.update(x => { x.setupDone = true; }); el.querySelector('[data-ref="res"]').innerHTML = `<p class="good-msg">Niveau appliqué : <strong>${esc(r.label)}</strong></p>`; };
    el.querySelector('[data-act="down"]').onclick = () => { if (St.p.level > 1 && confirm("Passer au niveau " + (St.p.level - 1) + " ?")) { St.setLevel(St.p.level - 1, 0); DMAM.render(); } };
    const task = el.querySelector('[data-ref="task"]');
    const show = t => {
      el.querySelectorAll("[data-t]").forEach(b => b.classList.toggle("cur", Number(b.dataset.t) === t));
      const pt = DMAM.PLACEMENT.practiceTasks[t];
      if (pt.kind === "speak") C.recorder(task, { prompt: "My work and my projects — " + pt.text, seconds: pt.seconds, kind: "placement" });
      else if (pt.kind === "write") C.writing(task, { key: "placement", prompt: "A difficult day at work — " + pt.text, minWords: 100, maxWords: 150 });
      else { const L = St.level(); C.reading(task, Object.assign({}, L.blocks[0].reading, { listenFirst: true })); }
    };
    el.querySelectorAll("[data-t]").forEach(b => b.onclick = () => show(Number(b.dataset.t)));
    show(0);
  };
})();
