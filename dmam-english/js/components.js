/* DMAM English — Composants pédagogiques réutilisables (vocabulaire, dialogue, lecture, grammaire, oral, écrit, cartes, enregistreur) */
window.DMAM = window.DMAM || {};

DMAM.C = (function () {
  const U = DMAM.util, S = DMAM.Speech, St = DMAM.Store, esc = U.esc;
  const C = {};

  /* ---------- Vocabulaire illustré (immersion type Rosetta Stone) ---------- */
  C.vocab = function (el, vocab, src, opts) {
    opts = opts || {};
    const inDeck = v => !!St.p.cards[St.cardId(src, v.en)];
    el.innerHTML = `
      <div class="row between wrap gap"><p class="muted">Touchez une carte pour l'entendre, touchez à nouveau pour voir la traduction et l'exemple.</p>
        <div class="row gap"><button class="btn" data-act="playall">🔊 Tout écouter</button><button class="btn" data-act="add">🃏 Ajouter à mes cartes</button><button class="btn primary" data-act="practice">S'exercer →</button></div></div>
      <div class="vocab-grid">${vocab.map((v, i) => `
        <button class="vcard" data-i="${i}">
          <span class="v-img">${v.img || "💬"}</span>
          <span class="v-en">${esc(v.en)}</span>
          <span class="v-back"><span class="v-fr">${esc(v.fr)}</span><span class="v-ex">${esc(v.ex || "")}</span></span>
          ${inDeck(v) ? `<span class="v-badge" title="Dans mes cartes">🃏</span>` : ""}
        </button>`).join("")}</div>
      <div data-ref="quiz"></div>`;
    el.querySelectorAll(".vcard").forEach(b => b.onclick = () => {
      const v = vocab[Number(b.dataset.i)];
      if (b.classList.contains("flipped")) { S.speak(v.ex || v.en); }
      else { b.classList.add("flipped"); S.speak(v.en); }
    });
    el.querySelector('[data-act="playall"]').onclick = async () => {
      for (const v of vocab) { const b = el.querySelector(`.vcard[data-i="${vocab.indexOf(v)}"]`); b.classList.add("speaking"); await S.speak(v.en, { queue: true }); b.classList.remove("speaking"); await new Promise(r => setTimeout(r, 250)); if (!document.body.contains(el)) break; }
    };
    el.querySelector('[data-act="add"]').onclick = e => {
      const n = St.introduce(src, vocab); e.target.textContent = n ? `✔ ${n} carte(s) ajoutée(s)` : "✔ Déjà dans vos cartes"; e.target.disabled = true;
    };
    el.querySelector('[data-act="practice"]').onclick = () => {
      const q = el.querySelector('[data-ref="quiz"]');
      el.querySelector(".vocab-grid").hidden = true;
      q.scrollIntoView({ behavior: "smooth" });
      DMAM.Quiz.run(q, DMAM.Build.forVocab(vocab, 12), { label: "Vocabulaire", rebuild: () => DMAM.Build.forVocab(vocab, 12), onFinish: s => { St.introduce(src, vocab); if (opts.onDone) opts.onDone(s); }, onDone: opts.after, doneLabel: opts.afterLabel });
    };
  };

  /* ---------- Dialogue : écoute (3 passages), traduction, jeu de rôle oral ---------- */
  C.dialogue = function (el, dlg, opts) {
    opts = opts || {};
    const speakers = [...new Set(dlg.lines.map(l => l.s))];
    let showText = false, showFr = false, pass = 0; /* 1re écoute sans texte */
    const accents = DMAM.Speech.availableAccents();
    const accentFor = opts.accents && accents.length > 1 ? (i => accents[i % accents.length][0]) : undefined;
    function draw() {
      el.innerHTML = `
        <div class="dlg-head"><div><h3>${esc(dlg.title)}</h3><p class="muted">${esc(dlg.context || "")}</p></div>
          <div class="passes">${[1, 2, 3].map(n => `<span class="pass ${pass >= n ? "done" : ""}">${n === 2 ? "avec texte" : "sans texte"}</span>`).join("")}</div></div>
        <p class="small muted">Méthode : écoutez 3 fois — sans texte, avec texte, sans texte. Puis imitez le rythme (shadowing) et jouez un rôle.</p>
        <div class="row gap wrap">
          <button class="btn primary" data-act="play">▶️ Écouter le dialogue</button>
          <button class="btn ghost" data-act="stop">⏹️</button>
          <button class="btn ghost" data-act="text">${showText ? "🙈 Masquer le texte" : "👁️ Afficher le texte"}</button>
          <button class="btn ghost" data-act="fr">${showFr ? "Masquer" : "Afficher"} la traduction</button>
        </div>
        <ol class="dlg ${showText ? "" : "hide-text"}">${dlg.lines.map((l, i) => `
          <li class="dlg-line s${speakers.indexOf(l.s) % 4}" data-i="${i}">
            <span class="who">${esc(l.s)}</span>
            <span class="say"><span class="en">${esc(l.en)}</span>${showFr ? `<span class="fr">${esc(l.fr)}</span>` : ""}</span>
            <button class="icon-btn" data-line="${i}" title="Écouter">🔊</button>
          </li>`).join("")}</ol>
        <div class="card soft">
          <h4>🎭 Jeu de rôle</h4><p class="small muted">L'application joue l'autre personnage ; vous prononcez vos répliques et obtenez un score.</p>
          <div class="row gap wrap">${speakers.map((s, k) => `<button class="btn" data-role="${k}">Je joue ${esc(s)}</button>`).join("")}</div>
          <div data-ref="rp"></div>
        </div>`;
      el.querySelector('[data-act="play"]').onclick = async () => {
        await S.speakLines(dlg.lines, { accentFor, onLine: i => el.querySelectorAll(".dlg-line").forEach((li, k) => li.classList.toggle("active", k === i)) });
        pass = Math.min(3, pass + 1);
        showText = pass === 1; /* 2e écoute avec texte, 3e sans texte */
        if (pass >= 3) { showText = true; if (opts.onDone) opts.onDone(100); }
        draw();
      };
      el.querySelector('[data-act="stop"]').onclick = () => S.stopLines();
      el.querySelector('[data-act="text"]').onclick = () => { showText = !showText; draw(); };
      el.querySelector('[data-act="fr"]').onclick = () => { showFr = !showFr; draw(); };
      el.querySelectorAll("[data-line]").forEach(b => b.onclick = () => { const l = dlg.lines[Number(b.dataset.line)]; const k = speakers.indexOf(l.s); S.speak(l.en, { voiceIndex: k, pitch: k % 2 ? 0.9 : 1.08, accent: accentFor ? accentFor(k) : undefined }); });
      el.querySelectorAll("[data-role]").forEach(b => b.onclick = () => roleplay(Number(b.dataset.role)));
    }
    function roleplay(me) {
      const box = el.querySelector('[data-ref="rp"]'); const scores = [];
      let i = 0;
      async function step() {
        if (i >= dlg.lines.length) {
          const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
          box.innerHTML = `<div class="result-card"><div class="score-badge ${avg >= 85 ? "great" : avg >= 60 ? "ok" : "low"}">${avg}<small>%</small></div><p>Jeu de rôle terminé. Rejouez-le en changeant les informations (noms, chiffres, lieux) pour vous l'approprier.</p></div>`;
          St.log({ label: "Jeu de rôle : " + dlg.title, score: avg });
          if (opts.onDone) opts.onDone(avg);
          return;
        }
        const l = dlg.lines[i], k = speakers.indexOf(l.s);
        if (k !== me) {
          box.innerHTML = `<div class="rp-line other"><span class="who">${esc(l.s)}</span> ${St.p.settings.immersion ? "<em>…</em>" : esc(l.en)}</div>`;
          await S.speak(l.en, { voiceIndex: k, pitch: k % 2 ? 0.9 : 1.08 });
          i++; step();
        } else {
          box.innerHTML = `<div class="rp-line me"><span class="who">À vous (${esc(l.s)})</span></div><div data-ref="sw"></div><div class="row gap"><button class="btn primary" data-act="nextline" disabled>Réplique suivante →</button></div>`;
          const nb = box.querySelector('[data-act="nextline"]');
          let last = null;
          DMAM.speakWidget(box.querySelector('[data-ref="sw"]'), l.en, { fr: l.fr, hideText: false, onScore(sc) { last = sc; nb.disabled = false; } });
          nb.onclick = () => { scores.push(last || 0); i++; step(); };
          setTimeout(() => { nb.disabled = false; }, 4000);
        }
      }
      step();
    }
    draw();
  };

  /* ---------- Lecture / écoute avec mots cliquables et questions ---------- */
  C.reading = function (el, rd, opts) {
    opts = opts || {};
    const listenFirst = !!rd.listenFirst;
    let shown = !listenFirst;
    const accents = DMAM.Speech.availableAccents();
    function wordsHtml(t) {
      return esc(t).split("\n").map(line => line.replace(/([A-Za-z][A-Za-z'’-]*)/g, '<span class="w">$1</span>')).join("<br>");
    }
    el.innerHTML = `
      <h3>${esc(rd.title)}</h3>
      <div class="row gap wrap">
        <button class="btn primary" data-act="play">▶️ Écouter</button><button class="btn ghost" data-act="stop">⏹️</button>
        <label class="small">Vitesse <select data-ref="rate"><option value="0.7">lente</option><option value="0.9" selected>normale</option><option value="1.05">native</option></select></label>
        ${accents.length > 1 ? `<label class="small">Accent <select data-ref="accent">${accents.map(([c, n]) => `<option value="${c}" ${c === St.p.settings.accent ? "selected" : ""}>${n}</option>`).join("")}</select></label>` : ""}
        ${listenFirst ? `<button class="btn ghost" data-act="show">👁️ Afficher le texte</button>` : ""}
      </div>
      ${listenFirst ? `<p class="small muted">Écoutez d'abord sans lire. Notez en une phrase ce que vous avez compris, répondez aux questions, puis vérifiez avec le texte.</p><textarea class="input" rows="2" placeholder="Ce que j'ai compris (en anglais)…"></textarea>` : `<p class="small muted">Touchez un mot pour l'entendre.</p>`}
      <div class="reading ${shown ? "" : "blurred"}" data-ref="text">${wordsHtml(rd.text)}</div>
      <h4>Questions de compréhension</h4><div data-ref="quiz"></div>`;
    const rateSel = el.querySelector('[data-ref="rate"]'), accSel = el.querySelector('[data-ref="accent"]');
    el.querySelector('[data-act="play"]').onclick = () => S.speak(rd.text, { rate: Number(rateSel.value), accent: accSel ? accSel.value : undefined });
    el.querySelector('[data-act="stop"]').onclick = () => S.stop();
    const sh = el.querySelector('[data-act="show"]'); if (sh) sh.onclick = () => { el.querySelector('[data-ref="text"]').classList.remove("blurred"); sh.remove(); };
    el.querySelectorAll(".reading .w").forEach(w => w.onclick = () => S.speak(w.textContent, { rate: 0.8 }));
    DMAM.Quiz.run(el.querySelector('[data-ref="quiz"]'), DMAM.Build.reading(rd), { label: "Lecture : " + rd.title, onFinish: s => { el.querySelector('[data-ref="text"]').classList.remove("blurred"); if (opts.onDone) opts.onDone(s); } });
  };

  /* ---------- Grammaire en contexte ---------- */
  C.grammar = function (el, grammar, opts) {
    opts = opts || {};
    el.innerHTML = grammar.map((g, i) => `
      <details class="gcard" ${i === (opts.open || 0) ? "open" : ""}><summary>📐 ${esc(g.title)}</summary>
        <p>${esc(g.rule)}</p>
        <ul class="examples">${g.examples.map(x => `<li><button class="icon-btn" data-say="${esc(x)}">🔊</button> ${esc(x)}</li>`).join("")}</ul>
        <p class="small muted">✍️ Écrivez 5 phrases personnelles avec cette règle (dans l'atelier d'écriture ou votre cahier).</p>
      </details>`).join("") + `<h4>Exercices</h4><div data-ref="quiz"></div>`;
    el.querySelectorAll("[data-say]").forEach(b => b.onclick = () => S.speak(b.dataset.say));
    const drills = () => DMAM.Build.grammar(grammar.flatMap(g => g.drills), Math.min(10, grammar.flatMap(g => g.drills).length));
    DMAM.Quiz.run(el.querySelector('[data-ref="quiz"]'), drills(), { label: "Grammaire", rebuild: drills, onFinish: s => { if (opts.onDone) opts.onDone(s); } });
  };

  /* ---------- Phrases à prononcer (shadowing) ---------- */
  C.speakList = function (el, sentences, opts) {
    opts = opts || {};
    let i = 0; const scores = {};
    function draw() {
      const avg = Object.values(scores).length ? Math.round(Object.values(scores).reduce((a, b) => a + b, 0) / Object.values(scores).length) : null;
      el.innerHTML = `
        <p class="muted small">Shadowing : écoutez, répétez en imitant le rythme et l'intonation, puis prononcez pour obtenir un score.</p>
        <div class="row between"><div class="dots">${sentences.map((s, k) => `<button class="dot ${k === i ? "cur" : ""} ${scores[k] != null ? (scores[k] >= 60 ? "ok" : "bad") : ""}" data-k="${k}">${k + 1}</button>`).join("")}</div>
        ${avg != null ? `<span class="chip">Moyenne : ${avg} %</span>` : ""}</div>
        <div data-ref="sw"></div>
        <div class="row gap"><button class="btn ghost" data-act="prev" ${i === 0 ? "disabled" : ""}>← Précédente</button><button class="btn primary" data-act="next">${i + 1 < sentences.length ? "Suivante →" : "Terminer"}</button></div>`;
      DMAM.speakWidget(el.querySelector('[data-ref="sw"]'), sentences[i], { onScore: sc => { scores[i] = Math.max(scores[i] || 0, sc); } });
      el.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { i = Number(b.dataset.k); draw(); });
      el.querySelector('[data-act="prev"]').onclick = () => { i--; draw(); };
      el.querySelector('[data-act="next"]').onclick = () => {
        if (i + 1 < sentences.length) { i++; draw(); return; }
        const vals = Object.values(scores); const avg2 = vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : 0;
        St.log({ label: "Prononciation", score: avg2 });
        if (opts.onDone) opts.onDone(avg2);
        el.innerHTML = `<div class="result-card"><div class="score-badge ${avg2 >= 85 ? "great" : avg2 >= 60 ? "ok" : "low"}">${avg2}<small>%</small></div><p>${vals.length}/${sentences.length} phrases évaluées.</p><button class="btn" data-act="again">Recommencer</button></div>`;
        el.querySelector('[data-act="again"]').onclick = () => { i = 0; draw(); };
      };
    }
    draw();
  };

  /* ---------- Atelier d'écriture avec analyse automatique ---------- */
  C.writing = function (el, task, opts) {
    opts = opts || {};
    const draftKey = "draft:" + (task.key || "free");
    const draft = (St.p.drafts || {})[draftKey] || "";
    el.innerHTML = `
      <div class="card soft"><strong>Consigne :</strong> ${esc(task.prompt)}
        ${task.minWords ? `<div class="small muted">Longueur : ${task.minWords} à ${task.maxWords || task.minWords * 2} mots.</div>` : ""}
        ${task.mustUse && task.mustUse.length ? `<div class="small">À utiliser : ${task.mustUse.map(w => `<span class="chip">${esc(w)}</span>`).join(" ")}</div>` : ""}
        ${task.model ? `<details><summary class="small">Voir un modèle</summary><pre class="model">${esc(task.model)}</pre></details>` : ""}
      </div>
      <textarea class="input writing" data-ref="txt" rows="12" spellcheck="false" placeholder="Écrivez en anglais, sans traducteur…">${esc(draft)}</textarea>
      <div class="row between wrap gap"><span class="chip" data-ref="count">0 mot</span>
        <div class="row gap wrap"><button class="btn" data-act="analyse">🔍 Analyser</button><button class="btn" data-act="ai">🤖 Copier la consigne de correction IA</button><button class="btn primary" data-act="save">💾 Enregistrer</button></div></div>
      <div data-ref="out"></div>`;
    const txt = el.querySelector('[data-ref="txt"]'), count = el.querySelector('[data-ref="count"]'), out = el.querySelector('[data-ref="out"]');
    const upd = () => {
      const n = U.wordCount(txt.value);
      count.textContent = n + " mot" + (n > 1 ? "s" : "");
      count.className = "chip " + (task.minWords ? (n >= task.minWords && n <= (task.maxWords || 1e9) ? "ok" : n > (task.maxWords || 1e9) ? "warn" : "") : "");
      St.update(p => { p.drafts = p.drafts || {}; p.drafts[draftKey] = txt.value; });
    };
    txt.oninput = upd; upd();
    function analyse() {
      const a = DMAM.analyzeWriting(txt.value, task);
      out.innerHTML = `
        <div class="stats-row">
          <div class="stat"><b>${a.words}</b><span>mots</span></div><div class="stat"><b>${a.sentences}</b><span>phrases</span></div>
          <div class="stat"><b>${a.uniq}</b><span>mots différents</span></div><div class="stat ${a.errorsPer50 < 1 ? "good" : "bad"}"><b>${a.errorsPer50}</b><span>erreurs / 50 mots</span></div>
        </div>
        ${a.mustUse.length ? `<p>${a.mustUse.map(m => `<span class="chip ${m.ok ? "ok" : "warn"}">${m.ok ? "✔" : "✘"} ${esc(m.w)}</span>`).join(" ")}</p>` : ""}
        ${a.issues.length ? `<h4>Points à vérifier (${a.issues.length})</h4><ul class="issues">${a.issues.map((x, k) => `
          <li class="${x.tip ? "tip" : "err"}"><div><strong>${x.tip ? "💡" : "⚠️"} ${esc(x.msg)}</strong> ${x.found ? `<code>${esc(x.found)}</code>` : ""} → <em>${esc(x.fix)}</em></div>
          <div class="small muted">${esc(x.context)}</div>${x.rule ? `<div class="small">Règle : ${esc(x.rule)}</div>` : ""}
          ${x.found ? `<button class="btn tiny ghost" data-err="${k}">+ carnet d'erreurs</button>` : ""}</li>`).join("")}</ul>`
          : `<p class="good-msg">✔ Aucune erreur fréquente détectée. Faites quand même corriger votre texte par l'assistant IA ou un partenaire.</p>`}
        <p class="small muted">L'analyse automatique repère les fautes typiques des francophones ; elle ne remplace pas une correction complète.</p>`;
      out.querySelectorAll("[data-err]").forEach(b => b.onclick = () => { const x = a.issues[Number(b.dataset.err)]; St.addError({ wrong: x.found, right: x.fix, rule: x.rule || x.msg }); b.textContent = "✔ ajouté"; b.disabled = true; });
      return a;
    }
    el.querySelector('[data-act="analyse"]').onclick = analyse;
    el.querySelector('[data-act="ai"]').onclick = e => {
      const prompt = DMAM.fillPrompt(DMAM.AI_PROMPTS.find(p => p.id === "correct").text, { text: txt.value || "[collez votre texte]" });
      DMAM.copy(prompt, e.target);
    };
    el.querySelector('[data-act="save"]').onclick = e => {
      if (U.wordCount(txt.value) < 5) { txt.focus(); return; }
      const a = analyse();
      St.update(p => {
        p.writings.unshift({ id: U.uid(), date: U.dateKey(), prompt: task.prompt, key: task.key || "free", text: txt.value, words: a.words, errorsPer50: a.errorsPer50 });
        if (p.drafts) delete p.drafts[draftKey];
      });
      St.log({ writtenWords: a.words, label: "Texte écrit (" + a.words + " mots)" });
      e.target.textContent = "✔ Enregistré"; e.target.disabled = true;
      const okLen = !task.minWords || a.words >= task.minWords;
      if (opts.onDone) opts.onDone(okLen ? 100 : 50, a);
    };
  };

  /* ---------- Enregistreur oral avec chronomètre ---------- */
  C.recorder = function (el, opts) {
    opts = opts || {};
    const target = opts.seconds || 60;
    el.innerHTML = `
      ${opts.prompt ? `<div class="card soft"><strong>Sujet :</strong> ${esc(opts.prompt)}${opts.hints ? `<ul class="small">${opts.hints.map(h => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}</div>` : ""}
      ${DMAM.Recorder.supported ? `
      <div class="recorder">
        <div class="timer" data-ref="timer">0:00 <small>/ ${Math.floor(target / 60)}:${U.pad(target % 60)}</small></div>
        <canvas class="meter" width="600" height="60" data-ref="meter"></canvas>
        <button class="btn rec-btn" data-act="rec">⏺️ Commencer l'enregistrement</button>
        <div data-ref="after"></div>
      </div>` : `<p class="warn">L'enregistrement audio n'est pas pris en charge par ce navigateur. Utilisez Chrome, Edge ou Firefox récents.</p>`}`;
    if (!DMAM.Recorder.supported) return;
    const btn = el.querySelector('[data-act="rec"]'), timer = el.querySelector('[data-ref="timer"]');
    let tick;
    btn.onclick = async () => {
      if (DMAM.Recorder.recording) {
        clearInterval(tick);
        const r = await DMAM.Recorder.stop();
        btn.textContent = "⏺️ Nouvel enregistrement"; btn.classList.remove("live");
        if (!r) return;
        const title = opts.title || opts.prompt || "Enregistrement libre";
        const rec = await DMAM.Rec.save({ profile: St.p.id, blob: r.blob, seconds: r.seconds, title, kind: opts.kind || "free", ref: false });
        St.log({ oralSec: r.seconds, label: "Enregistrement oral (" + r.seconds + " s)" });
        if (r.seconds >= 30) St.update(p => { p.startChecklist.firstRec = true; });
        const after = el.querySelector('[data-ref="after"]');
        after.innerHTML = `<div class="rec-item"><canvas width="600" height="60"></canvas><audio controls src="${URL.createObjectURL(r.blob)}"></audio>
          <p class="small muted">Réécoutez : combien de pauses, de mots français, d'erreurs répétées ? Notez une erreur dans le carnet.</p>
          <div class="row gap wrap"><button class="btn small" data-act="ref">⭐ Définir comme référence</button><a class="btn small ghost" href="#/record">Voir tous mes enregistrements</a></div></div>`;
        DMAM.Recorder.drawWave(r.blob, after.querySelector("canvas"));
        after.querySelector('[data-act="ref"]').onclick = async e => { await DMAM.Rec.update(rec.id, { ref: true }); e.target.textContent = "✔ Référence"; e.target.disabled = true; };
        if (opts.onDone) opts.onDone(r.seconds >= target * 0.8 ? 100 : Math.round(r.seconds / target * 100), r);
        return;
      }
      try {
        await DMAM.Recorder.start(el.querySelector('[data-ref="meter"]'));
        btn.textContent = "⏹️ Arrêter"; btn.classList.add("live");
        tick = setInterval(() => {
          const s = Math.floor(DMAM.Recorder.elapsed());
          timer.innerHTML = `${Math.floor(s / 60)}:${U.pad(s % 60)} <small>/ ${Math.floor(target / 60)}:${U.pad(target % 60)}</small>`;
          timer.classList.toggle("reached", s >= target);
        }, 250);
      } catch (e) { el.querySelector('[data-ref="after"]').innerHTML = `<p class="warn">Accès au micro refusé ou indisponible.</p>`; }
    };
  };

  /* ---------- Révision des cartes mémoire ---------- */
  C.cards = function (el, opts) {
    opts = opts || {};
    const L = St.level();
    let introduced = 0;
    if (opts.withNew !== false) {
      const todayNew = St.day().newWords || 0;
      const room = Math.max(0, L.newCardsPerDay - todayNew);
      const cand = St.newCandidates(room);
      if (cand.length) { St.update(() => cand.forEach(c => St.addCard(c.src, c.v))); introduced = cand.length; St.log({ newWords: introduced }); }
    }
    let queue = St.dueCards().slice(0, opts.max || 60);
    let done = 0, again = 0;
    const reverse = !!opts.reverse;
    function draw() {
      if (!queue.length) {
        el.innerHTML = `<div class="result-card"><div class="big-emoji">🎉</div><h3>${done ? "Révision terminée !" : "Rien à réviser pour l'instant."}</h3>
          <p class="muted">${done ? `${done} carte(s) révisée(s)` : ""}${introduced ? ` · ${introduced} nouveau(x) mot(s) aujourd'hui` : ""}</p>
          ${opts.onDone ? `<button class="btn primary" data-act="done">${esc(opts.doneLabel || "Continuer")}</button>` : `<a class="btn" href="#/home">Retour à l'accueil</a>`}</div>`;
        const d = el.querySelector('[data-act="done"]'); if (d) d.onclick = () => opts.onDone(done);
        if (opts.onEmpty) opts.onEmpty(done);
        return;
      }
      const c = queue[0];
      const front = reverse ? `<div class="fc-fr">${esc(c.fr)}</div>` : `<div class="fc-img">${c.img || ""}</div><div class="fc-en">${esc(c.en)}</div>`;
      el.innerHTML = `
        <div class="row between"><span class="chip">${c.reps === 0 ? "Nouveau" : "Révision"}</span><span class="muted small">${queue.length} restante(s)</span></div>
        <div class="flashcard" data-ref="fc">${front}
          <div class="fc-back" hidden>${reverse ? `<div class="fc-img">${c.img || ""}</div><div class="fc-en">${esc(c.en)}</div>` : `<div class="fc-fr">${esc(c.fr)}</div>`}
            ${c.ex ? `<div class="fc-ex">${esc(c.ex)} <button class="icon-btn" data-act="ex">🔊</button></div>` : ""}</div>
        </div>
        <div class="row center gap" data-ref="reveal"><button class="btn" data-act="hear">🔊</button><button class="btn primary big" data-act="show">Afficher la réponse</button></div>
        <div class="grades" data-ref="grades" hidden>
          <button class="btn g0" data-g="0">À revoir<small>&lt; 1 min</small></button>
          <button class="btn g1" data-g="1">Difficile<small>${fmtIv(c, 1)}</small></button>
          <button class="btn g2" data-g="2">Bien<small>${fmtIv(c, 2)}</small></button>
          <button class="btn g3" data-g="3">Facile<small>${fmtIv(c, 3)}</small></button>
        </div>`;
      const hear = () => S.speak(c.en);
      if (!reverse) setTimeout(hear, 150);
      el.querySelector('[data-act="hear"]').onclick = hear;
      const show = () => {
        el.querySelector(".fc-back").hidden = false; el.querySelector('[data-ref="reveal"]').hidden = true; el.querySelector('[data-ref="grades"]').hidden = false;
        if (reverse) hear();
        const ex = el.querySelector('[data-act="ex"]'); if (ex) ex.onclick = () => S.speak(c.ex);
      };
      el.querySelector('[data-act="show"]').onclick = show;
      el.querySelector('[data-ref="fc"]').onclick = e => { if (!e.target.closest("button")) show(); };
      el.querySelectorAll("[data-g]").forEach(b => b.onclick = () => {
        const g = Number(b.dataset.g); St.grade(c.id, g); done++;
        queue.shift();
        if (g === 0) { again++; queue.splice(Math.min(queue.length, 4), 0, St.p.cards[c.id]); }
        draw();
      });
      el.onkeydown = null;
    }
    function fmtIv(c, g) {
      const iv = g === 1 ? Math.max(1, (c.interval || 1) * 1.2) : g === 2 ? (c.reps === 0 ? 1 : c.reps === 1 ? 3 : c.interval * c.ease) : (c.reps === 0 ? 3 : c.reps === 1 ? 6 : c.interval * c.ease * 1.3);
      const d = Math.round(iv); return d < 31 ? d + " j" : Math.round(d / 30) + " mois";
    }
    draw();
  };

  return C;
})();

/* ---------- utilitaires d'interface ---------- */
DMAM.copy = function (text, btn) {
  const done = () => { if (btn) { const t = btn.textContent; btn.textContent = "✔ Copié !"; setTimeout(() => { btn.textContent = t; }, 1800); } };
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, () => fallback());
  else fallback();
  function fallback() { const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e) {} ta.remove(); done(); }
};

DMAM.fillPrompt = function (tpl, extra) {
  const p = DMAM.Store.p, L = DMAM.Store.level(), D = DMAM.Store.domain();
  const vals = Object.assign({
    job: p.job || "[métier]", domain: D.name || "[domaine]", cefr: L.cefr.split(" → ")[0] + "/" + L.cefr.split(" → ")[1],
    situation: (p.situations || []).find(Boolean) || "[situation cible]", role: (D.roleplay && D.roleplay.role) || "[rôle]",
    topic: (D.name || "mon domaine"), text: "[texte]"
  }, extra || {});
  return tpl.replace(/\{(\w+)\}/g, (m, k) => vals[k] != null ? vals[k] : m);
};
