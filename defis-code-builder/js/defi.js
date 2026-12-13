/* Page d'un défi : affichage de la fiche, réponses de l'élève, PDF et envoi au professeur. */
(function () {
  "use strict";
  const q = (new URLSearchParams(location.search).get("d") || "").toUpperCase();
  const D = (window.DEFIS || []).find(x => x.code === q || String(x.n) === q);
  const main = document.getElementById("main");
  if (!D) { location.href = "index.html"; return; }
  const NN = D.code;
  const NIV = (window.NIVEAUX[D.niveau] || {}).nom || D.niveau;
  document.body.className = "n" + D.niveau;
  document.title = "Défi " + D.code + " · " + D.titre;
  document.getElementById("fil").innerHTML =
    `› <a href="niveau.html?n=${D.niveau.slice(1)}">${NIV}</a> › Défi ${D.code}`;

  // ------------------------------------------------------------------ réponses
  const CLE_REP = "defi_" + D.n;
  let R = {};
  try { R = JSON.parse(localStorage.getItem(CLE_REP) || "{}"); } catch (e) { R = {}; }
  let ID = {};
  try { ID = JSON.parse(localStorage.getItem("eleve") || "{}"); } catch (e) { ID = {}; }
  // Équipe de 1 à 3 élèves (ancienne sauvegarde : un seul élève {nom, prenom, classe})
  let EQUIPE = Array.isArray(ID.membres) ? ID.membres : [{ nom: ID.nom || "", prenom: ID.prenom || "", classe: ID.classe || "" }];
  if (!EQUIPE.length) EQUIPE = [{ nom: "", prenom: "", classe: "" }];
  EQUIPE = EQUIPE.slice(0, 3);
  const val = k => (R[k] == null ? "" : String(R[k]));

  // ------------------------------------------------------------------ petits outils
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const BLANC = /_{3,}/g;
  const PDF = [];           // description du PDF des réponses, remplie pendant l'affichage
  let html = "";
  const add = s => { html += s; };
  const champ = (k, cls, ph) => `<input type="text" data-k="${k}" class="${cls || ""}" value="${esc(val(k))}" placeholder="${esc(ph || "")}" autocomplete="off">`;
  const zone = (k, lignes) => `<textarea data-k="${k}" rows="${Math.max(2, lignes + 1)}">${esc(val(k))}</textarea>`;
  const liste = (items, ordonnee) => `<${ordonnee ? "ol" : "ul"}>${items.map(t => `<li>${esc(t)}</li>`).join("")}</${ordonnee ? "ol" : "ul"}>`;

  /** Paragraphe : chaque suite de « ___ » devient une case à remplir. */
  function para(texte, k) {
    const morceaux = texte.split(BLANC);
    const longueurs = (texte.match(BLANC) || []).map(x => Math.min(28, Math.max(5, x.length * 0.55)));
    if (morceaux.length === 1) { PDF.push({ t: texte }); return `<p>${esc(texte)}</p>`; }
    let h = "<p>";
    const pdf = [];
    morceaux.forEach((m, i) => {
      h += esc(m);
      pdf.push({ s: m });
      if (i < morceaux.length - 1) { h += champ(k + "_" + i, "inline").replace("<input", `<input style="width:${longueurs[i]}em"`); pdf.push({ k: k + "_" + i }); }
    });
    PDF.push({ trous: pdf });
    return h + "</p>";
  }

  /** Éléments d'activité (p, lignes, tableau, relier, blocs, choix, cases, grille). */
  function elements(liste_el, prefixe) {
    let h = "";
    liste_el.forEach((e, i) => {
      const k = prefixe + i;
      if (e.t === "p") h += para(e.texte, k);
      else if (e.t === "lignes") { h += zone(k, e.n); PDF.push({ rep: k }); }
      else if (e.t === "blocs") { if (e.img) { h += `<img class="blocs" src="${e.img}" alt="Blocs MakeCode">`; PDF.push({ img: e.img }); } }
      else if (e.t === "choix") {
        h += `<div class="choix">` + e.options.map(([l, img]) =>
          `<label><input type="radio" name="${k}" data-k="${k}" value="${l}" ${val(k) === l ? "checked" : ""}> <span>Bloc ${l}</span>` +
          (img ? `<br><img class="blocs" src="${img}" alt="Bloc ${l}">` : "") + `</label>`).join("") + `</div>`;
        PDF.push({ qa: ["Bloc choisi", k] });
      } else if (e.t === "cases") {
        h += e.items.map((c, j) => {
          const kk = k + "_" + j;
          PDF.push({ qa: [c, kk] });
          return `<div class="vf"><span class="boutons">` + ["Vrai", "Faux"].map(v =>
            `<label><input type="radio" name="${kk}" data-k="${kk}" value="${v}" ${val(kk) === v ? "checked" : ""}> ${v}</label>`).join(" ") +
            `</span><span>${esc(c)}</span></div>`;
        }).join("");
      } else if (e.t === "relier") {
        h += `<p class="aide">Pour chaque morceau, choisis dans la liste ce qu'il fait.</p><table>`;
        e.gauche.forEach((g, j) => {
          const kk = k + "_" + j;
          PDF.push({ qa: [g, kk] });
          h += `<tr><td>${esc(g)}</td><td><select data-k="${kk}"><option value="">— choisis —</option>` +
            e.droite.map(dr => `<option ${val(kk) === dr ? "selected" : ""}>${esc(dr)}</option>`).join("") + `</select></td></tr>`;
        });
        h += `</table>`;
      } else if (e.t === "tableau") {
        const rangs = e.lignes.map((r, a) => r.map((c, b) => (c === "" ? { k: `${k}_${a}_${b}` } : { s: c })));
        PDF.push({ tableau: e.entetes, rangs });
        h += `<table><tr>${e.entetes.map(x => `<th>${esc(x)}</th>`).join("")}</tr>` +
          rangs.map(r => `<tr>${r.map(c => `<td>${c.k ? champ(c.k) : esc(c.s)}</td>`).join("")}</tr>`).join("") + `</table>`;
      } else if (e.t === "grille") {
        PDF.push({ grille: e, k });
        h += `<p class="aide">Clique sur une case : 1 clic = gris, 2 clics = croix, 3 clics = vide.</p><table class="grille"><tr><th></th>` +
          e.colonnes.map(c => `<th>${esc(c)}</th>`).join("") + `</tr>` +
          e.lignes.map((l, a) => `<tr><th>${esc(l)}</th>` + e.colonnes.map((_c, b) => {
            const kk = `${k}_${a}_${b}`;
            return `<td class="case s${val(kk) || 0}" data-g="${kk}"></td>`;
          }).join("") + `</tr>`).join("") + `</table>`;
      }
    });
    return h;
  }

  // ------------------------------------------------------------------ la fiche
  const lettres = "abcdefghij".split("");
  let li = 0;
  const sous = (t, pdf = true) => { const s = `${lettres[li++]}) ${t}`; if (pdf) PDF.push({ h3: s }); return `<h3>${esc(s)}</h3>`; };

  add(`<div class="titre-defi"><h1>Défi ${D.code} · ${esc(D.titre)}</h1>
    <p class="meta">${NIV} · ${esc(D.duree)} · ${esc(D.notion)}</p></div>`);

  add(`<section class="bloc"><h2>Avant de commencer</h2>
    <p><button type="button" class="secondaire" id="ficheBtn">📄 Télécharger la fiche du défi (PDF)</button>
    <a id="mondeLien" class="bouton secondaire" hidden>🌍 Télécharger le monde du défi</a>
    <span id="mondeAbsent" class="aide">Le monde du défi n'est pas encore en ligne : ton professeur te le donne.</span></p>
    <p class="aide">Tes réponses sont gardées sur cet ordinateur au fur et à mesure (<span id="sauve" class="sauve">rien d'écrit pour l'instant</span>). Quand on te demande d'entourer, de cocher ou de tracer un trait, réponds dans les cases de la page.</p></section>`);

  add(`<section class="bloc"><h2>La mission</h2><p>${esc(D.situation)}</p>
    <h2>Ma feuille de route</h2>${liste(D.route, true)}
    <h2>Ton point de départ</h2><p>Pour aller à ta parcelle, ouvre le chat (touche T) et tape exactement :</p>
    <p><code class="tp">${esc(D.tp)}</code></p>
    <p>Tu arrives devant la parcelle du défi ${D.code}, face à elle. Tu y trouves ces repères :</p>
    <table><tr><th>Repère</th><th>Coordonnées</th><th>À quoi il sert</th></tr>
    ${D.reperes.map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join("")}</table></section>`);

  add(`<section class="bloc"><h2>1. Je construis</h2>${liste(D.construction)}</section>`);

  add(`<section class="bloc"><h2>2. Je programme</h2><p>${esc(D.prog_but)}</p><p><em>${esc(D.part)}</em></p>
    <div class="algo"><strong>Mots utiles</strong>${D.mots.map(m => `<div><b>${esc(m[0])}</b> : ${esc(m[1])}</div>`).join("")}</div>
    ${D.encadre ? `<div class="encadre"><strong>${esc(D.encadre.titre)}</strong><ul>${D.encadre.lignes.map(l => `<li>${esc(l)}</li>`).join("")}</ul>${D.encadre.img ? `<img class="blocs" src="${D.encadre.img}" alt="Schéma de la position relative">` : ""}</div>` : ""}
    <p><strong>Sur cette page d'abord :</strong> fais les parties ${D.niveau === "N3" ? "a) à f)" : "a) à e)"} avant d'ouvrir Code Builder.</p>`);
  PDF.push({ h2: "2. Je programme" });

  if (D.python) {
    add(sous("Je lis le programme Python complet"));
    add(`<p>Voici le programme terminé, écrit en Python. Lis-le ligne par ligne.</p><pre class="python">${esc(D.python)}</pre>`);
  }
  add(sous("Je découvre les blocs de mon programme de départ"));
  add(`<p>Voici les blocs que tu trouveras dans Code Builder. Les blocs gris « À compléter » disent ce que tu dois ajouter (dans Code Builder, c'est un commentaire). Lis-les, puis réponds.</p>`);
  if (D.depart_img) add(`<img class="blocs" src="${D.depart_img}" alt="Blocs de départ">`);
  add(elements(D.decouvre, "dec"));

  add(sous("Je complète les cases des blocs"));
  add(`<p>${esc(D.completer.consigne)} Les cases blanches sont à remplir ; « ? bloc à trouver ? » est un bloc entier à écrire.</p>`);
  if (D.completer.img) { add(`<img class="blocs" src="${D.completer.img}" alt="Bloc à compléter">`); PDF.push({ img: D.completer.img }); }
  add(`<div class="trous"><p class="aide">Les cases sont numérotées dans l'ordre de lecture : de haut en bas, puis de gauche à droite.</p>`);
  let nc = 0;
  D.completer.trous.forEach((t, i) => {
    const lab = t === "bloc" ? "Bloc à trouver" : "Case " + (++nc);
    add(`<label><span>${lab}</span>${champ("cmp" + i, "", t === "bloc" ? "écris le bloc entier" : "")}</label>`);
    PDF.push({ qa: [lab, "cmp" + i] });
  });
  add(`</div>`);

  add(sous(D.activite.titre));
  add(`<p>${esc(D.activite.consigne)}</p>`);
  PDF.push({ t: D.activite.consigne });
  add(elements(D.activite.elements, "act"));

  add(sous("Et si… ? Je modifie, je transfère"));
  add(elements(D.transfert, "tr"));

  add(sous("Je complète l'algorithme en français"));
  if (D.algo.type === "ordre") {
    add(`<p><strong>Les étapes de l'algorithme sont mélangées. Remets-les dans l'ordre en écrivant les lettres.</strong></p>`);
    if (D.algo.aide) add(`<p>${esc(D.algo.aide)}</p>`);
    add(`<table>${D.algo.items.map(([l, t]) => `<tr><th style="width:3em">${l}</th><td>${esc(t)}</td></tr>`).join("")}</table><p>Ordre : `);
    for (let i = 0; i < D.algo.n; i++) add(champ("ordre" + i, "inline lettre", String(i + 1)));
    add(`</p>`);
    PDF.push({ ordre: D.algo });
  } else {
    const L = D.algo.lignes;
    const manquent = L.map((l, i) => (l.texte ? 0 : i + 1)).filter(Boolean);
    add(`<p>Un algorithme, c'est la liste des étapes du programme, écrites en français, dans l'ordre. Les lignes déjà écrites correspondent aux blocs que tu as déjà. ${D.niveau === "N3" ? "Aide-toi du programme Python." : "Aide-toi des blocs ci-dessus et de la mission."}</p>`);
    add(`<p><strong>${manquent.length === 1 ? "Il manque 1 étape : la ligne " + manquent[0] + "." :
      "Il manque " + manquent.length + " étapes : les lignes " + manquent.slice(0, -1).join(", ") + " et " + manquent[manquent.length - 1] + "."}</strong> Complète chaque phrase avec tes mots, en suivant l'ordre des numéros.</p><div class="algo">`);
    L.forEach((l, i) => {
      const marge = `style="margin-left:${l.niv * 1.6}em"`;
      if (l.texte) add(`<div class="ligne" ${marge}><b>${i + 1}.</b><span class="connu">${esc(l.texte)}</span></div>`);
      else add(`<div class="ligne" ${marge}><b>${i + 1}.</b>${esc(l.amorce[0])}${champ("alg" + i)}${esc(l.amorce[1])}</div>`);
    });
    add(`</div>`);
    PDF.push({ algo: L });
  }

  add(sous("J'installe mon programme de départ dans Code Builder", false));
  add(`<p><strong>Ton programme de départ :</strong> le texte Python à copier et, à côté, les mêmes blocs. C'est ce que tu dois voir dans l'onglet « Blocs » ; si le copier-coller ne marche pas, tu peux aussi reproduire ces blocs à la main.</p>
    <div class="deux-col"><div><pre class="python" id="progDepart">${esc(D.depart_py)}</pre>
    <p><button type="button" id="copier">📋 Copier le programme</button> <span id="copie" class="aide"></span></p></div>
    <div>${D.depart_img ? `<img class="blocs" src="${D.depart_img}" alt="Les mêmes blocs MakeCode">` : ""}</div></div>`);
  add(liste(D.ouvrir.etapes, true));
  add(`<p><strong>Code Builder refuse de passer en Blocs ?</strong> ${esc(D.ouvrir.secours)}</p>`);
  if (D.ouvrir.suite) add(`<p><strong>À la séance suivante :</strong> ${esc(D.ouvrir.suite)}</p>`);

  add(sous("Je complète les blocs", false));
  if (D.deja_la) add(`<p>Blocs déjà présents :</p>${liste(D.deja_la)}<p>Blocs à ajouter :</p>${liste(D.a_ajouter)}`);
  else add(`<p>Idées de blocs (attention, ils ne servent pas tous) :</p><p class="idees">${D.idees.map(x => `<span>${esc(x)}</span>`).join("")}</p>`);
  add(`<p>Suis ton algorithme : chaque ligne que tu as écrite devient un bloc. Les blocs se trouvent dans les catégories à gauche de Code Builder ; fais-les glisser dans la zone de travail.</p>`);

  add(sous("Je lance et je teste", false));
  add(liste(D.tester, true) + `</section>`);

  add(`<section class="bloc"><h2>Je retiens</h2><p>Complète la phrase, puis vérifie-la avec ton professeur.</p>`);
  PDF.push({ h2: "Je retiens" });
  add(`<div class="algo">${para(D.retiens, "ret")}</div></section>`);

  add(`<section class="bloc"><h2>Défi bonus</h2><p>${esc(D.bonus)}</p>
    <p class="aide">Tu as réussi le bonus ? Explique ce que tu as fait :</p>${zone("bonus", 2)}</section>`);
  PDF.push({ h2: "Défi bonus" }, { rep: "bonus" });

  add(`<section class="bloc"><h2>Je vérifie</h2>` + D.criteres.map((c, i) =>
    `<div class="vf"><label><input type="checkbox" data-k="v${i}" ${val("v" + i) === "1" ? "checked" : ""}> ${esc(c)}</label></div>`).join("") + `</section>`);
  PDF.push({ h2: "Je vérifie" });
  D.criteres.forEach((c, i) => PDF.push({ coche: [c, "v" + i] }));

  add(`<section class="bloc"><h2>Je sauvegarde mon travail dans Minecraft</h2>
    <p>Ton travail est en deux morceaux : <strong>ton programme</strong> (dans Code Builder) et <strong>ton monde</strong> (ce que tu as construit). Le monde ne contient pas le programme : sauvegarde les deux.</p>
    <h3>Mon programme</h3>
    <ol>
      <li>Dans Code Builder, en bas, écris le nom de ton projet : <code>${D.code}_Prénom_Nom</code>. MakeCode l'enregistre tout seul sur cet ordinateur.</li>
      <li>Pour l'emporter, clique sur la disquette 💾 à côté du nom : un fichier <code>.mkcd</code> est téléchargé.</li>
      <li>Pour le retrouver plus tard : Code Builder, MakeCode, <em>Importer</em>, puis <em>Importer un fichier</em> et choisis ton fichier.</li>
    </ol>
    <h3>Mon monde</h3>
    <ol>
      <li>Dans le jeu, appuie sur Échap, puis va dans <em>Paramètres</em>.</li>
      <li>Dans les réglages du monde, descends tout en bas et clique sur <em>Exporter le monde</em>.</li>
      <li>Enregistre le fichier sous le nom <code>${D.code}_Prénom_Nom.mcworld</code>, là où ton professeur te le demande (ton dossier, ta clé USB ou l'ENT).</li>
      <li>Pour reprendre ton travail : double-clique sur ce fichier, Minecraft Education l'ajoute à ta liste de mondes.</li>
    </ol>
    <p class="aide">Pour repartir de zéro, télécharge à nouveau le monde du défi en haut de la page.</p></section>`);

  add(`<section class="bloc envoi"><h2>J'envoie mon travail</h2>
    <p>Tu peux travailler seul ou en équipe de 2 ou 3 élèves : chaque élève de l'équipe écrit son nom, son prénom et sa classe.</p>
    <div id="equipe"></div>
    <p><button type="button" class="secondaire" id="ajouter">➕ Ajouter un coéquipier</button></p>
    <p><button type="button" id="envoyer">📨 Générer le PDF et l'envoyer au professeur</button>
       <button type="button" class="secondaire" id="telecharger">⬇ Télécharger seulement mon PDF</button></p>
    <h3>Je dépose mon monde</h3>
    <p>Exporte d'abord ton monde (voir « Je sauvegarde mon travail dans Minecraft »), puis choisis le fichier <code>.mcworld</code> et dépose-le. Ton équipe ci-dessus est enregistrée avec.</p>
    <p><input type="file" id="fichierMonde" accept=".mcworld"> <button type="button" class="secondaire" id="deposerMonde">🌍 Déposer mon monde</button></p>
    <div id="message" role="status"></div></section>`);

  main.innerHTML = html;

  // ------------------------------------------------------------------ sauvegarde
  const sauve = document.getElementById("sauve");
  function enregistrer() {
    localStorage.setItem(CLE_REP, JSON.stringify(R));
    const h = new Date();
    sauve.textContent = "enregistré à " + h.getHours() + " h " + String(h.getMinutes()).padStart(2, "0");
  }
  function surSaisie(ev) {
    const el = ev.target;
    if (!el.dataset || !el.dataset.k) return;
    if (el.type === "checkbox") R[el.dataset.k] = el.checked ? "1" : "";
    else if (el.type === "radio") { if (el.checked) R[el.dataset.k] = el.value; }
    else R[el.dataset.k] = el.value;
    enregistrer();
  }
  main.addEventListener("input", surSaisie);
  main.addEventListener("change", surSaisie);
  main.addEventListener("click", ev => {
    const td = ev.target.closest("td[data-g]");
    if (!td) return;
    const k = td.dataset.g;
    const s = ((parseInt(R[k] || "0", 10) || 0) + 1) % 3;
    R[k] = String(s);
    td.className = "case s" + s;
    enregistrer();
  });
  const zoneEquipe = document.getElementById("equipe");
  const bAjouter = document.getElementById("ajouter");
  const garderEquipe = () => localStorage.setItem("eleve", JSON.stringify({ membres: EQUIPE }));
  function dessinerEquipe() {
    zoneEquipe.innerHTML = EQUIPE.map((m, i) => `<div class="identite membre" data-i="${i}">
      <label>Nom${EQUIPE.length > 1 ? " (élève " + (i + 1) + ")" : ""}<input type="text" data-m="nom" value="${esc(m.nom)}" autocomplete="off"></label>
      <label>Prénom<input type="text" data-m="prenom" value="${esc(m.prenom)}" autocomplete="off"></label>
      <label>Classe<input type="text" data-m="classe" value="${esc(m.classe)}" placeholder="ex. 4B" autocomplete="off"></label>
      ${i > 0 ? `<button type="button" class="secondaire retirer" title="Retirer cet élève">✕ Retirer</button>` : ""}</div>`).join("");
    bAjouter.hidden = EQUIPE.length >= 3;
  }
  zoneEquipe.addEventListener("input", ev => {
    const el = ev.target, ligne = el.closest(".membre");
    if (!ligne || !el.dataset.m) return;
    EQUIPE[+ligne.dataset.i][el.dataset.m] = el.value;
    garderEquipe();
  });
  zoneEquipe.addEventListener("click", ev => {
    const b = ev.target.closest(".retirer"); if (!b) return;
    EQUIPE.splice(+b.closest(".membre").dataset.i, 1); garderEquipe(); dessinerEquipe();
  });
  bAjouter.addEventListener("click", () => {
    if (EQUIPE.length >= 3) return;
    // un coéquipier est souvent de la même classe
    EQUIPE.push({ nom: "", prenom: "", classe: EQUIPE[0].classe || "" }); garderEquipe(); dessinerEquipe();
    zoneEquipe.querySelectorAll(".membre")[EQUIPE.length - 1].querySelector("input").focus();
  });
  dessinerEquipe();
  function v(id) { return document.getElementById(id).value.trim(); }

  // ------------------------------------------------------------------ copier le programme de départ
  document.getElementById("copier").addEventListener("click", async () => {
    const info = document.getElementById("copie");
    try {
      await navigator.clipboard.writeText(D.depart_py);
    } catch (e) {
      const t = document.createElement("textarea");
      t.value = D.depart_py; document.body.appendChild(t); t.select();
      document.execCommand("copy"); t.remove();
    }
    info.textContent = "✔ Copié ! Dans Code Builder : onglet Python, Ctrl + A, puis Ctrl + V.";
  });

  // ------------------------------------------------------------------ fiche et monde
  document.getElementById("ficheBtn").addEventListener("click", () => {
    const a = document.createElement("a");
    a.href = `fiches/${NN}.pdf`;
    a.download = `${NN}_fiche_eleve.pdf`;
    document.body.appendChild(a); a.click(); a.remove();
  });
  const mondeUrl = `mondes/${NN}.mcworld`;
  fetch(mondeUrl, { method: "HEAD" }).then(r => {
    if (!r.ok) return;
    const a = document.getElementById("mondeLien");
    a.href = mondeUrl; a.download = `${NN}_eleve.mcworld`; a.hidden = false;
    document.getElementById("mondeAbsent").hidden = true;
  }).catch(() => { });

  // ------------------------------------------------------------------ PDF des réponses
  const msg = document.getElementById("message");
  const dire = (t, cls) => { msg.className = cls || ""; msg.textContent = t; };

  // Les polices de base du PDF ne connaissent pas tous les symboles.
  const nettoie = s => String(s == null ? "" : s)
    .replace(/≥/g, ">=").replace(/≤/g, "<=").replace(/→/g, "->").replace(/[▶►]/g, ">").replace(/[▢☐]/g, "[ ]")
    .replace(/✕|✔/g, "x").replace(/[   ]/g, " ").replace(/…/g, "...")
    .replace(/[^\x20-\x7E -ÿŒœ‘’“”–—•€\n]/g, "?");

  function image(url) {
    return new Promise(ok => {
      const im = new Image();
      im.onload = () => {
        const c = document.createElement("canvas");
        c.width = im.naturalWidth; c.height = im.naturalHeight;
        const g = c.getContext("2d");
        g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0);
        try { ok({ data: c.toDataURL("image/jpeg", 0.85), w: c.width, h: c.height }); } catch (e) { ok(null); }
      };
      im.onerror = () => ok(null);
      im.src = url;
    });
  }

  async function fabriquerPDF(ident) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const M = 15, W = 210 - 2 * M, BAS = 282;
    let y = M;
    const place = h => { if (y + h > BAS) { doc.addPage(); y = M; } };
    const texte = (s, opt) => {
      opt = opt || {};
      doc.setFont("helvetica", opt.gras ? "bold" : (opt.ital ? "italic" : "normal"));
      doc.setFontSize(opt.taille || 10.5);
      doc.setTextColor(...(opt.couleur || [0, 0, 0]));
      const lignes = doc.splitTextToSize(nettoie(s), W - (opt.retrait || 0));
      const lh = (opt.taille || 10.5) * 0.42;
      lignes.forEach(l => { place(lh); doc.text(l, M + (opt.retrait || 0), y + lh * 0.8); y += lh; });
      y += opt.apres == null ? 1.5 : opt.apres;
    };
    const BLEU = [31, 78, 121];
    const reponse = k => (val(k).trim() ? val(k).trim() : "(pas de réponse)");
    const qa = (q, k) => { texte(q, { gras: true, apres: 0.5 }); texte(reponse(k), { couleur: BLEU, retrait: 4 }); };

    // En-tête
    texte(`Défi ${D.code} · ${D.titre}`, { gras: true, taille: 16, apres: 1 });
    texte(`${NIV} · ${D.notion}`, { ital: true });
    texte((ident.membres.length > 1 ? "Équipe : " : "Élève : ") + ident.texte, { gras: true, apres: 0.5 });
    texte(new Date().toLocaleString("fr-FR"), { apres: 3 });
    doc.setDrawColor(150); doc.line(M, y, M + W, y); y += 4;

    for (const b of PDF) {
      if (b.h2) { y += 2; texte(b.h2, { gras: true, taille: 13 }); }
      else if (b.h3) { y += 1.5; texte(b.h3, { gras: true, taille: 11.5 }); }
      else if (b.t) texte(b.t);
      else if (b.trous) {
        const s = b.trous.map(m => (m.s != null ? m.s : "[" + (val(m.k).trim() || "   ...   ") + "]")).join("");
        texte(s);
      }
      else if (b.rep) texte(reponse(b.rep), { couleur: BLEU, retrait: 4 });
      else if (b.qa) qa(b.qa[0], b.qa[1]);
      else if (b.coche) texte((val(b.coche[1]) === "1" ? "[x] " : "[  ] ") + b.coche[0]);
      else if (b.img) {
        const im = await image(b.img);
        if (im) {
          let w = Math.min(W, im.w / 2 * 0.2646 * 0.85), h = w * im.h / im.w;
          if (h > 90) { h = 90; w = h * im.w / im.h; }
          place(h + 2); doc.addImage(im.data, "JPEG", M, y, w, h); y += h + 3;
        }
      } else if (b.tableau) {
        const n = b.tableau.length, cw = W / n;
        const rangee = (cells, gras) => {
          doc.setFontSize(9);
          const lignes = cells.map(c => doc.splitTextToSize(nettoie(c.txt), cw - 2));
          const h = Math.max(...lignes.map(l => l.length)) * 4 + 2.5;
          place(h);
          cells.forEach((c, i) => {
            doc.setDrawColor(150); doc.rect(M + i * cw, y, cw, h);
            doc.setFont("helvetica", gras ? "bold" : "normal");
            doc.setTextColor(...(c.rep ? BLEU : [0, 0, 0]));
            doc.text(lignes[i], M + i * cw + 1, y + 4);
          });
          y += h;
        };
        rangee(b.tableau.map(t => ({ txt: t })), true);
        b.rangs.forEach(r => rangee(r.map(c => (c.k ? { txt: val(c.k), rep: true } : { txt: c.s }))));
        y += 3;
      } else if (b.grille) {
        const g = b.grille, n = g.colonnes.length + 1, cw = Math.min(22, W / n), h = 8;
        const cell = (i, txt, etat) => {
          doc.setDrawColor(120);
          if (etat === 1) { doc.setFillColor(158, 158, 158); doc.rect(M + i * cw, y, cw, h, "FD"); }
          else doc.rect(M + i * cw, y, cw, h);
          doc.setFontSize(7.5); doc.setTextColor(0);
          if (txt) doc.text(nettoie(txt), M + i * cw + 1, y + 5);
          if (etat === 2) { doc.setDrawColor(198, 40, 40); doc.line(M + i * cw + 2, y + 1.5, M + (i + 1) * cw - 2, y + h - 1.5); doc.line(M + (i + 1) * cw - 2, y + 1.5, M + i * cw + 2, y + h - 1.5); }
        };
        place(h * (g.lignes.length + 1));
        cell(0, ""); g.colonnes.forEach((c, i) => cell(i + 1, c)); y += h;
        g.lignes.forEach((l, a) => { cell(0, l); g.colonnes.forEach((_c, i) => cell(i + 1, "", parseInt(val(`${b.k}_${a}_${i}`) || "0", 10))); y += h; });
        texte("Gris = bloc de pierre ; croix rouge = case vidée.", { ital: true, taille: 8.5, apres: 3 });
      } else if (b.ordre) {
        b.ordre.items.forEach(([l, t]) => texte(l + " : " + t, { retrait: 2, apres: 0.5 }));
        const o = []; for (let i = 0; i < b.ordre.n; i++) o.push(val("ordre" + i).trim().toUpperCase() || "_");
        texte("Ordre choisi : " + o.join(" "), { gras: true, couleur: BLEU });
      } else if (b.algo) {
        b.algo.forEach((l, i) => {
          if (l.texte) texte(`${i + 1}. ${l.texte}`, { retrait: 2 + l.niv * 5, apres: 0.6 });
          else texte(`${i + 1}. ${l.amorce[0]}${val("alg" + i).trim() || "........"}${l.amorce[1]}`, { retrait: 2 + l.niv * 5, couleur: BLEU, gras: true, apres: 0.6 });
        });
      }
    }
    const pages = doc.getNumberOfPages();
    for (let p = 1; p <= pages; p++) {
      doc.setPage(p); doc.setFontSize(8); doc.setTextColor(120); doc.setFont("helvetica", "normal");
      doc.text(nettoie(`Défi ${D.code} · ${ident.court} · page ${p}/${pages}`), M, 292);
    }
    return doc;
  }

  const sansAccents = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9-]+/g, "-").replace(/^-|-$/g, "");
  function identite() {
    const membres = EQUIPE.map(m => ({ nom: m.nom.trim(), prenom: m.prenom.trim(), classe: m.classe.trim() }));
    for (let i = 0; i < membres.length; i++) {
      const m = membres[i];
      if (!m.nom || !m.prenom || !m.classe) {
        dire(membres.length > 1 ? `Élève ${i + 1} : écris le nom, le prénom et la classe (ou retire cette ligne).`
          : "Écris ton nom, ton prénom et ta classe avant d'envoyer.", "erreur");
        zoneEquipe.querySelectorAll(".membre")[i].querySelector(`[data-m="${!m.nom ? "nom" : !m.prenom ? "prenom" : "classe"}"]`).focus();
        return null;
      }
    }
    return {
      membres,
      classe: membres[0].classe,
      nom: membres.map(m => m.nom.toUpperCase()).join(", "),
      prenom: membres.map(m => m.prenom).join(", "),
      texte: membres.map(m => `${m.nom.toUpperCase()} ${m.prenom} (${m.classe})`).join(", "),
      court: membres.map(m => `${m.nom.toUpperCase()} ${m.prenom}`).join(", ") + " · " + [...new Set(membres.map(m => m.classe))].join(", ")
    };
  }
  // Nom de fichier calibré : NxDy_Classe_Nom1-Nom2_fiche_AAAA-MM-JJ_HHMM.ext (comme le script Google)
  const propre = x => String(x || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "").slice(0, 40).replace(/(^|-)([a-z])/g, (m, a, b) => a + b.toUpperCase());
  function nomFichier(ident, type) {
    const h = new Date(), p2 = x => String(x).padStart(2, "0");
    const horo = `${h.getFullYear()}-${p2(h.getMonth() + 1)}-${p2(h.getDate())}_${p2(h.getHours())}${p2(h.getMinutes())}`;
    return [NN, propre(ident.classe) || "Sans-classe", ident.membres.map(m => propre(m.nom)).join("-"), type || "fiche", horo].join("_")
      + (type === "monde" ? ".mcworld" : ".pdf");
  }

  document.getElementById("telecharger").addEventListener("click", async () => {
    const ident = identite(); if (!ident) return;
    dire("Fabrication du PDF…");
    const doc = await fabriquerPDF(ident);
    doc.save(nomFichier(ident, "fiche"));
    dire("Ton PDF est téléchargé. Pense à l'envoyer à ton professeur.", "ok");
  });

  const C = window.CONFIG || {};
  /** Envoie un fichier (base64) au script Google du professeur. */
  async function deposer(ident, type, data) {
    const rep = await fetch(C.URL_ENVOI, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "depot", cle: C.CLE, type, defi: D.code, niveau: NIV, classe: ident.classe,
        nom: ident.nom, prenom: ident.prenom, membres: ident.membres, data })
    });
    const r = await rep.json();
    if (!r.ok) throw new Error(r.erreur || "refusé");
    return r.nom || nomFichier(ident, type);
  }
  const pasActif = "L'envoi direct n'est pas encore activé par ton professeur.";

  const bEnv = document.getElementById("envoyer");
  bEnv.addEventListener("click", async () => {
    const ident = identite(); if (!ident) return;
    if (!C.URL_ENVOI) { dire(pasActif + " Utilise « Télécharger seulement mon PDF ».", "erreur"); return; }
    bEnv.disabled = true;
    dire("Fabrication du PDF…");
    try {
      const doc = await fabriquerPDF(ident);
      dire("Envoi au professeur…");
      const nom = await deposer(ident, "fiche", doc.output("datauristring").split(",")[1]);
      localStorage.setItem(CLE_REP + "_envoye", new Date().toLocaleDateString("fr-FR"));
      dire("✔ C'est envoyé ! Ton professeur a reçu ta fiche (" + nom + ").", "ok");
    } catch (e) {
      dire("L'envoi n'a pas marché (" + e.message + "). Réessaie, ou télécharge ton PDF et donne-le à ton professeur.", "erreur");
    } finally { bEnv.disabled = false; }
  });

  // Dépôt du monde exporté (.mcworld)
  const bMonde = document.getElementById("deposerMonde"), choixMonde = document.getElementById("fichierMonde");
  bMonde.addEventListener("click", async () => {
    const ident = identite(); if (!ident) return;
    const f = choixMonde.files[0];
    if (!f) { dire("Choisis d'abord le fichier de ton monde (.mcworld).", "erreur"); choixMonde.focus(); return; }
    if (!/\.mcworld$/i.test(f.name)) { dire("Ce fichier n'est pas un monde : il doit finir par .mcworld.", "erreur"); return; }
    if (f.size > 40 * 1024 * 1024) { dire("Ton monde est trop gros (40 Mo maximum). Demande à ton professeur.", "erreur"); return; }
    if (!C.URL_ENVOI) { dire(pasActif + " Donne ton fichier .mcworld à ton professeur.", "erreur"); return; }
    bMonde.disabled = true;
    dire("Envoi du monde… (cela peut prendre une minute)");
    try {
      const data = await new Promise((ok, ko) => {
        const lr = new FileReader();
        lr.onload = () => ok(String(lr.result).split(",")[1]);
        lr.onerror = () => ko(new Error("lecture du fichier impossible"));
        lr.readAsDataURL(f);
      });
      const nom = await deposer(ident, "monde", data);
      dire("✔ Ton monde est déposé chez ton professeur (" + nom + ").", "ok");
      choixMonde.value = "";
    } catch (e) {
      dire("Le dépôt du monde n'a pas marché (" + e.message + "). Réessaie, ou donne ton fichier à ton professeur.", "erreur");
    } finally { bMonde.disabled = false; }
  });
})();
