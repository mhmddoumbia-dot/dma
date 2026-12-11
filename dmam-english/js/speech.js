/* DMAM English — Audio : synthèse vocale (écoute), reconnaissance vocale (oral), enregistrement, notation */
window.DMAM = window.DMAM || {};

DMAM.Speech = (function () {
  const synth = window.speechSynthesis;
  let voices = [];
  function loadVoices() { voices = synth ? synth.getVoices().filter(v => /^en[-_]/i.test(v.lang)) : []; }
  if (synth) { loadVoices(); synth.onvoiceschanged = loadVoices; }

  const ACCENTS = [
    ["en-GB", "Britannique"], ["en-US", "Américain"], ["en-NG", "Nigérian"], ["en-ZA", "Sud-africain"],
    ["en-KE", "Kényan"], ["en-IN", "Indien"], ["en-AU", "Australien"], ["en-IE", "Irlandais"]
  ];

  function voiceFor(accent, index) {
    if (!voices.length) loadVoices();
    const want = (accent || "en-GB").toLowerCase().replace("_", "-");
    let list = voices.filter(v => v.lang.toLowerCase().replace("_", "-") === want);
    if (!list.length) list = voices.filter(v => v.lang.toLowerCase().startsWith("en"));
    if (!list.length) return null;
    return list[(index || 0) % list.length];
  }

  const API = {
    ACCENTS,
    hasTTS: !!synth,
    hasSTT: !!(window.SpeechRecognition || window.webkitSpeechRecognition),
    availableAccents() { if (!voices.length) loadVoices(); return ACCENTS.filter(([code]) => voices.some(v => v.lang.replace("_", "-").toLowerCase() === code.toLowerCase())); },
    stop() { if (synth) synth.cancel(); },
    speak(text, opts) {
      opts = opts || {};
      return new Promise(resolve => {
        if (!synth) return resolve();
        const st = (DMAM.Store.p && DMAM.Store.p.settings) || {};
        const u = new SpeechSynthesisUtterance(String(text).replace(/\n/g, ". "));
        const v = voiceFor(opts.accent || st.accent, opts.voiceIndex);
        if (v) { u.voice = v; u.lang = v.lang; } else u.lang = opts.accent || st.accent || "en-GB";
        u.rate = opts.rate || st.rate || 0.9;
        u.pitch = opts.pitch || 1;
        u.onend = () => resolve(); u.onerror = () => resolve();
        if (!opts.queue) synth.cancel();
        synth.speak(u);
        /* garde-fou : certains navigateurs ne déclenchent pas onend */
        setTimeout(resolve, Math.max(4000, text.length * 160 / (u.rate || 1)));
      });
    },
    /* lit un dialogue avec une voix différente par interlocuteur */
    async speakLines(lines, opts) {
      opts = opts || {};
      const speakers = [...new Set(lines.map(l => l.s))];
      API._stopFlag = false;
      for (let i = 0; i < lines.length; i++) {
        if (API._stopFlag) break;
        if (opts.onLine) opts.onLine(i);
        const idx = speakers.indexOf(lines[i].s);
        await API.speak(lines[i].en, { voiceIndex: idx, pitch: idx % 2 ? 0.9 : 1.08, accent: opts.accentFor ? opts.accentFor(idx) : undefined, rate: opts.rate });
        await new Promise(r => setTimeout(r, 350));
      }
      if (opts.onLine) opts.onLine(-1);
    },
    stopLines() { API._stopFlag = true; API.stop(); },

    /* reconnaissance vocale : renvoie une liste de transcriptions possibles */
    listen(opts) {
      opts = opts || {};
      return new Promise((resolve, reject) => {
        const R = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!R) return reject(new Error("unsupported"));
        const r = new R();
        r.lang = opts.lang || "en-US";
        r.interimResults = false;
        r.maxAlternatives = 5;
        r.continuous = !!opts.continuous;
        let results = [];
        r.onresult = e => {
          for (let i = e.resultIndex; i < e.results.length; i++) {
            const alts = []; for (let j = 0; j < e.results[i].length; j++) alts.push(e.results[i][j].transcript);
            results.push(alts);
          }
        };
        r.onerror = e => { if (e.error === "no-speech") resolve([]); else reject(new Error(e.error)); };
        r.onend = () => {
          if (!results.length) return resolve([]);
          if (results.length === 1) return resolve(results[0]);
          resolve([results.map(a => a[0]).join(" ")]);
        };
        API._rec = r;
        try { r.start(); } catch (e) { reject(e); }
        if (opts.timeout) setTimeout(() => { try { r.stop(); } catch (e) {} }, opts.timeout);
      });
    },
    stopListening() { if (API._rec) try { API._rec.stop(); } catch (e) {} },

    /* notation : alignement (plus longue sous-séquence commune) entre la phrase cible et ce qui a été reconnu */
    score(target, heardList) {
      const tw = canon(target), best = { score: 0, words: tw.map(w => ({ w, ok: false })), heard: "" };
      const orig = String(target).split(/\s+/).filter(Boolean);
      (heardList || []).forEach(h => {
        const hw = canon(h);
        const ok = lcsMarks(tw, hw);
        const sc = tw.length ? Math.round(ok.filter(Boolean).length / tw.length * 100) : 0;
        if (sc > best.score || !best.heard) { best.score = sc; best.heard = h; best.words = tw.map((w, i) => ({ w, ok: ok[i] })); }
      });
      /* restituer les mots d'origine : un mot affiché est juste si tous ses morceaux normalisés le sont */
      let pos = 0; const disp = [];
      orig.forEach(o => { const k = canon(o).length; const part = best.words.slice(pos, pos + k); pos += k; disp.push({ w: o, display: o, ok: part.length ? part.every(x => x.ok) : true }); });
      if (pos === best.words.length) best.words = disp;
      return best;
    }
  };

  const NUM = { zero: "0", one: "1", two: "2", three: "3", four: "4", five: "5", six: "6", seven: "7", eight: "8", nine: "9", ten: "10", eleven: "11", twelve: "12", thirteen: "13", fourteen: "14", fifteen: "15", sixteen: "16", seventeen: "17", eighteen: "18", nineteen: "19", twenty: "20", thirty: "30", forty: "40", fifty: "50", sixty: "60", seventy: "70", eighty: "80", ninety: "90", hundred: "100", first: "1st", second: "2nd", third: "3rd" };
  const CONTR = { "i'm": "i am", "you're": "you are", "we're": "we are", "they're": "they are", "he's": "he is", "she's": "she is", "it's": "it is", "that's": "that is", "what's": "what is", "there's": "there is", "let's": "let us", "i'll": "i will", "you'll": "you will", "we'll": "we will", "they'll": "they will", "he'll": "he will", "she'll": "she will", "i've": "i have", "we've": "we have", "you've": "you have", "they've": "they have", "i'd": "i would", "we'd": "we would", "you'd": "you would", "don't": "do not", "doesn't": "does not", "didn't": "did not", "can't": "can not", "cannot": "can not", "won't": "will not", "isn't": "is not", "aren't": "are not", "wasn't": "was not", "weren't": "were not", "haven't": "have not", "hasn't": "has not", "couldn't": "could not", "wouldn't": "would not", "shouldn't": "should not", "mustn't": "must not", "o'clock": "oclock", "percent": "%", "okay": "ok" };
  function canon(s) {
    let t = String(s).toLowerCase().replace(/[’`]/g, "'").replace(/%/g, " percent ").replace(/-/g, " ").replace(/\bo\s*'?\s*clock/g, "oclock");
    t = t.replace(/[^a-z0-9' ]+/g, " ");
    return t.split(/\s+/).filter(Boolean).flatMap(w => (CONTR[w] || w).split(" ")).map(w => NUM[w] || w.replace(/'s$/, "s").replace(/'/g, "")).filter(Boolean);
  }
  API.canon = canon;
  function lcsMarks(a, b) {
    const n = a.length, m = b.length, dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    const marks = new Array(n).fill(false); let i = 0, j = 0;
    while (i < n && j < m) { if (a[i] === b[j]) { marks[i] = true; i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++; }
    return marks;
  }
  API.lcsMarks = lcsMarks;
  return API;
})();

/* ---------- enregistreur micro ---------- */
DMAM.Recorder = (function () {
  let stream, rec, chunks = [], started = 0, ctx, analyser, raf;
  return {
    supported: !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder),
    get recording() { return !!rec && rec.state === "recording"; },
    async start(meterCanvas) {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      chunks = [];
      rec = new MediaRecorder(stream);
      rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
      rec.start();
      started = Date.now();
      if (meterCanvas && (window.AudioContext || window.webkitAudioContext)) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        analyser = ctx.createAnalyser(); analyser.fftSize = 1024;
        ctx.createMediaStreamSource(stream).connect(analyser);
        const data = new Uint8Array(analyser.fftSize), g = meterCanvas.getContext("2d");
        const draw = () => {
          analyser.getByteTimeDomainData(data);
          const w = meterCanvas.width, h = meterCanvas.height;
          g.clearRect(0, 0, w, h); g.strokeStyle = "#e8590c"; g.lineWidth = 2; g.beginPath();
          for (let i = 0; i < data.length; i++) { const x = i / data.length * w, y = data[i] / 255 * h; i ? g.lineTo(x, y) : g.moveTo(x, y); }
          g.stroke(); raf = requestAnimationFrame(draw);
        };
        draw();
      }
    },
    elapsed() { return rec ? (Date.now() - started) / 1000 : 0; },
    stop() {
      return new Promise(resolve => {
        if (!rec) return resolve(null);
        const secs = Math.round((Date.now() - started) / 1000);
        rec.onstop = () => {
          const blob = new Blob(chunks, { type: rec.mimeType || "audio/webm" });
          stream.getTracks().forEach(t => t.stop());
          if (raf) cancelAnimationFrame(raf);
          if (ctx) ctx.close();
          rec = null; resolve({ blob, seconds: secs });
        };
        rec.stop();
      });
    },
    /* forme d'onde d'un enregistrement (comme la courbe de voix de Tell Me More) */
    async drawWave(blob, canvas, color) {
      try {
        const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
        const ac = new AC(); const buf = await ac.decodeAudioData(await blob.arrayBuffer()); ac.close();
        const d = buf.getChannelData(0), g = canvas.getContext("2d"), w = canvas.width, h = canvas.height;
        const step = Math.max(1, Math.floor(d.length / w));
        g.clearRect(0, 0, w, h); g.fillStyle = color || "#1c4f82";
        for (let x = 0; x < w; x++) {
          let mn = 1, mx = -1;
          for (let i = 0; i < step; i++) { const v = d[x * step + i] || 0; if (v < mn) mn = v; if (v > mx) mx = v; }
          g.fillRect(x, (1 + mn) * h / 2, 1, Math.max(1, (mx - mn) * h / 2));
        }
      } catch (e) { /* format non décodable : on ignore */ }
    }
  };
})();

/* petits sons de retour (bonne / mauvaise réponse) */
DMAM.beep = function (ok) {
  try {
    if (DMAM.Store.p && DMAM.Store.p.settings && DMAM.Store.p.settings.sounds === false) return;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    const ac = DMAM._ac || (DMAM._ac = new AC());
    const o = ac.createOscillator(), g = ac.createGain();
    o.connect(g); g.connect(ac.destination);
    o.frequency.value = ok ? 880 : 220; o.type = ok ? "sine" : "triangle";
    g.gain.setValueAtTime(0.12, ac.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + (ok ? 0.25 : 0.35));
    o.start(); o.stop(ac.currentTime + 0.4);
    if (ok) { const o2 = ac.createOscillator(), g2 = ac.createGain(); o2.connect(g2); g2.connect(ac.destination); o2.frequency.value = 1320; g2.gain.setValueAtTime(0.1, ac.currentTime + 0.1); g2.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.35); o2.start(ac.currentTime + 0.1); o2.stop(ac.currentTime + 0.4); }
  } catch (e) {}
};
