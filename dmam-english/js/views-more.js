/* DMAM English — Écrans : parcours, bloc, cartes, domaine, prononciation, écrire, parler, erreurs, suivi, tests, assistant, méthode, paramètres */
window.DMAM = window.DMAM || {};
DMAM.V = DMAM.V || {};

(function () {
  const U = DMAM.util, St = DMAM.Store, C = DMAM.C, S = DMAM.Speech, esc = U.esc, V = DMAM.V;
  const bar = v => V.bar(v);

  /* ================= Parcours ================= */
  V.course = function (el) {
    const p = St.p;
    el.innerHTML = `<header class="page-head"><div><h1>Parcours</h1><p class="muted">3 niveaux, 15 blocs de 4 semaines. On passe au niveau suivant en réussissant le test de sortie, pas en suivant le calendrier.</p></div></header>
      ${DMAM.LEVELS.map(L => `
        <section class="card level-card ${L.id === p.level ? "current" : ""}">
          <div class="row between wrap"><div><h2>Niveau ${L.id} : ${esc(L.name)} <span class="chip">${esc(L.cefr)}</span></h2>
            <p class="muted">${L.weeks} semaines (${esc(L.hours)}) · domaine ${L.domainDays} jours sur 6 · ${esc(L.outcome)}</p></div>
            ${L.id === p.level ? `<span class="chip ok">Niveau actuel</span>` : `<button class="btn small ghost" data-level="${L.id}">Choisir ce niveau</button>`}</div>
          <div class="block-list">${L.blocks.map((b, i) => `
            <a class="block-item ${L.id === p.level && i === p.block ? "current" : ""}" href="#/block/${b.id}">
              <span class="bnum">${b.num}</span>
              <span class="binfo"><strong>${esc(b.title)}</strong><small>Sem. ${esc(b.weeks)} · ${esc(b.themes)}</small><small class="muted">${esc(b.grammarSummary)}</small>${bar(St.blockCompletion(b.id))}</span>
              ${b.vocabTarget ? `<span class="chip">${b.vocabTarget} mots</span>` : ""}
            </a>`).join("")}</div>
          <details><summary>Routine du niveau et test de sortie</summary>
            <ul>${L.routine.map(([t, d]) => `<li><strong>${esc(t)} :</strong> ${esc(d)}</li>`).join("")}</ul>
            <h4>Test de sortie</h4><ul>${L.exitTasks.map(t => `<li>${esc(t)}</li>`).join("")}</ul><p class="small muted">${esc(L.failRule)}</p>
          </details>
        </section>`).join("")}`;
    el.querySelectorAll("[data-level]").forEach(b => b.onclick = () => { if (confirm("Changer de niveau ? Votre progression est conservée.")) { St.setLevel(Number(b.dataset.level), 0); DMAM.render(); } });
  };

  /* ================= Bloc ================= */
  V.block = function (el, args) {
    const f = St.findBlock(args[0]); if (!f) { el.innerHTML = "<p>Bloc introuvable.</p>"; return; }
    const { level: L, block: b } = f, tab = args[1] || "vocab";
    const pr = St.p.progress[b.id] || {};
    const isCurrent = L.id === St.p.level && L.blocks.indexOf(b) === St.p.block;
    el.innerHTML = `
      <header class="page-head"><div><p class="muted small"><a href="#/course">Parcours</a> › Niveau ${L.id} ${esc(L.name)}</p><h1>Bloc ${b.num} : ${esc(b.title)}</h1>
        <p class="muted">Semaines ${esc(b.weeks)} · ${esc(b.themes)}</p></div>
        ${isCurrent ? `<span class="chip ok">Bloc actuel</span>` : `<button class="btn small" data-act="setcur">Définir comme bloc actuel</button>`}</header>
      <div class="tabs scroll">${St.ACTIVITIES.map(([k, n]) => `<a href="#/block/${b.id}/${k}" class="${k === tab ? "cur" : ""}">${pr[k] != null ? "✔ " : ""}${n}</a>`).join("")}</div>
      <section class="card" data-ref="c"></section>`;
    const sc = el.querySelector('[data-act="setcur"]');
    if (sc) sc.onclick = () => { if (L.id !== St.p.level) St.setLevel(L.id, L.blocks.indexOf(b)); else St.setBlock(L.blocks.indexOf(b)); DMAM.render(); };
    const c = el.querySelector('[data-ref="c"]');
    const mark = act => s => St.markActivity(b.id, act, s);
    if (tab === "vocab") C.vocab(c, b.vocab, b.id, { onDone: mark("vocab") });
    else if (tab === "grammar") C.grammar(c, b.grammar, { onDone: mark("grammar") });
    else if (tab === "dialogue") C.dialogue(c, b.dialogue, { accents: !!b.listeningAccents || L.id === 3, onDone: mark("dialogue") });
    else if (tab === "reading") C.reading(c, b.reading, { onDone: mark("reading") });
    else if (tab === "exercises") { c.innerHTML = `<p class="muted">Série mixte : images, sens, traduction, grammaire, ordre des mots, dictée.</p><div data-ref="q"></div>`; const build = () => DMAM.Build.forBlock(b, 15); DMAM.Quiz.run(c.querySelector('[data-ref="q"]'), build(), { label: "Exercices bloc " + b.id, rebuild: build, onFinish: mark("exercises") }); }
    else if (tab === "speak") {
      c.innerHTML = `<h3>Prononciation</h3><div data-ref="sl"></div><h3>Production orale</h3><div data-ref="rec"></div>`;
      C.speakList(c.querySelector('[data-ref="sl"]'), b.sentences, { onDone: mark("speak") });
      C.recorder(c.querySelector('[data-ref="rec"]'), { prompt: b.speaking.prompt, hints: b.speaking.hints, seconds: b.speaking.seconds, kind: "block", onDone: () => St.markActivity(b.id, "speak", 100) });
    } else if (tab === "write") C.writing(c, Object.assign({ key: b.id }, b.writing), { onDone: mark("write") });
  };

  /* ================= Cartes mémoire ================= */
  V.cards = function (el, args) {
    const cs = St.cardStats(), L = St.level();
    if (args[0] === "review" || args[0] === "reverse") {
      el.innerHTML = `<header class="page-head"><h1>Révision ${args[0] === "reverse" ? "(français → anglais)" : ""}</h1><a class="btn ghost" href="#/cards">Terminer</a></header><section class="card" data-ref="c"></section>`;
      C.cards(el.querySelector('[data-ref="c"]'), { reverse: args[0] === "reverse" });
      return;
    }
    const q = (args[1] || "").toLowerCase();
    const list = Object.values(St.p.cards).filter(c => !q || (c.en + " " + c.fr).toLowerCase().includes(q)).sort((a, b) => a.due - b.due);
    el.innerHTML = `<header class="page-head"><div><h1>Cartes mémoire</h1><p class="muted">Répétition espacée : chaque mot revient juste avant que vous l'oubliiez. ${L.newCardsPerDay} nouveaux mots par jour au niveau ${esc(L.name)}, toujours dans une phrase complète.</p></div></header>
      <div class="stats-row"><div class="stat"><b>${cs.due}</b><span>à réviser</span></div><div class="stat"><b>${cs.known}</b><span>appris</span></div><div class="stat"><b>${cs.mature}</b><span>bien ancrés (21 j+)</span></div><div class="stat"><b>${cs.total}</b><span>au total</span></div></div>
      <div class="row gap wrap"><a class="btn primary big" href="#/cards/review">▶️ Réviser maintenant</a><a class="btn" href="#/cards/reverse">🔁 Mode inversé (FR → EN)</a></div>
      <section class="card"><h3>Ajouter une carte</h3>
        <form class="row gap wrap" data-ref="add"><input class="input" name="en" placeholder="Mot ou expression en anglais" required><input class="input" name="fr" placeholder="Traduction" required><input class="input grow" name="ex" placeholder="Phrase d'exemple (recommandé)"><button class="btn">Ajouter</button></form></section>
      <section class="card"><div class="row between wrap"><h3>Mes cartes (${list.length})</h3><input class="input" data-ref="search" placeholder="Rechercher…" value="${esc(q)}"></div>
        <table class="table"><thead><tr><th></th><th>Anglais</th><th>Français</th><th>Prochaine</th><th>Réussite</th><th></th></tr></thead><tbody>
        ${list.slice(0, 300).map(c => `<tr><td>${c.img || ""}</td><td><button class="link" data-say="${esc(c.en)}">${esc(c.en)}</button></td><td>${esc(c.fr)}</td><td class="small">${c.due <= Date.now() ? "aujourd'hui" : new Date(c.due).toLocaleDateString("fr-FR")}</td><td class="small">${c.seen ? Math.round((c.right || 0) / c.seen * 100) + " %" : "—"}</td><td><button class="icon-btn" data-del="${esc(c.id)}" title="Supprimer">🗑️</button></td></tr>`).join("") || `<tr><td colspan="6" class="muted">Aucune carte. Lancez une révision : les nouveaux mots du bloc sont ajoutés automatiquement.</td></tr>`}
        </tbody></table></section>`;
    el.querySelector('[data-ref="add"]').onsubmit = e => { e.preventDefault(); const f = e.target; St.introduce("custom", [{ en: f.en.value.trim(), fr: f.fr.value.trim(), ex: f.ex.value.trim() }]); DMAM.render(); };
    el.querySelector('[data-ref="search"]').onchange = e => { location.hash = "#/cards/list/" + encodeURIComponent(e.target.value); };
    el.querySelectorAll("[data-say]").forEach(b => b.onclick = () => S.speak(b.dataset.say));
    el.querySelectorAll("[data-del]").forEach(b => b.onclick = () => { St.update(p => { delete p.cards[b.dataset.del]; }); b.closest("tr").remove(); });
  };

  /* ================= Mon domaine ================= */
  V.domain = function (el, args) {
    const p = St.p, D = St.domain(), tab = args[0] || "kit", L = St.level();
    el.innerHTML = `<header class="page-head"><div><h1>${D.icon} Mon domaine : ${esc(D.name)}</h1><p class="muted">Le module domaine transforme votre secteur en matériau d'entraînement. Il occupe ${L.domainDays} jours sur 6 à votre niveau.</p></div>
        <select class="input" data-ref="dom">${DMAM.DOMAINS.map(d => `<option value="${d.id}" ${d.id === p.domain ? "selected" : ""}>${d.icon} ${esc(d.name)}</option>`).join("")}<option value="custom" ${p.domain === "custom" ? "selected" : ""}>⭐ Autre domaine</option></select></header>
      <div class="tabs scroll">${[["kit", "Kit de vocabulaire"], ["phrases", "Phrases modèles"], ["doc", "Document type"], ["roleplay", "Jeu de rôle"], ["method", "Méthode en 5 étapes"], ["mine", "Mes mots"]].map(([k, n]) => `<a href="#/domain/${k}" class="${k === tab ? "cur" : ""}">${n}</a>`).join("")}</div>
      <section class="card" data-ref="c"></section>`;
    el.querySelector('[data-ref="dom"]').onchange = e => { St.update(x => { x.domain = e.target.value; const d = DMAM.DOMAINS.find(y => y.id === x.domain); if (d && !x.situations.some(Boolean)) x.situations = d.situations.slice(); }); DMAM.render(); };
    const c = el.querySelector('[data-ref="c"]');
    if (tab === "kit") {
      if (!D.vocab.length) { c.innerHTML = `<p>Ajoutez vos premiers mots dans l'onglet « Mes mots », ou demandez un kit à l'assistant IA.</p>`; return; }
      C.vocab(c, D.vocab, "domain:" + D.id, {});
    } else if (tab === "phrases") {
      if (!D.sentences.length) { c.innerHTML = `<p>Pas encore de phrases modèles.</p>`; return; }
      C.speakList(c, D.sentences, { onDone: s => St.log({ label: "Phrases domaine", score: s }) });
    } else if (tab === "doc") {
      if (!D.email) { c.innerHTML = `<p>Pas de document type pour ce domaine. Collez-en un depuis votre vrai travail dans l'atelier d'écriture.</p>`; return; }
      c.innerHTML = `<div data-ref="l"></div><h3>À vous</h3><p class="muted">Adaptez ce document à votre situation réelle.</p><div data-ref="w"></div>`;
      V.domainListening(c.querySelector('[data-ref="l"]'), Object.assign({}, D, { sentences: [] }));
      C.writing(c.querySelector('[data-ref="w"]'), { key: "domain-" + D.id, prompt: "Rédigez votre propre version de ce document pour une situation réelle de votre travail.", minWords: L.id === 1 ? 60 : L.id === 2 ? 150 : 250, maxWords: L.id === 1 ? 100 : L.id === 2 ? 250 : 600, model: D.email });
    } else if (tab === "roleplay") {
      const sits = (p.situations || []).filter(Boolean).concat(D.situations.filter(s => !(p.situations || []).includes(s)));
      c.innerHTML = `<p>Refaites chaque situation cible en jeu de rôle avec l'assistant IA, puis en situation réelle dès que possible.</p>
        <label>Situation <select class="input" data-ref="sit">${sits.map(s => `<option>${esc(s)}</option>`).join("")}</select></label>
        <label>Rôle joué par l'IA <input class="input" data-ref="role" value="${esc(D.roleplay.role)}"></label>
        <pre class="prompt" data-ref="pr"></pre><button class="btn primary" data-act="cp">📋 Copier la consigne</button>
        <h3>Puis entraînez-vous à voix haute</h3><div data-ref="rec"></div>`;
      const upd = () => { c.querySelector('[data-ref="pr"]').textContent = DMAM.fillPrompt(DMAM.AI_PROMPTS[1].text, { situation: c.querySelector('[data-ref="sit"]').value, role: c.querySelector('[data-ref="role"]').value }); };
      c.querySelector('[data-ref="sit"]').onchange = upd; c.querySelector('[data-ref="role"]').oninput = upd; upd();
      c.querySelector('[data-act="cp"]').onclick = e => DMAM.copy(c.querySelector('[data-ref="pr"]').textContent, e.target);
      C.recorder(c.querySelector('[data-ref="rec"]'), { prompt: "Jouez la situation en anglais : " + (sits[0] || ""), seconds: L.id === 1 ? 120 : L.id === 2 ? 300 : 600, kind: "domain" });
    } else if (tab === "method") {
      const ds = p.domainSteps || {};
      c.innerHTML = `<h3>La méthode en 5 étapes</h3><p class="muted">Elle se répète à chaque niveau. Plus le niveau monte, plus le contenu est authentique.</p>
        <ol class="method">${DMAM.DOMAIN_STEPS.map(([t, d], i) => `<li><label class="check"><input type="checkbox" data-s="${i}" ${ds[i] ? "checked" : ""}><span><strong>${esc(t)}</strong> — ${esc(d)}</span></label></li>`).join("")}</ol>
        <h3>Mes 3 situations cibles</h3>${[0, 1, 2].map(i => `<input class="input" data-sit="${i}" value="${esc(p.situations[i] || "")}" placeholder="Situation ${i + 1}">`).join("")}
        <label>Échéance <input class="input" type="date" data-ref="date" value="${esc(p.targetDate)}"></label>
        <p class="small muted">Tâche de sortie du domaine : <strong>${esc(D.exitTask)}</strong></p>
        <h3>Ce qui change selon le niveau</h3><table class="table"><thead><tr><th>Niveau</th><th>Sources de contenu</th><th>Tâche type</th></tr></thead><tbody>${DMAM.DOMAIN_BY_LEVEL.map(r => `<tr>${r.map(x => `<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
      c.querySelectorAll("[data-s]").forEach(x => x.onchange = () => St.update(pp => { pp.domainSteps = pp.domainSteps || {}; pp.domainSteps[x.dataset.s] = x.checked; }));
      c.querySelectorAll("[data-sit]").forEach(x => x.onchange = () => St.update(pp => { pp.situations[Number(x.dataset.sit)] = x.value.trim(); }));
      c.querySelector('[data-ref="date"]').onchange = e => St.update(pp => { pp.targetDate = e.target.value; });
    } else if (tab === "mine") {
      const mine = p.customVocab || [];
      c.innerHTML = `<p class="muted">Construisez votre kit : objectif 100 mots et expressions, 20 phrases modèles. Ces mots entrent dans vos cartes et vos journées domaine.</p>
        <form class="row gap wrap" data-ref="f"><input class="input" name="en" placeholder="Terme anglais" required><input class="input" name="fr" placeholder="Traduction" required><input class="input grow" name="ex" placeholder="Phrase d'exemple"><button class="btn primary">Ajouter</button></form>
        <details><summary class="small">Importer une liste (une ligne par terme : anglais ; français ; exemple)</summary><textarea class="input" rows="5" data-ref="bulk" placeholder="yield ; rendement ; Our yield doubled."></textarea><button class="btn small" data-act="bulk">Importer</button></details>
        <p><span class="chip">${mine.length} / 100 mots</span></p>
        <ul class="examples">${mine.map((v, i) => `<li><button class="icon-btn" data-say="${esc(v.en)}">🔊</button> <strong>${esc(v.en)}</strong> — ${esc(v.fr)} <span class="muted small">${esc(v.ex || "")}</span> <button class="icon-btn" data-del="${i}">🗑️</button></li>`).join("")}</ul>`;
      const add = list => St.update(pp => { pp.customVocab = (pp.customVocab || []).concat(list.filter(v => v.en && v.fr)); });
      c.querySelector('[data-ref="f"]').onsubmit = e => { e.preventDefault(); add([{ en: e.target.en.value.trim(), fr: e.target.fr.value.trim(), ex: e.target.ex.value.trim() }]); DMAM.render(); };
      c.querySelector('[data-act="bulk"]').onclick = () => { add(c.querySelector('[data-ref="bulk"]').value.split("\n").map(l => l.split(/[;\t]/).map(x => x.trim())).map(([en, fr, ex]) => ({ en, fr, ex }))); DMAM.render(); };
      c.querySelectorAll("[data-say]").forEach(b => b.onclick = () => S.speak(b.dataset.say));
      c.querySelectorAll("[data-del]").forEach(b => b.onclick = () => { St.update(pp => { pp.customVocab.splice(Number(b.dataset.del), 1); }); DMAM.render(); });
    }
  };

  /* ================= Prononciation ================= */
  V.pron = function (el, args) {
    const item = DMAM.PRONUNCIATION.find(x => x.id === args[0]);
    if (!item) {
      el.innerHTML = `<header class="page-head"><div><h1>Laboratoire de prononciation</h1><p class="muted">5 minutes par jour sur un son difficile pour un francophone. Écoutez les paires minimales, distinguez-les, puis prononcez.</p></div></header>
        <div class="tile-grid">${DMAM.PRONUNCIATION.map(x => `<a class="tile-card" href="#/pron/${x.id}"><span class="ipa">${esc(x.ipa)}</span><strong>${esc(x.title)}</strong><small>${esc(x.pairs.slice(0, 2).map(p => p.join(" / ")).join(" · "))}</small></a>`).join("")}</div>
        ${S.hasSTT ? "" : `<p class="warn small">La reconnaissance vocale n'est pas disponible dans ce navigateur : utilisez Chrome ou Edge pour obtenir un score de prononciation.</p>`}`;
      return;
    }
    el.innerHTML = `<header class="page-head"><div><p class="small"><a href="#/pron">Prononciation</a></p><h1>${esc(item.title)} <span class="chip">${esc(item.ipa)}</span></h1></div></header>
      <section class="card soft"><p>${esc(item.tip)}</p></section>
      <section class="card"><h3>1. Écouter les paires minimales</h3><div class="pairs">${item.pairs.map(pr => `<div class="pair">${pr.map(w => `<button class="btn" data-say="${esc(w)}">🔊 ${esc(w)}</button>`).join("<span>/</span>")}</div>`).join("")}</div></section>
      <section class="card"><h3>2. Distinguer à l'oreille</h3><div data-ref="q"></div></section>
      <section class="card"><h3>3. Prononcer</h3><div data-ref="sp"></div></section>`;
    el.querySelectorAll("[data-say]").forEach(b => b.onclick = () => S.speak(b.dataset.say.replace(/[A-Z]{2,}/g, m => m.toLowerCase()), { rate: 0.8 }));
    const build = () => U.shuffle(item.pairs.concat(item.pairs)).slice(0, 8).map(pr => { const w = pr[Math.random() < 0.5 ? 0 : 1]; return { type: "choice", kind: "Discrimination", audio: w.toLowerCase(), autoplay: true, prompt: `<div class="q-ear">🔊</div><p class="q-hint">Quel mot entendez-vous ?</p>`, options: pr.map(x => ({ value: x, html: esc(x) })), answer: w }; });
    DMAM.Quiz.run(el.querySelector('[data-ref="q"]'), build(), { label: "Prononciation " + item.title, rebuild: build });
    C.speakList(el.querySelector('[data-ref="sp"]'), item.sentences.concat(item.pairs.map(p => p.join(", ").replace(/[A-Z]{2,}/g, m => m.toLowerCase()))), {});
  };

  /* ================= Atelier d'écriture ================= */
  V.write = function (el, args) {
    const L = St.level(), b = St.block(), D = St.domain();
    const tasks = [["block", `Bloc ${b.num} : ${b.title}`, Object.assign({ key: b.id }, b.writing)]];
    L.blocks.forEach(x => { if (x.id !== b.id) tasks.push([x.id, `Bloc ${x.num} : ${x.title}`, Object.assign({ key: x.id }, x.writing)]); });
    if (D.email) tasks.push(["domain", "Domaine : document type", { key: "domain-" + D.id, prompt: "Rédigez votre version du document type de votre domaine pour une situation réelle.", minWords: L.id === 1 ? 60 : 150, maxWords: L.id === 1 ? 100 : 300, model: D.email }]);
    tasks.push(["errors", "Mes erreurs en phrases complètes", { key: "errors", prompt: "Réécrivez vos 10 erreurs les plus fréquentes sous forme de phrases complètes et correctes (voir le carnet d'erreurs).", minWords: 50, maxWords: 200 }]);
    tasks.push(["free", "Texte libre", { key: "free", prompt: "Écrivez librement en anglais (journal, e-mail réel, résumé d'un article…).", minWords: 0 }]);
    const cur = tasks.find(t => t[0] === args[0]) || tasks[0];
    const hist = St.p.writings || [];
    el.innerHTML = `<header class="page-head"><div><h1>Atelier d'écriture</h1><p class="muted">Écrivez sans traducteur, analysez, puis faites corriger par l'assistant IA « sans reformulation complète » pour repérer vos fautes fréquentes.</p></div>
        <select class="input" data-ref="task">${tasks.map(t => `<option value="${t[0]}" ${t === cur ? "selected" : ""}>${esc(t[1])}</option>`).join("")}</select></header>
      <section class="card" data-ref="c"></section>
      <section class="card"><h3>Mes textes (${hist.length})</h3>${hist.length ? `<ul class="history">${hist.slice(0, 30).map(w => `<li><details><summary><strong>${U.fmtDate(w.date)}</strong> · ${w.words} mots · ${w.errorsPer50} err./50 mots <span class="muted small">${esc(w.prompt.slice(0, 70))}…</span></summary><pre class="model">${esc(w.text)}</pre></details></li>`).join("")}</ul>` : `<p class="muted">Aucun texte enregistré.</p>`}</section>`;
    el.querySelector('[data-ref="task"]').onchange = e => { location.hash = "#/write/" + e.target.value; };
    C.writing(el.querySelector('[data-ref="c"]'), cur[2], { onDone: () => { if (cur[0] === "block") St.markActivity(b.id, "write"); else if (St.findBlock(cur[0])) St.markActivity(cur[0], "write"); } });
  };

  /* ================= Expression orale / enregistrements ================= */
  V.record = function (el) {
    const L = St.level(), b = St.block();
    const prompts = [
      [b.speaking.prompt, b.speaking.seconds, b.speaking.hints],
      ["Ma minute de référence : présentez-vous (nom, métier, ville, activité).", 60, ["My name is …", "I work as …", "I live in …"]],
      ["Mon travail et mes projets.", 120, []],
      ["Résumez ce que vous avez appris cette semaine.", L.id === 1 ? 60 : 180, []],
      ["Intervention improvisée : donnez votre avis sur une actualité de votre domaine.", 300, []]
    ];
    el.innerHTML = `<header class="page-head"><div><h1>Expression orale</h1><p class="muted">Enregistrez-vous et réécoutez : c'est le moyen le plus rapide de repérer vos fautes. Comparez avec votre enregistrement de référence pour mesurer vos progrès.</p></div></header>
      <section class="card"><label>Sujet <select class="input" data-ref="p">${prompts.map((p, i) => `<option value="${i}">${esc(p[0])} (${Math.round(p[1] / 60) || 1} min)</option>`).join("")}</select></label><div data-ref="rec"></div></section>
      <section class="card"><h3>Comparer : référence ↔ dernier enregistrement</h3><div data-ref="cmp"><p class="muted">Chargement…</p></div></section>
      <section class="card"><h3>Mes enregistrements</h3><div data-ref="list"><p class="muted">Chargement…</p></div></section>`;
    const recBox = el.querySelector('[data-ref="rec"]'), sel = el.querySelector('[data-ref="p"]');
    const mount = () => { const p = prompts[Number(sel.value)]; C.recorder(recBox, { prompt: p[0], seconds: p[1], hints: p[2], kind: Number(sel.value) === 1 ? "reference" : "free", onDone: () => setTimeout(loadList, 300) }); };
    sel.onchange = mount; mount();
    function loadList() {
      DMAM.Rec.list(St.p.id).then(list => {
        const box = el.querySelector('[data-ref="list"]'), cmp = el.querySelector('[data-ref="cmp"]');
        if (!box) return;
        const ref = list.find(r => r.ref) || list[list.length - 1], last = list[0];
        cmp.innerHTML = ref && last && ref.id !== last.id ? `<div class="grid2">${[["Référence", ref], ["Dernier", last]].map(([t, r]) => `<div><strong>${t}</strong> <span class="muted small">${U.fmtDate(r.date)} · ${r.seconds} s</span><canvas width="500" height="60" data-w="${r.id}"></canvas><audio controls src="${URL.createObjectURL(r.blob)}"></audio></div>`).join("")}</div>
          <p class="small">Écrivez 3 progrès et 1 erreur à corriger (bilan des 4 semaines dans <a href="#/progress">Suivi</a>).</p>` : `<p class="muted">Faites au moins deux enregistrements (dont votre minute de référence) pour comparer.</p>`;
        box.innerHTML = list.length ? `<ul class="rec-list">${list.map(r => `<li><div class="row between wrap"><span>${r.ref ? "⭐ " : ""}<strong>${esc(r.title.slice(0, 80))}</strong> <span class="muted small">${U.fmtDate(r.date)} · ${r.seconds} s</span></span>
            <span class="row gap"><button class="btn tiny ghost" data-ref-id="${r.id}">${r.ref ? "Retirer la référence" : "⭐ Référence"}</button><button class="btn tiny ghost" data-del="${r.id}">🗑️</button></span></div>
            <canvas width="600" height="44" data-w="${r.id}"></canvas><audio controls preload="none" src="${URL.createObjectURL(r.blob)}"></audio></li>`).join("")}</ul>` : `<p class="muted">Aucun enregistrement pour l'instant.</p>`;
        list.forEach(r => el.querySelectorAll(`[data-w="${r.id}"]`).forEach(cv => DMAM.Recorder.drawWave(r.blob, cv)));
        box.querySelectorAll("[data-del]").forEach(b2 => b2.onclick = () => { if (confirm("Supprimer cet enregistrement ?")) DMAM.Rec.remove(b2.dataset.del).then(loadList); });
        box.querySelectorAll("[data-ref-id]").forEach(b2 => b2.onclick = () => { const r = list.find(x => x.id === b2.dataset.refId); Promise.all(list.filter(x => x.ref).map(x => DMAM.Rec.update(x.id, { ref: false }))).then(() => r.ref ? null : DMAM.Rec.update(r.id, { ref: true })).then(loadList); });
      }).catch(() => { const box = el.querySelector('[data-ref="list"]'); if (box) box.innerHTML = `<p class="warn">Stockage audio indisponible dans ce navigateur.</p>`; el.querySelector('[data-ref="cmp"]').innerHTML = ""; });
    }
    loadList();
  };

  /* ================= Carnet d'erreurs ================= */
  V.errors = function (el, args) {
    const errs = St.p.errors || [];
    if (args[0] === "review") {
      const list = U.shuffle(errs.filter(e => !e.fixed));
      el.innerHTML = `<header class="page-head"><h1>Relecture du carnet</h1><a class="btn ghost" href="#/errors">Terminer</a></header><section class="card" data-ref="c"></section>`;
      const c = el.querySelector('[data-ref="c"]'); let i = 0;
      const draw = () => {
        if (i >= list.length) { c.innerHTML = `<div class="result-card"><div class="big-emoji">✅</div><h3>Relecture terminée</h3><a class="btn" href="#/errors">Retour au carnet</a></div>`; St.log({ label: "Relecture du carnet d'erreurs" }); return; }
        const e = list[i];
        c.innerHTML = `<p class="muted small">${i + 1} / ${list.length}</p><div class="flashcard"><div class="fc-fr">✘ ${esc(e.wrong)}</div><div class="fc-back" hidden><div class="fc-en">✔ ${esc(e.right)}</div><div class="fc-ex">${esc(e.rule)}</div></div></div>
          <div class="row center gap"><button class="btn primary" data-act="show">Quelle est la forme correcte ?</button></div>`;
        c.querySelector('[data-act="show"]').onclick = () => { c.querySelector(".fc-back").hidden = false; S.speak(e.right); c.querySelector(".row.center").innerHTML = `<button class="btn" data-act="n">Encore fréquente</button><button class="btn primary" data-act="f">Corrigée ✔</button>`; c.querySelector('[data-act="n"]').onclick = () => { St.update(() => { e.count = (e.count || 1) + 1; }); i++; draw(); }; c.querySelector('[data-act="f"]').onclick = () => { St.update(() => { e.fixed = true; }); i++; draw(); }; };
      };
      draw(); return;
    }
    el.innerHTML = `<header class="page-head"><div><h1>Carnet d'erreurs</h1><p class="muted">Notez vos 10 erreurs les plus fréquentes, corrigez-les en phrases complètes et relisez-les chaque semaine.</p></div>
        ${errs.some(e => !e.fixed) ? `<a class="btn primary" href="#/errors/review">▶️ Relire mes erreurs</a>` : ""}</header>
      <section class="card"><form class="grid-form" data-ref="f"><input class="input" name="wrong" placeholder="Ce que j'ai dit / écrit (ex. I am agree)" required><input class="input" name="right" placeholder="Forme correcte (ex. I agree)" required><input class="input" name="rule" placeholder="Règle en une phrase"><button class="btn primary">Ajouter</button></form></section>
      <section class="card"><table class="table"><thead><tr><th>✘ Erreur</th><th>✔ Correction</th><th>Règle</th><th>Fréq.</th><th></th></tr></thead><tbody>
      ${errs.map((e, i) => `<tr class="${e.fixed ? "fixed" : ""}"><td>${esc(e.wrong)}</td><td><button class="link" data-say="${esc(e.right)}">${esc(e.right)}</button></td><td class="small">${esc(e.rule)}</td><td>${e.count || 1}</td>
        <td class="nowrap"><button class="icon-btn" title="Créer une carte mémoire" data-card="${i}">🃏</button><button class="icon-btn" title="${e.fixed ? "Réactiver" : "Marquer corrigée"}" data-fix="${i}">${e.fixed ? "↩️" : "✅"}</button><button class="icon-btn" data-del="${i}">🗑️</button></td></tr>`).join("") || `<tr><td colspan="5" class="muted">Votre carnet est vide. Les erreurs détectées dans les exercices et l'atelier d'écriture peuvent y être ajoutées d'un clic.</td></tr>`}
      </tbody></table></section>`;
    el.querySelector('[data-ref="f"]').onsubmit = e => { e.preventDefault(); const f = e.target; St.addError({ wrong: f.wrong.value.trim(), right: f.right.value.trim(), rule: f.rule.value.trim() }); DMAM.render(); };
    el.querySelectorAll("[data-say]").forEach(b => b.onclick = () => S.speak(b.dataset.say));
    el.querySelectorAll("[data-fix]").forEach(b => b.onclick = () => { St.update(p => { const e = p.errors[Number(b.dataset.fix)]; e.fixed = !e.fixed; }); DMAM.render(); });
    el.querySelectorAll("[data-del]").forEach(b => b.onclick = () => { St.update(p => { p.errors.splice(Number(b.dataset.del), 1); }); DMAM.render(); });
    el.querySelectorAll("[data-card]").forEach(b => b.onclick = () => { const e = errs[Number(b.dataset.card)]; St.introduce("errors", [{ en: e.right, fr: "✘ " + e.wrong, ex: e.rule }]); b.textContent = "✔"; });
  };

  /* ================= Suivi ================= */
  V.progress = function (el) {
    const p = St.p, L = St.level();
    const weeks = [...Array(8)].map((_, i) => U.addDays(U.weekKey(), -7 * (7 - i))).filter(wk => U.daysBetween(U.weekKey(p.createdAt), wk) >= 0);
    const stats = weeks.map(wk => St.weekStats(wk));
    const cur = stats[stats.length - 1], prev = stats[stats.length - 2];
    let advice = DMAM.DECISION_RULES[0][1], adviceWhy = DMAM.DECISION_RULES[0][0];
    if (prev && prev.days < 4 && cur.days < 4 && weeks.length >= 2) { advice = DMAM.DECISION_RULES[1][1]; adviceWhy = DMAM.DECISION_RULES[1][0]; }
    const comp = Number(cur.comprehension);
    if (comp && comp < 60) { advice = DMAM.DECISION_RULES[2][1]; adviceWhy = DMAM.DECISION_RULES[2][0]; }
    if (comp && comp > 90) { advice = DMAM.DECISION_RULES[3][1]; adviceWhy = DMAM.DECISION_RULES[3][0]; }
    const dayNum = U.daysBetween(p.createdAt, U.dateKey()) + 1;
    const days28 = [...Array(28)].map((_, i) => U.addDays(U.dateKey(), i - 27));
    el.innerHTML = `<header class="page-head"><div><h1>Suivi et évaluation</h1><p class="muted">On mesure la progression par des tâches réussies, pas par des heures passées. Quatre repères : régularité, vocabulaire, oral, écrit.</p></div></header>
      <section class="card"><h3>Fiche de suivi hebdomadaire</h3><p class="small muted">Remplie automatiquement à partir de votre activité. Cochez la tâche réelle et notez l'erreur à corriger.</p>
        <div class="table-wrap"><table class="table"><thead><tr><th>Semaine du</th><th>Jours pratiqués (sur 6)</th><th>Mots appris</th><th>Oral (min)</th><th>Écrit (mots)</th><th>Minutes</th><th>Tâche réelle faite</th><th>Erreur à corriger</th><th>Compréhension %</th></tr></thead><tbody>
        ${stats.map(s => `<tr><td>${U.fmtDate(s.wk)}</td><td><strong>${s.days}</strong>/6</td><td>${s.words}</td><td>${s.oralMin}</td><td>${s.written}</td><td>${s.minutes}</td>
          <td><label class="check"><input type="checkbox" data-wk="${s.wk}" data-f="realTask" ${s.realTask ? "checked" : ""}><input class="input slim" data-wk="${s.wk}" data-f="realTaskText" value="${esc(s.realTaskText)}" placeholder="laquelle ?"></label></td>
          <td><input class="input slim" data-wk="${s.wk}" data-f="error" value="${esc(s.error)}"></td><td><input class="input slim num" type="number" min="0" max="100" data-wk="${s.wk}" data-f="comprehension" value="${esc(s.comprehension)}"></td></tr>`).join("")}
        </tbody></table></div>
        <div class="advice"><strong>Recommandation :</strong> ${esc(advice)} <span class="muted small">(${esc(adviceWhy)})</span></div></section>
      <section class="card"><h3>Régularité (28 derniers jours)</h3><div class="heat">${days28.map(k => { const m = Math.round(((p.days[k] || {}).activeSec || 0) / 60); return `<span class="hd ${St.practisedDay(k) ? (m >= p.dailyMinutes * 0.8 ? "l3" : "l2") : m ? "l1" : ""}" title="${U.fmtDate(k)} : ${m} min"></span>`; }).join("")}</div></section>
      <section class="card"><h3>Bilan toutes les 4 semaines</h3><p class="small muted">Comparez un enregistrement à celui d'il y a 4 semaines. Ces réponses définissent le kit du bloc suivant.</p>
        <form data-ref="rv"><label>Quel progrès concret puis-je montrer ?<textarea class="input" name="a" rows="2"></textarea></label><label>Quelle erreur est encore fréquente ?<textarea class="input" name="b" rows="2"></textarea></label><label>Quelle situation de mon domaine est la prochaine à cibler ?<textarea class="input" name="c" rows="2"></textarea></label><button class="btn primary">Enregistrer le bilan</button></form>
        ${(p.reviews || []).map(r => `<details><summary>${U.fmtDate(r.date)}</summary><p><strong>Progrès :</strong> ${esc(r.a)}<br><strong>Erreur :</strong> ${esc(r.b)}<br><strong>Prochaine situation :</strong> ${esc(r.c)}</p></details>`).join("")}</section>
      <section class="card"><h3>Règles de décision</h3><table class="table"><tbody>${DMAM.DECISION_RULES.map(r => `<tr><td>${esc(r[0])}</td><td><strong>${esc(r[1])}</strong></td></tr>`).join("")}</tbody></table></section>
      <section class="card"><h3>Plan de démarrage : les 30 premiers jours</h3><p class="small muted">Le tableau suit le niveau Débutant ; pour les autres niveaux, gardez la même structure avec le bloc 1 du niveau. Vous êtes au jour ${dayNum}.</p>
        <table class="table"><thead><tr><th>Jours</th><th>Objectif</th><th>Actions</th></tr></thead><tbody>${DMAM.START_PLAN.map(x => `<tr class="${x.days.includes(dayNum) ? "current" : dayNum > x.days[x.days.length - 1] ? "past" : ""}"><td>${x.days.length > 1 ? x.days[0] + " à " + x.days[x.days.length - 1] : x.days[0]}</td><td>${esc(x.title)}</td><td>${esc(x.actions)}</td></tr>`).join("")}</tbody></table></section>`;
    el.querySelectorAll("[data-wk]").forEach(inp => inp.onchange = () => St.update(pp => { pp.weeks[inp.dataset.wk] = pp.weeks[inp.dataset.wk] || {}; pp.weeks[inp.dataset.wk][inp.dataset.f] = inp.type === "checkbox" ? inp.checked : inp.value; }));
    el.querySelector('[data-ref="rv"]').onsubmit = e => { e.preventDefault(); const f = e.target; St.update(pp => { pp.reviews.unshift({ date: U.dateKey(), a: f.a.value, b: f.b.value, c: f.c.value }); }); DMAM.render(); };
  };

  /* ================= Test de sortie ================= */
  V.test = function (el) {
    const p = St.p, L = St.level();
    const t = p.exitTests[L.id] = p.exitTests[L.id] || { tasks: {}, quiz: null };
    const quizIdx = L.exitTasks.length - 1;
    const results = L.exitTasks.map((_, i) => i === quizIdx ? (t.quiz == null ? null : t.quiz >= 85) : (t.tasks[i] == null ? null : t.tasks[i]));
    const failed = results.filter(r => r === false).length, pending = results.filter(r => r == null).length;
    const passed = pending === 0 && failed <= 1;
    const links = { 1: ["#/record", "#/record", "#/write", "#/block/" + L.blocks[L.blocks.length - 1].id + "/reading"], 2: ["#/record", "#/domain/roleplay", "#/write/domain", "#/resources", "#/record"], 3: ["#/record", "#/domain/roleplay", "#/write", "#/block/3-3/reading", "#/write", "#/assistant"] }[L.id];
    el.innerHTML = `<header class="page-head"><div><h1>Test de sortie — Niveau ${L.id} : ${esc(L.name)}</h1><p class="muted">Réussissez ces tâches (au plus 1 tâche manquée) pour passer au niveau suivant. Enregistrez-vous ou faites vérifier par l'assistant IA / un partenaire, puis indiquez le résultat honnêtement.</p></div><a class="btn ghost" href="#/placement">Test de placement</a></header>
      <section class="card"><ol class="exit">${L.exitTasks.map((task, i) => `<li class="${results[i] === true ? "ok" : results[i] === false ? "ko" : ""}"><span>${esc(task)}</span>
        ${i === quizIdx ? `<span class="row gap">${t.quiz != null ? `<span class="chip ${t.quiz >= 85 ? "ok" : "warn"}">${t.quiz} %</span>` : ""}<button class="btn small primary" data-act="quiz">Passer le quiz</button></span>`
          : `<span class="row gap">${links && links[i] ? `<a class="btn tiny ghost" href="${links[i]}">S'entraîner</a>` : ""}<button class="btn tiny ${t.tasks[i] === true ? "primary" : ""}" data-t="${i}" data-v="1">Réussi</button><button class="btn tiny ${t.tasks[i] === false ? "danger" : ""}" data-t="${i}" data-v="0">Échoué</button></span>`}</li>`).join("")}</ol>
        <div class="advice">${pending ? `${pending} tâche(s) à évaluer.` : passed ? `🎉 Test réussi (${failed} tâche manquée).` : `Test manqué (${failed} tâches échouées). ${esc(L.failRule)}`}</div>
        ${passed ? (L.id < 3 ? `<button class="btn primary big" data-act="up">Passer au niveau ${L.id + 1} →</button>` : `<p class="good-msg">Félicitations, vous avez atteint le niveau expert ! Maintenez 30 minutes par jour, 4 jours par semaine : un contenu natif, une production orale, une production écrite. Si vous avez besoin d'un justificatif officiel, préparez IELTS, TOEFL, TOEIC ou Cambridge C1 Advanced.</p>`) : ""}
        <div data-ref="quiz"></div></section>`;
    el.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { St.update(() => { t.tasks[Number(b.dataset.t)] = b.dataset.v === "1"; }); DMAM.render(); });
    const up = el.querySelector('[data-act="up"]'); if (up) up.onclick = () => { St.setLevel(L.id + 1, 0); location.hash = "#/home"; };
    el.querySelector('[data-act="quiz"]').onclick = () => {
      const all = L.blocks.flatMap(b => b.vocab);
      const items = DMAM.Build.meaning(all, 15).concat(DMAM.Build.reverse(all, 15));
      DMAM.Quiz.run(el.querySelector('[data-ref="quiz"]'), U.shuffle(items), { label: "Test de sortie : vocabulaire", onFinish: s => St.update(() => { t.quiz = s; }), onDone: () => DMAM.render(), doneLabel: "Voir le bilan du test" });
    };
    St.save();
  };

  /* ================= Assistant IA ================= */
  V.assistant = function (el) {
    const p = St.p, D = St.domain();
    el.innerHTML = `<header class="page-head"><div><h1>Assistant IA : votre professeur disponible à toute heure</h1><p class="muted">Copiez ces consignes dans une conversation avec un assistant IA (Claude ou autre). Elles sont pré-remplies avec votre profil ; modifiez les champs si besoin.</p></div></header>
      <section class="card"><div class="grid-form">
        <label>Métier<input class="input" data-f="job" value="${esc(p.job)}"></label>
        <label>Situation cible<select class="input" data-f="situation">${(p.situations || []).filter(Boolean).concat(D.situations).map(s => `<option>${esc(s)}</option>`).join("")}</select></label>
        <label>Rôle (jeu de rôle)<input class="input" data-f="role" value="${esc(D.roleplay.role)}"></label>
        <label>Sujet (contenu authentique)<input class="input" data-f="topic" value="${esc(D.name)}"></label></div></section>
      ${DMAM.AI_PROMPTS.map(pr => `<section class="card"><div class="row between"><h3>${esc(pr.title)}</h3><button class="btn primary small" data-cp="${pr.id}">📋 Copier</button></div><pre class="prompt" data-pr="${pr.id}"></pre></section>`).join("")}
      <section class="card soft"><h3>Conseils</h3><ul><li>Pour l'oral, utilisez le mode vocal de l'assistant si disponible, ou dictez vos réponses.</li><li>Ajoutez les erreurs relevées par l'IA à votre <a href="#/errors">carnet d'erreurs</a> et les mots utiles à vos <a href="#/cards">cartes</a>.</li><li>Une session par mois avec un tuteur ou un locuteur natif reste précieuse pour détecter ce que l'IA et vous ne voyez plus.</li></ul></section>`;
    const vals = () => { const o = {}; el.querySelectorAll("[data-f]").forEach(x => { o[x.dataset.f] = x.value; }); return o; };
    const upd = () => DMAM.AI_PROMPTS.forEach(pr => { el.querySelector(`[data-pr="${pr.id}"]`).textContent = DMAM.fillPrompt(pr.text, vals()); });
    el.querySelectorAll("[data-f]").forEach(x => x.oninput = x.onchange = upd); upd();
    el.querySelectorAll("[data-cp]").forEach(b => b.onclick = () => DMAM.copy(el.querySelector(`[data-pr="${b.dataset.cp}"]`).textContent, b));
  };

  /* ================= Méthode et ressources ================= */
  V.resources = function (el) {
    el.innerHTML = `<header class="page-head"><div><h1>Méthode et ressources</h1><p class="muted">Quatre habitudes font l'essentiel de la progression : écouter beaucoup, réviser avec espacement, parler à voix haute et corriger ses erreurs.</p></div></header>
      <section class="card"><h3>Quatre principes</h3><div class="tile-grid">${DMAM.PRINCIPLES.map(([t, d]) => `<div class="tile-card static"><strong>${esc(t)}</strong><small>${esc(d)}</small></div>`).join("")}</div></section>
      <section class="card"><h3>La journée type de 60 minutes</h3><ol><li><strong>Écouter ou lire (15 min)</strong> : un contenu adapté au niveau, relu ou réécouté deux fois.</li><li><strong>Mots et structures (15 min)</strong> : révision des cartes mémoire, puis une règle de grammaire en contexte.</li><li><strong>Parler ou écrire (15 min)</strong> : produire à voix haute ou par écrit, avec correction.</li><li><strong>Réinvestir (15 min)</strong> : refaire la tâche du jour avec d'autres mots, ou enregistrer un court résumé oral.</li></ol></section>
      <section class="card"><h3>Rythme de la semaine</h3><table class="table"><tbody>${DMAM.WEEK_RHYTHM.map(r => `<tr>${r.map(x => `<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></section>
      <section class="card"><h3>Ressources gratuites (ou avec version gratuite)</h3><p class="small muted">Leur offre peut changer : vérifiez avant de vous engager.</p><table class="table"><thead><tr><th>Usage</th><th>Ressource</th><th>Niveau</th></tr></thead><tbody>${DMAM.RESOURCES.map(r => `<tr><td>${esc(r.use)}</td><td>${esc(r.res)}</td><td>${esc(r.level)}</td></tr>`).join("")}</tbody></table></section>
      <section class="card"><h3>Les 3 niveaux</h3><table class="table"><thead><tr><th>Niveau</th><th>Repère CECRL</th><th>Durée</th><th>Domaine</th><th>Résultat attendu</th></tr></thead><tbody>${DMAM.LEVELS.map(L => `<tr><td>${L.id}. ${esc(L.name)}</td><td>${esc(L.cefr)}</td><td>${L.weeks} sem. (${esc(L.hours)})</td><td>${L.domainDays} j / 6</td><td>${esc(L.outcome)}</td></tr>`).join("")}</tbody></table><p class="small muted">Les durées supposent 60 minutes par jour, 6 jours par semaine. À 30 minutes par jour, comptez le double.</p></section>`;
  };

  /* ================= Paramètres ================= */
  V.settings = function (el) {
    const p = St.p, st = p.settings;
    const acc = S.availableAccents();
    el.innerHTML = `<header class="page-head"><h1>Paramètres</h1></header>
      <section class="card"><h3>Profil</h3><div class="grid-form">
        <label>Prénom<input class="input" data-p="name" value="${esc(p.name)}"></label><label>Métier<input class="input" data-p="job" value="${esc(p.job)}"></label>
        <label>Minutes par jour<select class="input" data-p="dailyMinutes">${[30, 45, 60, 90].map(m => `<option ${p.dailyMinutes === m ? "selected" : ""}>${m}</option>`).join("")}</select></label>
        <label>Heure de pratique<input class="input" type="time" data-p="practiceTime" value="${esc(p.practiceTime)}"></label></div></section>
      <section class="card"><h3>Voix et immersion</h3><div class="grid-form">
        <label>Accent de la voix<select class="input" data-s="accent">${(acc.length ? acc : S.ACCENTS.slice(0, 2)).map(([c, n]) => `<option value="${c}" ${st.accent === c ? "selected" : ""}>${n} (${c})</option>`).join("")}</select></label>
        <label>Vitesse : <span data-ref="rv">${st.rate}</span><input type="range" min="0.5" max="1.2" step="0.05" data-s="rate" value="${st.rate}"></label>
        <label class="check"><input type="checkbox" data-s="immersion" ${st.immersion ? "checked" : ""}> Mode immersion : masquer le texte anglais par défaut (comprendre d'abord à l'oreille)</label>
        <label class="check"><input type="checkbox" data-s="sounds" ${st.sounds !== false ? "checked" : ""}> Sons de bonne / mauvaise réponse</label></div>
        <button class="btn" data-act="test">🔊 Tester la voix</button>
        <p class="small muted">${S.hasTTS ? `${acc.length} accent(s) anglais disponible(s) sur cet appareil.` : "Synthèse vocale indisponible."} ${S.hasSTT ? "Reconnaissance vocale : disponible ✔" : "Reconnaissance vocale : indisponible (utilisez Chrome ou Edge)."} Pour plus de voix, installez des voix anglaises dans les réglages de votre système.</p></section>
      <section class="card"><h3>Sauvegarde</h3><p class="small muted">Les données sont stockées dans ce navigateur. Exportez-les régulièrement ou pour changer d'appareil (les enregistrements audio ne sont pas inclus).</p>
        <div class="row gap wrap"><button class="btn" data-act="export">⬇️ Exporter ma progression</button><label class="btn ghost">⬆️ Importer<input type="file" accept=".json" hidden data-ref="imp"></label></div></section>
      <section class="card"><h3>Profils</h3><div class="row gap wrap"><button class="btn" data-act="switch">👥 Changer de profil / nouvel apprenant</button><button class="btn danger" data-act="del">Supprimer ce profil</button></div></section>`;
    el.querySelectorAll("[data-p]").forEach(x => x.onchange = () => St.update(pp => { pp[x.dataset.p] = x.dataset.p === "dailyMinutes" ? Number(x.value) : x.value; if (x.dataset.p === "practiceTime") pp.startChecklist.schedule = true; }));
    el.querySelectorAll("[data-s]").forEach(x => x.oninput = x.onchange = () => St.update(pp => { pp.settings[x.dataset.s] = x.type === "checkbox" ? x.checked : x.type === "range" ? Number(x.value) : x.value; if (x.type === "range") el.querySelector('[data-ref="rv"]').textContent = x.value; }));
    el.querySelector('[data-act="test"]').onclick = () => S.speak("Hello! Welcome to DMAM English. Let's practise together every day.");
    el.querySelector('[data-act="export"]').onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([St.exportJSON()], { type: "application/json" })); a.download = "dmam-english-" + p.name.replace(/\W+/g, "_") + "-" + U.dateKey() + ".json"; a.click(); };
    el.querySelector('[data-ref="imp"]').onchange = e => { const f = e.target.files[0]; if (f) f.text().then(t => { try { St.importJSON(t); DMAM.render(); alert("Import réussi."); } catch (err) { alert("Import impossible : " + err.message); } }); };
    el.querySelector('[data-act="switch"]').onclick = () => { location.hash = "#/welcome"; };
    el.querySelector('[data-act="del"]').onclick = () => { if (confirm("Supprimer définitivement le profil « " + p.name + " » et toute sa progression ?")) { St.remove(p.id); location.hash = "#/welcome"; DMAM.render(); } };
  };
})();
