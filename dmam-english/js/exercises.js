/* DMAM English — Exercices : générateurs, lecteur de quiz, widget oral, analyse écrite */
window.DMAM = window.DMAM || {};

(function () {
  const U = DMAM.util, S = DMAM.Speech, esc = U.esc;

  /* ============ Générateurs d'exercices ============ */
  const B = {
    picture(vocab, n) {
      const withImg = vocab.filter(v => v.img);
      return U.sample(withImg, n).map(v => ({
        type: "choice", kind: "Image", audio: v.en, autoplay: true,
        prompt: `<div class="q-ear">🔊</div><p class="q-hint">Écoutez et touchez l'image qui correspond.</p>`,
        options: U.shuffle([v].concat(U.sample(withImg.filter(o => o.en !== v.en), 3))).map(o => ({ value: o.en, html: `<span class="pic">${o.img}</span><span class="pic-label">${esc(o.en)}</span>` })),
        answer: v.en, pictures: true, reveal: `${esc(v.en)} = ${esc(v.fr)}`
      }));
    },
    meaning(vocab, n) {
      return U.sample(vocab, n).map(v => ({
        type: "choice", kind: "Sens", audio: v.en,
        prompt: `<div class="q-big">${v.img ? v.img + " " : ""}${esc(v.en)}</div><p class="q-hint">Que signifie ce mot ?</p>`,
        options: U.shuffle([v].concat(U.sample(vocab.filter(o => o.fr !== v.fr), 3))).map(o => ({ value: o.fr, html: esc(o.fr) })),
        answer: v.fr, reveal: esc(v.ex || "")
      }));
    },
    reverse(vocab, n) {
      return U.sample(vocab, n).map(v => ({
        type: "choice", kind: "Traduction", speakAnswer: true,
        prompt: `<div class="q-big">${esc(v.fr)}</div><p class="q-hint">Choisissez le mot anglais.</p>`,
        options: U.shuffle([v].concat(U.sample(vocab.filter(o => o.en !== v.en), 3))).map(o => ({ value: o.en, html: esc(o.en) })),
        answer: v.en, reveal: esc(v.ex || "")
      }));
    },
    listenWord(vocab, n) {
      return U.sample(vocab, n).map(v => ({
        type: "choice", kind: "Écoute", audio: v.ex || v.en, autoplay: true,
        prompt: `<div class="q-ear">🔊</div><p class="q-hint">Écoutez la phrase. Quel mot clé avez-vous entendu ?</p>`,
        options: U.shuffle([v].concat(U.sample(vocab.filter(o => o.en !== v.en), 3))).map(o => ({ value: o.en, html: esc(o.en) })),
        answer: v.en, reveal: esc(v.ex || "")
      }));
    },
    spell(vocab, n) {
      return U.sample(vocab.filter(v => v.en.length < 22), n).map(v => ({
        type: "type", kind: "Dictée de mots", audio: v.en, autoplay: true, answer: v.en,
        prompt: `<div class="q-ear">🔊</div><p class="q-hint">Écrivez le mot entendu${v.img ? " " + v.img : ""}.</p>`
      }));
    },
    grammar(drills, n) {
      return U.sample(drills, n).map(d => ({
        type: "choice", kind: "Grammaire", speakAnswer: false,
        prompt: `<div class="q-sentence">${esc(d.q).replace(/___/g, '<span class="blank">___</span>')}</div>`,
        options: U.shuffle(d.options).map(o => ({ value: o, html: esc(o) })),
        answer: d.a, fill: d.q
      }));
    },
    order(sentences, n) {
      return U.sample(sentences.filter(s => s.split(" ").length >= 3 && s.split(" ").length <= 14), n).map(s => ({ type: "order", kind: "Remettre dans l'ordre", sentence: s }));
    },
    dictation(sentences, n) {
      return U.sample(sentences, n).map(s => ({ type: "type", kind: "Dictée", audio: s, autoplay: true, answer: s, sentence: true, prompt: `<div class="q-ear">🔊</div><p class="q-hint">Écoutez et écrivez la phrase complète.</p>` }));
    },
    speak(sentences, n) {
      return U.sample(sentences, n).map(s => ({ type: "speak", kind: "Prononciation", sentence: s }));
    },
    reading(reading) {
      return reading.questions.map(q => ({
        type: "choice", kind: "Compréhension",
        prompt: `<div class="q-sentence">${esc(q.q)}</div>`,
        options: U.shuffle(q.options).map(o => ({ value: o, html: esc(o) })), answer: q.a
      }));
    }
  };

  /* lot d'exercices mixtes pour un bloc */
  B.forBlock = function (block, size) {
    const v = block.vocab, hasImg = v.filter(x => x.img).length >= 4;
    const items = []
      .concat(hasImg ? B.picture(v, 3) : B.listenWord(v, 3))
      .concat(B.meaning(v, 2))
      .concat(B.reverse(v, 2))
      .concat(B.grammar(block.grammar.flatMap(g => g.drills), 4))
      .concat(B.order(block.sentences, 2))
      .concat(B.dictation(block.sentences, 1))
      .concat(B.spell(v, 1));
    return U.shuffle(items).slice(0, size || 15);
  };
  B.forVocab = function (vocab, size) {
    const hasImg = vocab.filter(x => x.img).length >= 4;
    return U.shuffle([].concat(hasImg ? B.picture(vocab, 3) : [], B.meaning(vocab, 3), B.reverse(vocab, 3), B.listenWord(vocab, 2), B.spell(vocab, 1))).slice(0, size || 12);
  };
  DMAM.Build = B;

  /* ============ Comparaison de texte tapé ============ */
  function compareTyped(answer, typed) {
    const a = S.canon(answer), t = S.canon(typed);
    const marks = S.lcsMarks(a, t);
    const okCount = marks.filter(Boolean).length;
    const score = a.length ? okCount / Math.max(a.length, t.length) : 0;
    return { score, html: a.map((w, i) => `<span class="${marks[i] ? "w-ok" : "w-bad"}">${esc(w)}</span>`).join(" ") };
  }

  /* ============ Widget oral (reconnaissance + enregistrement + forme d'onde) ============ */
  DMAM.speakWidget = function (el, sentence, opts) {
    opts = opts || {};
    const st = DMAM.Store.p.settings;
    const hidden = opts.hideText || (st.immersion && opts.allowHide !== false);
    el.innerHTML = `
      <div class="speak-box">
        ${opts.fr ? `<div class="speak-fr">${esc(opts.fr)}</div>` : ""}
        <div class="speak-target ${hidden ? "is-hidden" : ""}" data-ref="target">${esc(sentence)}</div>
        ${hidden ? `<button class="btn small ghost" data-act="show">Afficher le texte</button>` : ""}
        <div class="speak-actions">
          <button class="btn" data-act="listen">🔊 Écouter</button>
          <button class="btn ghost" data-act="slow">🐢 Lentement</button>
          ${S.hasSTT ? `<button class="btn primary" data-act="mic">🎙️ Prononcer</button>` : ""}
          ${DMAM.Recorder.supported ? `<button class="btn ghost" data-act="rec">⏺️ M'enregistrer</button>` : ""}
        </div>
        <div class="speak-result" data-ref="result">${S.hasSTT ? "" : `<p class="muted small">La reconnaissance vocale n'est pas disponible dans ce navigateur (utilisez Chrome ou Edge). Enregistrez-vous, réécoutez et évaluez-vous.</p>`}</div>
        <div class="wave-wrap" data-ref="wavewrap" hidden><canvas width="600" height="70" data-ref="wave"></canvas><audio controls data-ref="audio"></audio></div>
        <div class="self-eval" data-ref="self" ${S.hasSTT ? "hidden" : ""}>
          <span class="muted small">Auto-évaluation :</span>
          <button class="btn small" data-self="90">😀 Bien</button><button class="btn small" data-self="60">😐 Moyen</button><button class="btn small" data-self="30">😕 À retravailler</button>
        </div>
      </div>`;
    const $ = r => el.querySelector(`[data-ref="${r}"]`);
    let busy = false;
    el.querySelector('[data-act="listen"]').onclick = () => S.speak(sentence);
    el.querySelector('[data-act="slow"]').onclick = () => S.speak(sentence, { rate: 0.6 });
    const show = el.querySelector('[data-act="show"]'); if (show) show.onclick = () => { $("target").classList.remove("is-hidden"); show.remove(); };
    const mic = el.querySelector('[data-act="mic"]');
    if (mic) mic.onclick = async () => {
      if (busy) { S.stopListening(); return; }
      busy = true; mic.textContent = "⏹️ J'ai fini"; mic.classList.add("live");
      $("result").innerHTML = `<p class="listening">● Parlez maintenant…</p>`;
      const t0 = Date.now();
      try {
        const heard = await S.listen({ lang: st.accent === "en-US" ? "en-US" : "en-GB", timeout: Math.max(7000, sentence.length * 180) });
        const r = S.score(sentence, heard);
        const cls = r.score >= 85 ? "great" : r.score >= 60 ? "ok" : "low";
        $("target").classList.remove("is-hidden");
        $("result").innerHTML = `
          <div class="score-row"><div class="score-badge ${cls}">${r.score}<small>%</small></div>
          <div><div class="word-marks">${r.words.map(w => `<span class="${w.ok ? "w-ok" : "w-bad"}">${esc(w.display || w.w)}</span>`).join(" ")}</div>
          <div class="muted small">Entendu : « ${esc(r.heard || "rien")} »</div></div></div>
          <p class="small">${r.score >= 85 ? "Excellent ! Votre prononciation est bien comprise." : r.score >= 60 ? "Bien compris en partie. Réécoutez les mots en rouge et recommencez." : "Réécoutez lentement, répétez mot à mot, puis réessayez."}</p>`;
        DMAM.Store.log({ oralSec: Math.round((Date.now() - t0) / 1000) });
        DMAM.beep(r.score >= 60);
        if (opts.onScore) opts.onScore(r.score, r);
      } catch (e) {
        $("result").innerHTML = `<p class="warn small">Micro ou reconnaissance indisponible (${esc(e.message)}). Autorisez le micro, ou utilisez « M'enregistrer » puis l'auto-évaluation.</p>`;
        $("self").hidden = false;
      }
      busy = false; mic.textContent = "🎙️ Prononcer"; mic.classList.remove("live");
    };
    const recBtn = el.querySelector('[data-act="rec"]');
    if (recBtn) recBtn.onclick = async () => {
      if (DMAM.Recorder.recording) {
        const r = await DMAM.Recorder.stop();
        recBtn.textContent = "⏺️ M'enregistrer"; recBtn.classList.remove("live");
        if (!r) return;
        $("wavewrap").hidden = false; $("audio").src = URL.createObjectURL(r.blob);
        DMAM.Recorder.drawWave(r.blob, $("wave"));
        DMAM.Store.log({ oralSec: r.seconds });
        $("self").hidden = false;
        return;
      }
      try { await DMAM.Recorder.start($("wave")); $("wavewrap").hidden = false; recBtn.textContent = "⏹️ Arrêter"; recBtn.classList.add("live"); }
      catch (e) { $("result").innerHTML = `<p class="warn small">Accès au micro refusé.</p>`; }
    };
    el.querySelectorAll("[data-self]").forEach(b => b.onclick = () => {
      const sc = Number(b.dataset.self);
      el.querySelectorAll("[data-self]").forEach(x => x.classList.toggle("selected", x === b));
      if (opts.onScore) opts.onScore(sc, { self: true });
    });
  };

  /* ============ Lecteur de quiz ============ */
  DMAM.Quiz = {
    run(el, items, opts) {
      opts = opts || {};
      let i = 0, correct = 0; const mistakes = [];
      const total = items.length;
      if (!total) { el.innerHTML = `<p class="muted">Aucun exercice disponible.</p>`; return; }

      function header() {
        return `<div class="quiz-top"><span class="chip">${esc(items[i].kind || "")}</span><span class="muted small">${i + 1} / ${total}</span></div>
          <div class="progress"><div style="width:${Math.round(i / total * 100)}%"></div></div>`;
      }
      function next() { S.stop(); i++; if (i >= total) finish(); else render(); }
      function feedback(ok, extra) {
        if (ok) correct++; DMAM.beep(ok);
        const fb = el.querySelector(".feedback");
        fb.className = "feedback " + (ok ? "good" : "bad");
        fb.innerHTML = `<strong>${ok ? "✔ Correct !" : "✘ Pas tout à fait."}</strong> ${extra || ""}
          <button class="btn primary" data-act="next">${i + 1 < total ? "Continuer →" : "Voir le résultat"}</button>`;
        fb.querySelector('[data-act="next"]').onclick = next;
        fb.querySelector('[data-act="next"]').focus();
      }

      function render() {
        const it = items[i];
        if (it.type === "choice") {
          el.innerHTML = `${header()}<div class="q">${it.prompt}
            ${it.audio ? `<button class="btn ghost small" data-act="play">🔊 Réécouter</button>` : ""}</div>
            <div class="options ${it.pictures ? "pictures" : ""}">${it.options.map((o, k) => `<button class="opt" data-k="${k}">${o.html}</button>`).join("")}</div>
            <div class="feedback"></div>`;
          if (it.audio) { el.querySelector('[data-act="play"]').onclick = () => S.speak(it.audio); if (it.autoplay) setTimeout(() => S.speak(it.audio), 250); }
          el.querySelectorAll(".opt").forEach(b => b.onclick = () => {
            const o = it.options[Number(b.dataset.k)], ok = o.value === it.answer;
            el.querySelectorAll(".opt").forEach(x => { x.disabled = true; if (it.options[Number(x.dataset.k)].value === it.answer) x.classList.add("right"); });
            if (!ok) { b.classList.add("wrong"); mistakes.push({ kind: it.kind, q: it.fill || U.norm(it.prompt.replace(/<[^>]+>/g, " ")), a: it.answer, given: o.value }); }
            if (it.pictures) el.querySelector(".options").classList.add("revealed");
            if (it.speakAnswer || it.pictures) S.speak(it.answer);
            feedback(ok, it.reveal ? `<span class="muted">${it.reveal}</span>` : (it.fill ? `<span class="muted">${esc(it.fill.replace("___", it.answer))}</span>` : ""));
          });
        } else if (it.type === "type") {
          el.innerHTML = `${header()}<div class="q">${it.prompt}
              <div class="row gap"><button class="btn" data-act="play">🔊 Écouter</button><button class="btn ghost" data-act="slow">🐢 Lentement</button></div></div>
            <input class="input big" data-ref="in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Tapez ici…">
            <div class="row gap"><button class="btn primary" data-act="check">Vérifier</button></div>
            <div class="feedback"></div>`;
          const inp = el.querySelector('[data-ref="in"]');
          el.querySelector('[data-act="play"]').onclick = () => S.speak(it.audio);
          el.querySelector('[data-act="slow"]').onclick = () => S.speak(it.audio, { rate: 0.6 });
          if (it.autoplay) setTimeout(() => S.speak(it.audio), 250);
          const check = () => {
            if (!inp.value.trim()) { inp.focus(); return; }
            const r = compareTyped(it.answer, inp.value);
            const ok = r.score >= (it.sentence ? 0.85 : 0.999);
            inp.disabled = true; el.querySelector('[data-act="check"]').disabled = true;
            if (!ok) mistakes.push({ kind: it.kind, q: it.answer, a: it.answer, given: inp.value });
            feedback(ok, `<div class="word-marks">${r.html}</div><div class="muted small">Réponse : ${esc(it.answer)}</div>`);
          };
          el.querySelector('[data-act="check"]').onclick = check;
          inp.onkeydown = e => { if (e.key === "Enter") check(); };
          setTimeout(() => inp.focus(), 50);
        } else if (it.type === "order") {
          const words = it.sentence.split(/\s+/);
          let pool = U.shuffle(words.map((w, k) => ({ w, k })));
          if (pool.map(x => x.w).join(" ") === it.sentence && words.length > 2) pool = pool.reverse();
          const chosen = [];
          el.innerHTML = `${header()}<div class="q"><p class="q-hint">Remettez les mots dans l'ordre pour former une phrase correcte.</p></div>
            <div class="order-target" data-ref="target"></div><div class="order-pool" data-ref="pool"></div>
            <div class="row gap"><button class="btn ghost" data-act="reset">Effacer</button><button class="btn primary" data-act="check">Vérifier</button></div>
            <div class="feedback"></div>`;
          const draw = () => {
            el.querySelector('[data-ref="target"]').innerHTML = chosen.map((x, k) => `<button class="tile on" data-c="${k}">${esc(x.w)}</button>`).join("") || `<span class="muted small">Touchez les mots ci-dessous…</span>`;
            el.querySelector('[data-ref="pool"]').innerHTML = pool.map((x, k) => `<button class="tile" data-p="${k}">${esc(x.w)}</button>`).join("");
            el.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { chosen.push(pool.splice(Number(b.dataset.p), 1)[0]); draw(); });
            el.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { pool.push(chosen.splice(Number(b.dataset.c), 1)[0]); draw(); });
          };
          draw();
          el.querySelector('[data-act="reset"]').onclick = () => { pool = pool.concat(chosen.splice(0)); draw(); };
          el.querySelector('[data-act="check"]').onclick = () => {
            if (pool.length) return;
            const ans = chosen.map(x => x.w).join(" "), ok = U.norm(ans) === U.norm(it.sentence);
            el.querySelectorAll(".tile, [data-act]").forEach(b => b.disabled = true);
            if (!ok) mistakes.push({ kind: it.kind, q: it.sentence, a: it.sentence, given: ans });
            S.speak(it.sentence);
            feedback(ok, `<span class="muted">${esc(it.sentence)}</span>`);
          };
        } else if (it.type === "speak") {
          el.innerHTML = `${header()}<div class="q"><p class="q-hint">Écoutez le modèle, puis prononcez la phrase. L'objectif : au moins 60 %.</p></div><div data-ref="sw"></div><div class="feedback"></div>
            <div class="row gap"><button class="btn ghost small" data-act="skip">Passer</button></div>`;
          let done = false;
          DMAM.speakWidget(el.querySelector('[data-ref="sw"]'), it.sentence, {
            onScore(sc) {
              if (done) { if (sc >= 60) { /* amélioration après nouvel essai */ } return; }
              if (sc >= 60) { done = true; feedback(true, `Score : ${sc} %`); }
              else { const fb = el.querySelector(".feedback"); fb.className = "feedback bad"; fb.innerHTML = `Score : ${sc} %. Réessayez, ou passez.`; }
            }
          });
          setTimeout(() => S.speak(it.sentence), 300);
          el.querySelector('[data-act="skip"]').onclick = () => { if (!done) mistakes.push({ kind: it.kind, q: it.sentence, a: it.sentence, given: "(passé)" }); next(); };
        }
      }

      function finish() {
        const score = Math.round(correct / total * 100);
        el.innerHTML = `<div class="result-card">
          <div class="score-badge xl ${score >= 85 ? "great" : score >= 60 ? "ok" : "low"}">${score}<small>%</small></div>
          <h3>${score >= 85 ? "Excellent travail !" : score >= 60 ? "Bon travail, continuez !" : "À retravailler : refaites cette série demain."}</h3>
          <p class="muted">${correct} bonne(s) réponse(s) sur ${total}.</p>
          ${mistakes.length ? `<h4>À revoir</h4><ul class="mistakes">${mistakes.map((m, k) => `<li><span class="chip">${esc(m.kind)}</span> ${esc(m.q)} → <strong>${esc(m.a)}</strong> <span class="muted small">(vous : ${esc(m.given)})</span>
            <button class="btn tiny ghost" data-err="${k}">+ carnet</button></li>`).join("")}</ul>` : ""}
          <div class="row gap center"><button class="btn" data-act="again">Recommencer</button>${opts.onDone ? `<button class="btn primary" data-act="done">${esc(opts.doneLabel || "Terminer")}</button>` : ""}</div></div>`;
        el.querySelectorAll("[data-err]").forEach(b => b.onclick = () => {
          const m = mistakes[Number(b.dataset.err)];
          DMAM.Store.addError({ wrong: m.given, right: m.kind === "Grammaire" ? m.q.replace("___", m.a) : m.a, rule: m.kind });
          b.textContent = "✔ ajouté"; b.disabled = true;
        });
        el.querySelector('[data-act="again"]').onclick = () => { DMAM.Quiz.run(el, opts.rebuild ? opts.rebuild() : U.shuffle(items), opts); };
        const d = el.querySelector('[data-act="done"]'); if (d) d.onclick = () => opts.onDone(score, mistakes);
        DMAM.Store.log({ label: opts.label || "Exercices", score });
        if (opts.onFinish) opts.onFinish(score, mistakes);
      }
      render();
    }
  };

  /* ============ Analyse automatique d'un texte écrit ============ */
  DMAM.analyzeWriting = function (text, task) {
    const issues = [];
    const seen = new Set();
    DMAM.WRITING_RULES.forEach(r => {
      r.re.lastIndex = 0;
      let m;
      while ((m = r.re.exec(text))) {
        if (m[0] === "" ) { r.re.lastIndex++; continue; }
        const last = m[m.length - 1];
        if (r.exclude && last && r.exclude.test(last)) continue;
        const key = r.msg + "|" + m[0].toLowerCase();
        if (seen.has(key)) continue; seen.add(key);
        const start = Math.max(0, m.index - 25), end = Math.min(text.length, m.index + m[0].length + 25);
        issues.push({ found: m[0].trim(), msg: r.msg, fix: r.fix, rule: r.rule, tip: !!r.tip, context: (start ? "…" : "") + text.slice(start, end).replace(/\n/g, " ") + (end < text.length ? "…" : "") });
        if (!r.re.global) break;
      }
    });
    /* phrases : majuscule initiale, longueur, ponctuation finale */
    const sentences = text.split(/(?<=[.!?])\s+|\n+/).map(s => s.trim()).filter(s => s.length > 1);
    sentences.forEach(s => {
      if (/^[a-z]/.test(s)) issues.push({ found: s.slice(0, 30), msg: "Une phrase commence par une minuscule.", fix: "Majuscule en début de phrase", rule: "Chaque phrase commence par une majuscule.", context: s.slice(0, 60) });
      if (U.wordCount(s) > 35) issues.push({ found: s.slice(0, 30) + "…", msg: "Phrase très longue (plus de 35 mots).", fix: "Coupez en deux phrases", rule: "En anglais professionnel, visez 15 à 25 mots par phrase.", tip: true, context: s.slice(0, 80) + "…" });
    });
    const trimmed = text.trim();
    if (trimmed && !/[.!?)"”]$/.test(trimmed) && !/(regards|sincerely|faithfully|cheers|best|\])\s*,?\s*[\w .\[\]]*$/i.test(trimmed.split("\n").slice(-2).join(" "))) issues.push({ found: "", msg: "Le texte ne se termine pas par une ponctuation.", fix: "Ajoutez un point final", rule: "", tip: true, context: trimmed.slice(-40) });
    const words = U.wordCount(text);
    const lower = " " + text.toLowerCase().replace(/[’]/g, "'") + " ";
    const mustUse = ((task && task.mustUse) || []).map(w => ({ w, ok: lower.includes(w.toLowerCase()) }));
    const uniq = new Set((text.toLowerCase().match(/[a-z']+/g) || [])).size;
    const errorsCount = issues.filter(x => !x.tip).length;
    return { words, issues, mustUse, uniq, sentences: sentences.length, errorsPer50: words ? Math.round(errorsCount / words * 50 * 10) / 10 : 0, errorsCount };
  };
})();
