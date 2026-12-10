const $ = (id) => document.getElementById(id),
  num = (i) => String(i + 1).padStart(2, "0");
let idx = -1,
  previous = -1,
  tool = "",
  carry = "",
  marker = null;
const fresh = () => ({
  o2: 60,
  suite: false,
  seen: false,
  notes: {},
  team: false,
  echo: false,
  pge: false,
  vent: false,
});
const logs = CAS.map(fresh),
  state = () => logs[idx],
  cas = () => CAS[idx];
const resources = {
  radio: "Radio mobile",
  echo: "Cardiopédiatre",
  prof: "Professeur",
};
const tools = {
  sat: "Saturomètre",
  aus: "Stéthoscope",
  ta: "Brassard",
  scope: "Scope",
  ecg: "ECG",
  ide: "Infirmière",
};
const btn = (l, a, v = "", c = "") =>
  `<button type="button" class="${c}" data-a="${a}" data-v="${v}">${l}</button>`;
const reveal = (l, t) =>
  `<details><summary>${l}</summary><p>${t}</p></details>`;
function current() {
  const v = [...cas().v];
  v[5] ??= v[4];
  if (idx === 0 && state().o2 === 100) {
    v[2] = 65;
    v[3] = 67;
  }
  if (state().suite && suite[idx]) {
    const n = suite[idx];
    v[0] = n.fc;
    if (n.sat) v[2] = v[3] = n.sat;
  }
  return v;
}
function note(k, v) {
  if (idx >= 0) state().notes[k] = v;
}
function modal(title, h, wide = false) {
  const m = $("modal");
  $("titre").textContent =
    title +
    (idx >= 0 &&
    !title.includes("comparaison") &&
    title !== "Sources et crédits" &&
    !title.includes(cas().nom)
      ? "  ·  " + cas().nom + ", " + cas().age
      : "");
  $("body").innerHTML = h;
  m.classList.toggle("wide", wide);
  if (!m.open) m.showModal();
  m.scrollTop = 0;
  m.querySelector(".close").focus({ preventScroll: true });
}
function closeBox() {
  if ($("modal").open) $("modal").close();
}
function setNav() {
  $("identity").hidden = idx < 0;
  $("identity").textContent =
    idx < 0
      ? ""
      : "Ch. " + num(idx) + "  ·  " + cas().nom + "  ·  " + cas().age;
  $("back").hidden = idx === -1;
  $("notes").hidden = idx === -1;
  $("dl").hidden = idx !== -1;
  document.title =
    (idx < 0 ? "Le service" : "Chambre " + num(idx)) + " · La main sur le cœur";
}
function dialogue(who, words, choices = "") {
  const a = $("talk");
  a.innerHTML = `<div class="message"><span class="place">${who}</span><p>${words}</p></div>${choices ? '<div class="actions">' + choices + "</div>" : ""}`;
}
const pos = (x, y, w, h, H = 220) =>
  `left:${(100 * x) / 480}%;top:${(100 * y) / H}%;width:${(100 * w) / 480}%;height:${(100 * h) / H}%`;
const zone = (a, v, name, x, y, w, h, cls = "", tag = true, H = 220) =>
  `<button class="hot ${cls}" style="${pos(x, y, w, h, H)}" aria-label="${name}" data-a="${a}" data-v="${v}">${tag ? '<span class="tag">' + name + "</span>" : ""}</button>`;
function hall(held = "") {
  closeBox();
  if (idx >= 0) previous = idx;
  idx = -1;
  carry = held;
  tool = "";
  marker = null;
  setNav();
  let h = `<div class="stage"><img class="art" alt="Six chambres de part et d’autre du couloir" src="${IMG["service.png"]}">`;
  for (let i = 0; i < 6; i++)
    h += zone(
      "enter",
      i,
      (logs[i].seen ? "Reprendre" : "Chambre") + " " + num(i),
      (i % 3) * 160,
      i < 3 ? 0 : 151,
      160,
      89,
      "roomhit" + (logs[i].seen ? " seen" : ""),
      true,
      240,
    );
  for (const [i, n] of Object.keys(resources).entries())
    h += zone(
      "carry",
      n,
      resources[n],
      i * 160 + 22,
      92,
      116,
      55,
      n === carry ? "sel" : "",
      true,
      240,
    );
  $("main").innerHTML =
    h + '</div><div class="dialogue" id="talk" aria-live="polite"></div>';
  if (held)
    dialogue(
      resources[held],
      held === "radio"
        ? "Dans quelle chambre faut-il apporter la radio ?"
        : "Dans quelle chambre veux-tu que je vienne ?",
      btn("Annuler", "map") +
        (previous >= 0
          ? btn("Chambre " + num(previous), "enter", previous, "primary")
          : ""),
    );
  else
    dialogue(
      "Urgences cardiopédiatriques",
      "Choisis une chambre. Pour y faire venir le cardiopédiatre, le professeur ou la radio mobile, clique d’abord sur le personnage ou l’appareil dans le couloir.",
      previous >= 0
        ? btn(
            "Reprendre la chambre " + num(previous),
            "enter",
            previous,
            "primary",
          )
        : "",
    );
}
function enter(n) {
  const held = carry;
  idx = n;
  previous = n;
  carry = "";
  tool = "";
  marker = null;
  state().seen = true;
  setNav();
  scene();
  welcome();
  if (held === "prof") prof();
  if (held === "radio") radio();
  if (held === "echo") callCardio();
}
function welcome() {
  if (state().suite && idx === 2)
    return dialogue(
      "Infirmière",
      "Le cœur de Sami a ralenti. Tu viens voir comment il va ?",
      btn("Réévaluer", "scope") + btn("Revoir la séquence", "film", "voie"),
    );
  if (state().suite && idx === 4)
    return dialogue(
      "Infirmière",
      "Zoé se calme. Tu entends mieux son souffle ?",
      btn("Réausculter", "listen") + btn("Scope", "scope"),
    );
  dialogue(
    "Au lit du patient",
    idx === 3
      ? "Clique sur Malo pour lui demander ce qui l’amène."
      : idx === 0
        ? "Clique sur Mila pour écouter la sage-femme."
        : "Clique sur " +
          cas().nom +
          " pour écouter " +
          (idx === 2 || idx === 4 ? "sa mère." : "son père."),
    btn("Examiner", "exam") + btn("Appeler", "call", "", "primary"),
  );
}
// Centre de chaque geste dans le dessin du patient, en pixels.
const sites = [
  [
    [69, 103],
    [73, 95],
    [33, 56],
    [41, 63],
    [60, 65],
    [60, 36],
    [60, 77],
  ],
  [
    [69, 103],
    [73, 95],
    [33, 55],
    [41, 62],
    [60, 64],
    [60, 35],
    [60, 77],
  ],
  [
    [73, 116],
    [76, 106],
    [30, 58],
    [41, 60],
    [60, 62],
    [60, 32],
    [60, 83],
  ],
  [
    [70, 151],
    [69, 135],
    [34, 82],
    [41, 53],
    [60, 47],
    [60, 19],
    [60, 85],
  ],
  [
    [73, 122],
    [76, 112],
    [30, 50],
    [41, 57],
    [60, 59],
    [60, 29],
    [60, 89],
  ],
  [
    [73, 122],
    [76, 112],
    [30, 50],
    [41, 57],
    [60, 59],
    [60, 29],
    [60, 89],
  ],
];
function spot(id) {
  const [x, y] = sites[idx][id];
  return [180 + x, 21 + y];
}
function target(id, caption, action = "site", v = 0) {
  const [x, y] = spot(id);
  return zone(action, v, caption, x - 14, y - 14, 28, 28, "target");
}
function scene() {
  const s = state();
  let h = `<div class="stage room"><div class="scene"><img class="art" alt="Lit au centre, instruments à gauche, scope, ECG et infirmière à droite" src="${IMG["chambre.png"]}"><img class="patient" alt="${cas().nom}, ${cas().age}" src="${IMG["patient" + idx + ".png"]}"><img class="nurse" alt="" src="${IMG["ide.png"]}"><div class="plate-name">${cas().nom} · ${cas().age}</div>`;
  if (!tool)
    h += zone(
      "patient",
      "",
      "Écouter " + cas().voix.toLowerCase(),
      179,
      20,
      122,
      166,
      "",
      false,
    );
  const places = {
    sat: [11, 56, 128, 45],
    aus: [11, 105, 128, 45],
    ta: [11, 154, 128, 45],
    scope: [348, 12, 101, 74],
    ecg: [342, 90, 68, 88],
    ide: [411, 88, 67, 113],
  };
  for (let [n, co] of Object.entries(places))
    h += zone("tool", n, tools[n], ...co, "thing " + (tool === n ? "sel" : ""));
  if (idx === 0)
    h += `<button class="hot o2" style="${pos(18, 9, 112, 35)}" data-a="blend" aria-label="Mélangeur d’oxygène, FiO₂ ${s.o2} %">FiO₂ ${s.o2} %</button>`;
  if (tool === "sat")
    h += target(2, "Main droite") + target(0, "Pied", "site", 1);
  if (tool === "ta")
    h += target(3, "Bras droit") + target(1, "Mollet", "site", 1);
  if (tool === "aus") h += target(4, "Thorax");
  if (tool === "ex")
    h += target(5, "Observer", "inspect") + target(6, "Pouls", "pulse");
  if (tool === "ecg") h += target(4, "Poser les électrodes");
  if (marker) {
    const [x, y] = spot(marker[0]);
    h += `<span class="pin ${marker[1]}" style="left:${x / 4.8}%;top:${y / 2.2}%"></span>`;
  }
  $("main").innerHTML =
    h + '</div></div><div class="dialogue" id="talk" aria-live="polite"></div>';
}
function resetTool() {
  marker = null;
  tool = "";
  scene();
}
function result(title, words, actions = "") {
  note(title, words);
  dialogue(
    title,
    words,
    actions || btn("Examiner", "exam") + btn("Appeler", "call", "", "primary"),
  );
}
function exam() {
  marker = null;
  tool = "ex";
  scene();
  dialogue(
    "Examen clinique",
    "Par quoi veux-tu commencer ?",
    btn("Aspect et perfusion", "inspect") +
      btn("Pouls", "pulse") +
      (idx === 0 ? btn("Ventilation", "vent") : "") +
      btn("Retour", "undo"),
  );
}
function selectTool(t) {
  resetTool();
  if (t === "scope" || t === "ide") {
    welcome();
    return t === "scope" ? scope() : nurse();
  }
  tool = t;
  scene();
  dialogue(
    tools[t],
    {
      sat: "Où veux-tu placer le capteur ?",
      ta: "Sur quel membre poses-tu le brassard ?",
      aus: "Pose le pavillon sur le thorax.",
      ecg: "Clique sur le thorax pour enregistrer les douze dérivations.",
    }[t],
    btn("Reposer", "undo"),
  );
}
function site(j) {
  const t = tool,
    v = current();
  tool = "";
  if (t === "ecg") {
    scene();
    welcome();
    return ouvrirECG();
  }
  if (t === "aus") {
    marker = [4, "pavillon"];
    scene();
    return result(
      "Auscultation",
      (state().suite && suite[idx]?.stetho) || cas().stetho,
    );
  }
  const sat = t === "sat",
    limb = sat ? ["main droite", "pied"][j] : ["bras droit", "mollet"][j],
    n = v[(sat ? 2 : 4) + j];
  marker = sat ? [j === 0 ? 2 : 0, "probe"] : [j === 0 ? 3 : 1, "cuff"];
  scene();
  const value = n + (sat ? " %" : " mmHg");
  const title =
    (sat ? "SpO₂" : "Pression artérielle") +
    " · " +
    limb +
    (sat && idx === 0 ? " · FiO₂ " + state().o2 + " %" : "");
  note(title, value);
  dialogue(
    title,
    '<b class="measure" style="font-size:1.35em">' + value + "</b>",
    btn(sat ? "Déplacer le capteur" : "Changer de membre", "tool", t) +
      btn("Appeler", "call", "", "primary"),
  );
}
function callCardio() {
  const s = state();
  s.team = true;
  note("Appel", "Cardiopédiatre sollicité au lit.");
  const useful = Object.entries(s.notes)
    .filter(
      ([k]) =>
        [
          "Palpation des pouls",
          "Scope",
          "Auscultation",
          "Examen au lit",
          "Ventilation",
        ].includes(k) ||
        k.startsWith("SpO₂") ||
        k.startsWith("Pression artérielle"),
    )
    .slice(-3);
  const memo = useful.length
    ? "<details><summary>Relire les dernières observations</summary>" +
      useful.map(([k, t]) => "<p><b>" + k + "</b> · " + t + "</p>").join("") +
      "</details>"
    : "";
  modal(
    "Cardiopédiatre · appel urgent",
    `<p class="quote">${cas().appel}</p><p class="meta">Le cardiopédiatre arrive avec l’échographe.</p>${memo}<div class="actions">${btn("Échographie au lit", "echo", "", "primary")}${btn("Poursuivre l’examen", "close")}${btn("Appeler la réanimation", "rea")}</div>`,
  );
}
function echo() {
  state().echo = true;
  note("Échographie", cas().echo);
  modal(
    "Échographie · chambre " + num(idx),
    `<p class="place">Compte rendu simulé · ${idx === 4 ? "examen antérieur" : "au lit"}</p><p class="lead">${cas().echo}</p><div class="actions">${btn("En parler à l’infirmière", "nurse")}${btn("Appeler la réanimation", "rea")}${btn("Retour au lit", "close")}</div>`,
  );
}
function nurse() {
  const s = state();
  let ask = "",
    b = "";
  if (idx === 0) {
    ask =
      "Je vérifie le circuit avec toi ? Regarde si le thorax de Mila se soulève bien.";
    b = btn("Vérifier la ventilation", "vent") + btn("Régler la FiO₂", "blend");
  }
  if (idx === 1) {
    ask = s.pge
      ? "Si Jules fait une apnée, qui le ventile ? J’ai le matériel à portée de main."
      : "Tu veux que je reprenne sa tension ? Tu l’as mesurée de quel côté ?";
    b =
      btn("Préparer la surveillance", "watch") + btn("Discuter la PGE1", "pge");
  }
  if (idx === 2) {
    ask = s.suite
      ? "Son rythme a changé. Qu’est-ce qu’on surveille encore ?"
      : "Sami est toujours à 222. Comment tu le trouves ? Je lance l’enregistrement ?";
    b = s.suite
      ? btn("Revoir la séquence", "film", "voie")
      : btn("Striadyne avec l’équipe", "stri");
  }
  if (idx === 3 || idx === 5) {
    ask =
      idx === 3
        ? "Malo tient à rester assis. J’appelle la réa. Qu’est-ce que je leur dis en premier ?"
        : "Noé a les mains froides et je sens à peine ses pouls. Tu me dis quoi transmettre à la réa ?";
    b = btn("Appeler la réanimation", "rea");
  }
  if (idx === 4) {
    ask = s.suite
      ? "Zoé se calme. Tu veux réécouter son cœur ?"
      : "Je reste avec Zoé. Comment est-ce qu’on l’installe pendant qu’on appelle de l’aide ?";
    b = s.suite
      ? btn("Réausculter", "listen")
      : btn("Calmer · genoux-thorax · O₂", "fall", "", "primary");
  }
  if (idx === 1 && s.echo && !s.pge)
    ask =
      "L’isthme est serré et le canal se ferme. Qu’est-ce que je prépare si on décide de maintenir le canal ouvert ?";
  if (idx === 0 && s.o2 === 100 && s.vent)
    ask =
      "Le circuit est bon et on est à 100 %. La saturation remonte à peine. J’appelle le cardiopédiatre ?";
  modal(
    "Infirmière",
    `<p class="quote">${ask}</p><div class="actions">${b}${btn("Consulter le scope", "scope")}${btn("Appeler le cardiopédiatre", "cardio")}</div>`,
  );
}
function blend() {
  const s = state();
  modal(
    "Mélangeur d’oxygène",
    `<p>Assistance respiratoire en cours à une heure de vie. Le débitmètre et le circuit sont raccordés.</p><div class="reading">FiO₂ ${s.o2} %</div><div class="actions">${[60, 100].map((n) => btn(n + " %", "o2", n, n === s.o2 ? "on" : "")).join("")}${btn("Vérifier la ventilation", "vent")}${btn("Voir le scope", "scope")}</div><p class="meta">Réglages propres à cette situation simulée. L’appel et la stabilisation se font en parallèle. Il ne s’agit pas d’un protocole d’oxygénation initiale à la naissance.</p>`,
  );
}
function vent() {
  state().vent = true;
  let t =
    "Voies aériennes dégagées. Soulèvement thoracique symétrique, entrée d’air bilatérale, assistance efficace. FiO₂ délivrée vérifiée à " +
    state().o2 +
    " %.";
  note("Ventilation", t);
  modal(
    "Contrôle au lit",
    `<p class="lead">${t}</p><div class="actions">${btn("Mélangeur", "blend")}${btn("Scope", "scope")}${btn("Appeler", "cardio", "", "primary")}</div>`,
  );
}
function replay() {
  closeBox();
  logs[idx] = fresh();
  enter(idx);
}
function notes() {
  const h = Object.entries(state().notes)
    .map(([k, v]) => `<div class="record"><b>${k}</b>${v}</div>`)
    .join("");
  modal(
    "Chambre " + num(idx) + " · observations",
    (h || "<p>Aucune observation recueillie pour le moment.</p>") +
      '<div class="row">' +
      btn("Retour au lit", "close") +
      btn("Rejouer cette chambre", "confirm") +
      "</div>",
  );
}
function help() {
  modal(
    "Une garde à ton rythme",
    `<p>Entre dans la chambre de ton choix. Clique sur le patient, puis sur un instrument et sur le site à examiner. En séance, explique ton geste à voix haute. En solo, demande au professeur de discuter ta décision.</p><p>Depuis le couloir, sélectionne la radio, le cardiopédiatre ou le professeur, puis la chambre. Les observations restent disponibles tant que la page est ouverte. « Observations » permet aussi de rejouer une chambre.</p><p><b>Clavier</b> · Tabulation et Entrée pour agir, Échap pour revenir, touches 1 à 6 dans le service. Pour garder le jeu hors connexion, télécharge le fichier HTML et ouvre-le dans un navigateur.</p><p class="meta">Simulation pour la formation des internes. Aucun enregistrement de voix ou de données personnelles. Cet outil n’est pas destiné à guider la prise en charge d’un patient.</p><div class="actions">${btn("Sources et crédits", "refs")}${btn("Télécharger le jeu", "download")}</div>`,
  );
}
function refs() {
  const links = [
    [
      "Un cœur à la carte",
      "https://github.com/PaulPadovani/un-coeur-a-la-carte",
    ],
    [
      "ECG interactif · module Arythmies",
      "https://github.com/PaulPadovani/ecg-interactif/blob/main/js/arythmies.js",
    ],
    ["Garde bleue", "https://github.com/PaulPadovani/garde-bleue"],
    [
      "Réanimation néonatale · ERC / RCUK 2025",
      "https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/newborn-resuscitation-and-support-transition-infants-birth",
    ],
    [
      "Transposition des gros vaisseaux · EACTS / AEPC",
      "https://academic.oup.com/ejcts/article/51/1/e1/2895977",
    ],
    [
      "Coarctation néonatale · Pediatrics",
      "https://publications.aap.org/pediatrics/article/155/2/e2024067434/200580/Advances-in-the-Treatment-of-Neonatal-Coarctation",
    ],
    [
      "Alprostadil et apnée · DailyMed",
      "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=dea460fa-d05e-4191-8461-f185a711ad89",
    ],
    [
      "Arythmies pédiatriques · RCUK 2025",
      "https://www.resus.org.uk/sites/default/files/2026-02/RCUK%20Paediatric%20emergency%20algorithms%20and%20resources%20Feb%2026%20V6.pdf#page=10",
    ],
    [
      "Striadyne · fiche du médicament",
      "https://base-donnees-publique.medicaments.gouv.fr/medicament/69575804/extrait",
    ],
    [
      "Myocardite de l’enfant · AHA",
      "https://professional.heart.org/en/science-news/diagnosis-and-management-of-myocarditis-in-children/top-things-to-know",
    ],
    [
      "Malaises cyanogènes · Royal Children’s Hospital",
      "https://www.rch.org.au/clinicalguide/guideline_index/Cyanotic_Episodes_in_Congenital_Heart_Disease/",
    ],
    [
      "Bloc de branche droit après réparation du Fallot",
      "https://pubmed.ncbi.nlm.nih.gov/436216/",
    ],
    [
      "Remodelage néonatal et coarctation",
      "https://pubmed.ncbi.nlm.nih.gov/31909552/",
    ],
    [
      "Monoxyde d’azote et hypertension veineuse pulmonaire",
      "https://pubmed.ncbi.nlm.nih.gov/23064842/",
    ],
    ["Coumel chez l’enfant", "https://pubmed.ncbi.nlm.nih.gov/24769425/"],
    [
      "Couplage ventriculo-artériel",
      "https://pubmed.ncbi.nlm.nih.gov/9201112/",
    ],
    ["ALCAPA · ECG du nourrisson", "https://pubmed.ncbi.nlm.nih.gov/23242106/"],
    ["ALCAPA · échocardiographie", "https://pubmed.ncbi.nlm.nih.gov/20191988/"],
  ];
  modal(
    "Sources et crédits",
    `<p><b>Dr Paul Padovani · Cardiologie pédiatrique et congénitale</b></p><p>Les six prénoms sont fictifs. Situations adaptées du Cours Sandwich et du prototype Garde libre. Âges, valeurs et évolutions sont scénarisés. Les examens marqués « simulé » ne sont pas des données cliniques originales.</p><p>Les clichés sont des documents cliniques de référence. Les radiographies de Lee reproduisent le panneau A de chaque figure originale. Le cliché de Kim illustre la congestion associée à un myxome de l’oreillette gauche chez un adolescent. Les figures sous licence BY-NC sont réservées aux usages non commerciaux.</p>${radios.map((r, i) => '<p class="source">Chambre ' + num(i) + " · " + creditRadio(i) + "</p>").join("")}<p>Chambre 06 · ECG initial de la diapo 27 du cours, avec autorisation.</p><p>Tracés simulés et animations pédagogiques. Séquences de réentrée, Coumel et tachycardie atriale adaptées d’ECG interactif. Les schémas sont qualitatifs. Les conduites illustrées sont propres à ces cas et ne remplacent ni les protocoles locaux ni l’avis d’une équipe spécialisée.</p><h3>Projets et références</h3>${links.map(([l, u]) => '<a class="file" rel="noopener" target="_blank" href="' + u + '">' + l + "</a>").join("")}`,
  );
  document.querySelector("#body").prepend(
    document.querySelector("#licence-code").content.cloneNode(true),
  );
}
function action(a, v) {
  const s = state();
  switch (a) {
    case "enter":
      return enter(+v);
    case "carry":
      return hall(carry === v ? "" : v);
    case "map":
      return hall();
    case "undo":
      resetTool();
      return welcome();
    case "patient":
      resetTool();
      return result(
        cas().voix,
        "« " + cas().plainte + " »",
        btn("Examiner", "exam") + btn("Appeler", "call", "", "primary"),
      );
    case "exam":
      return exam();
    case "inspect":
      resetTool();
      return result(
        "Examen au lit",
        (s.suite && suite[idx]?.aspect) || cas().aspect,
        btn("Palper les pouls", "pulse") +
          (idx === 0 ? btn("Ventilation", "vent") : "") +
          btn("Appeler", "call", "", "primary"),
      );
    case "pulse":
      resetTool();
      return result(
        "Palpation des pouls",
        cas().pouls,
        btn("Aspect et perfusion", "inspect") +
          btn("Appeler", "call", "", "primary"),
      );
    case "tool":
      return selectTool(v);
    case "site":
      return site(+v);
    case "listen":
      closeBox();
      return selectTool("aus");
    case "scope":
      return scope();
    case "nurse":
      return nurse();
    case "vent":
      return vent();
    case "blend":
      return blend();
    case "o2":
      s.o2 = +v;
      note("Mélangeur", "FiO₂ délivrée à " + v + " %.");
      resetTool();
      welcome();
      return scope();
    case "call":
      return modal(
        "Appel depuis la chambre",
        `<p class="lead">Qui veux-tu appeler ?</p><div class="actions">${btn("Cardiopédiatre et écho", "cardio", "", "primary")}${btn("Réanimation", "rea")}${btn("Infirmière", "nurse")}</div>`,
      );
    case "cardio":
      return callCardio();
    case "echo":
      return echo();
    case "rea":
      s.team = true;
      note("Réanimation", "Renfort demandé immédiatement.");
      return modal(
        "Réanimation",
        `<p class="quote">« On arrive. Dis-moi ce qui t’inquiète le plus et ce que vous avez déjà fait. »</p><div class="actions">${btn("Cardiopédiatre", "cardio")}${btn("Infirmière", "nurse")}${btn("Scope", "scope")}</div>`,
      );
    case "watch":
      return modal(
        "Surveillance",
        `<p class="quote">« Si Jules s’arrête de respirer, de quoi aura-t-on besoin tout de suite ? »</p>${reveal("Discuter avec l’infirmière", cas().plus)}${btn("Reprendre la discussion", "nurse")}`,
      );
    case "pge":
      s.pge = true;
      note("Équipe", "Soutien ductal discuté.");
      return modal(
        "Discussion avec l’équipe",
        `<p class="quote">« Si l’on maintient le canal ouvert par PGE1, quel territoire veut-on perfuser ? Et si le bébé fait une apnée ? »</p>${reveal("Préparer la surveillance", cas().plus)}<div class="actions">${btn("Appeler le cardiopédiatre", "cardio")}${btn("Retour au lit", "close")}</div>`,
      );
    case "stri":
      return modal(
        "Réduction surveillée",
        `<p>Le bébé est encore réactif. L’équipe spécialisée est présente, avec surveillance ECG continue, accès veineux et moyens de réanimation disponibles.</p><p class="quote">« J’enregistre en continu. Tu surveilles les P avec moi, même si les QRS s’arrêtent ? »</p><div class="actions">${btn("Simuler la Striadyne", "reduce", "", "primary")}${btn("Réévaluer", "scope")}</div><p class="source">Striadyne (triphosadénine) dans ce scénario hospitalier. Cette séquence ne constitue pas un algorithme général de traitement.</p>`,
      );
    case "reduce":
      s.suite = true;
      s.team = true;
      note(
        "Réduction",
        "Striadyne simulée sous surveillance. Séquence ECG disponible.",
      );
      resetTool();
      dialogue(
        "Infirmière",
        "Le cœur de Sami a ralenti. Tu viens voir comment il va ?",
        btn("Réévaluer", "scope") + btn("Revoir la séquence", "film", "voie"),
      );
      return film();
    case "compare":
      return ouvrirECG(v === "exemple");
    case "film":
      return film(v || "voie");
    case "fall":
      s.suite = true;
      s.team = true;
      note(
        "Pendant le malaise",
        "Appel à l’aide, apaisement, position genoux-thorax et oxygène avec l’équipe.",
      );
      closeBox();
      resetTool();
      return dialogue(
        "Infirmière",
        "Les renforts arrivent. Zoé se calme. Tu veux réécouter son cœur et reprendre sa saturation ?",
        btn("Réausculter", "listen") + btn("Scope", "scope"),
      );
    case "prof":
      return prof();
    case "lab":
      return lab();
    case "slides":
      return modal(
        "Pause pour le diaporama",
        '<p class="lead">« ' +
          questionAuLit() +
          " »</p><p>Tu peux basculer vers ton diaporama avec ⌘ Tab ou Alt Tab. La chambre restera ouverte.</p>" +
          btn("Reprendre au tableau", "prof"),
      );
    case "notes":
      return notes();
    case "confirm":
      return modal(
        "Rejouer la chambre " + num(idx) + " ?",
        `<p>Seules les observations de cette chambre seront effacées.</p><div class="actions">${btn("Annuler", "notes")}${btn("Rejouer", "replay")}</div>`,
      );
    case "replay":
      return replay();
    case "zoom":
      return document.querySelector(".media")?.classList.toggle("zoom");
    case "close":
      return closeBox();
    case "help":
      return help();
    case "refs":
      return refs();
    case "full":
      if (document.fullscreenElement) document.exitFullscreen();
      else if (document.documentElement.requestFullscreen)
        document.documentElement.requestFullscreen().catch(() => {});
      else modal("Plein écran", "Utilise le mode plein écran du navigateur.");
      return;
    case "download": {
      let link = document.createElement("a");
      link.download = "La-main-sur-le-coeur.html";
      const file = URL.createObjectURL(
        new Blob([original], { type: "text/html;charset=utf-8" }),
      );
      link.href = file;
      setTimeout(() => URL.revokeObjectURL(file), 30000);
      document.body.append(link);
      link.click();
      link.remove();
      return;
    }
  }
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-a]");
  if (b) action(b.dataset.a, b.dataset.v);
});
document.addEventListener("keydown", (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || $("modal").open) return;
  if (e.key === "Escape" && idx >= 0) {
    e.preventDefault();
    if (tool) action("undo");
    else hall();
  } else if (idx < 0 && /^[1-6]$/.test(e.key)) enter(+e.key - 1);
});
$("modal").addEventListener("click", (e) => {
  if (e.target === $("modal")) {
    const b = e.target.getBoundingClientRect();
    if (
      e.clientX < b.left ||
      e.clientX > b.right ||
      e.clientY < b.top ||
      e.clientY > b.bottom
    )
      closeBox();
  }
});
const original = "<!doctype html>" + document.documentElement.outerHTML;
hall();
