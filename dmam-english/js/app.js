/* DMAM English — Navigation et démarrage */
window.DMAM = window.DMAM || {};

(function () {
  const St = DMAM.Store, V = DMAM.V, esc = DMAM.util.esc;

  const NAV = [
    ["home", "🏠", "Accueil"], ["today", "▶️", "Séance du jour"], ["course", "📚", "Parcours"], ["cards", "🃏", "Cartes mémoire"],
    ["domain", "🎯", "Mon domaine"], ["pron", "👄", "Prononciation"], ["write", "✍️", "Écrire"], ["record", "🎙️", "Parler"],
    ["errors", "📒", "Carnet d'erreurs"], ["progress", "📈", "Suivi"], ["test", "🏁", "Tests"], ["assistant", "🤖", "Assistant IA"],
    ["resources", "📖", "Méthode"], ["settings", "⚙️", "Paramètres"]
  ];
  const TABS = ["home", "today", "course", "cards"];

  function shell() {
    const app = document.getElementById("app");
    app.innerHTML = `
      <aside class="sidebar" data-ref="side">
        <a class="brand" href="#/home"><span class="logo">D</span><span>DMAM <b>English</b></span></a>
        <div class="who" data-ref="who"></div>
        <nav>${NAV.map(([r, i, n]) => `<a href="#/${r}" data-route="${r}"><span>${i}</span>${n}</a>`).join("")}</nav>
        <p class="side-foot">Autoformation · A1 → C2</p>
      </aside>
      <div class="scrim" data-ref="scrim"></div>
      <main id="main" tabindex="-1"></main>
      <nav class="tabbar">${TABS.map(r => { const x = NAV.find(n => n[0] === r); return `<a href="#/${r}" data-route="${r}"><span>${x[1]}</span>${x[2].split(" ")[0]}</a>`; }).join("")}
        <button data-act="menu"><span>☰</span>Menu</button></nav>`;
    const side = app.querySelector('[data-ref="side"]'), scrim = app.querySelector('[data-ref="scrim"]');
    app.querySelector('[data-act="menu"]').onclick = () => { side.classList.add("open"); scrim.classList.add("on"); };
    scrim.onclick = () => { side.classList.remove("open"); scrim.classList.remove("on"); };
    side.addEventListener("click", e => { if (e.target.closest("a")) { side.classList.remove("open"); scrim.classList.remove("on"); } });
  }

  function parse() {
    const h = decodeURIComponent((location.hash || "#/home").slice(2));
    const parts = h.split("/").filter(Boolean);
    return { route: parts[0] || "home", args: parts.slice(1) };
  }

  DMAM.render = function () {
    DMAM.Speech.stop();
    if (DMAM.Recorder.recording) DMAM.Recorder.stop();
    let { route, args } = parse();
    const p = St.p;
    if (!p && route !== "welcome") route = "welcome";
    else if (p && !p.setupDone && !["welcome", "setup", "placement"].includes(route)) route = "setup";
    const fullScreen = route === "welcome" || route === "setup";
    document.body.classList.toggle("bare", fullScreen);
    const main = document.getElementById("main");
    main.innerHTML = "";
    main.className = "view-" + route;
    document.querySelectorAll("[data-route]").forEach(a => a.classList.toggle("active", a.dataset.route === route));
    const who = document.querySelector('[data-ref="who"]');
    if (who && p) { const L = St.level(); who.innerHTML = `<span class="avatar">${esc(p.name.slice(0, 1).toUpperCase())}</span><span><strong>${esc(p.name)}</strong><small>Niveau ${L.id} · ${esc(L.cefr)}</small></span>`; }
    const view = V[route] || V.home;
    try { view(main, args); }
    catch (e) { console.error(e); main.innerHTML = `<div class="card"><h2>Oups…</h2><p>Une erreur est survenue : ${esc(e.message)}</p><a class="btn" href="#/home">Retour à l'accueil</a></div>`; }
    window.scrollTo(0, 0);
    const titles = Object.fromEntries(NAV.map(n => [n[0], n[2]]));
    document.title = (titles[route] ? titles[route] + " · " : "") + "DMAM English";
  };

  window.addEventListener("hashchange", DMAM.render);
  document.addEventListener("DOMContentLoaded", () => {
    shell();
    DMAM.render();
    if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
  });
})();
