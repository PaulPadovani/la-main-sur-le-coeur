// ECG de synthèse. Temps en ms, tensions en mV, axes du papier en mm.
// Événements adaptés de PaulPadovani/ecg-interactif, js/arythmies.js.
const deriv = [
  "I",
  "II",
  "III",
  "aVR",
  "aVL",
  "aVF",
  "V1",
  "V2",
  "V3",
  "V4",
  "V5",
  "V6",
];
function chronologie(mode, fc, duree = 10000) {
  const atr = [],
    vent = [],
    a = (t, k = 1) => atr.push([t, k]),
    v = (t) => vent.push(t);
  const sinus = (t, pr = 104) => {
    a(t);
    v(t + pr);
  };
  if (mode === "coumel") {
    let c = 40;
    while (c < 2700) {
      v(c);
      a(c + 222, -1.45);
      c += 360;
    }
    const s = c - 360 + 222 + 820;
    sinus(s, 130);
    sinus(s + 680, 130);
    c = s + 810;
    a(c + 222, -1.45);
    for (c += 360; c < duree + 220; c += 360) {
      v(c);
      a(c + 222, -1.45);
    }
  } else if (mode === "atriale") {
    let n = 0;
    for (let t = -290; t < duree + 200; t += 340) {
      a(t, 0.98);
      if (t > 2500 && t < 4700) continue;
      if (t >= 4700 && t < 6100 && n++ % 2) continue;
      v(t + 116);
    }
  } else if (mode === "voie" || mode === "tsv") {
    let t = 30;
    for (; t < (mode === "voie" ? 2700 : duree + 250); t += 270) {
      v(t);
      a(t + 94, -1.1);
    }
    if (mode === "voie")
      for (let p = t - 270 + 94 + 850; p < duree + 200; p += 60000 / 136)
        sinus(p);
  } else {
    const rr = 60000 / fc;
    for (let n = -2; n < duree / rr + 2; n++)
      sinus(66 + n * rr + Math.sin(n * 0.61) * 3, idx === 3 ? 126 : 101);
  }
  return { atr, vent };
}
const gauss = (x, w) => Math.exp(-0.5 * (x / w) ** 2);
// Paramètres pédagogiques des complexes, en mV. Dans chaque table, DI et
// DII sont suivies des six précordiales. Les autres axes sont dérivés.
const morphologies = {
  transition: {
    r: [0.28, 0.84, 1.04, 1.24, 1.14, 0.91, 0.72, 0.56],
    s: [0.55, 0.14, 0.29, 0.45, 0.6, 0.69, 0.65, 0.51],
    t: [0.11, 0.16, 0.17, 0.22, 0.21, 0.23, 0.22, 0.21],
  },
  nouveauNe: {
    r: [0.29, 0.88, 0.93, 1.07, 1.06, 1.02, 0.91, 0.82],
    s: [0.42, 0.09, 0.38, 0.52, 0.62, 0.56, 0.47, 0.35],
    t: [0.12, 0.19, -0.21, -0.15, 0.06, 0.22, 0.24, 0.21],
  },
  nourrisson: {
    r: [0.38, 0.86, 0.72, 0.82, 0.96, 1.05, 1.14, 1.04],
    s: [0.24, 0.11, 0.44, 0.69, 0.73, 0.6, 0.39, 0.26],
    t: [0.14, 0.19, -0.16, -0.1, 0.07, 0.24, 0.28, 0.21],
  },
  pompe: {
    r: [0.45, 0.64, 0.12, 0.27, 0.39, 0.62, 0.76, 0.61],
    s: [0.09, 0.12, 0.75, 0.81, 0.65, 0.4, 0.19, 0.09],
    t: [-0.09, 0.02, -0.1, -0.05, -0.04, -0.11, -0.16, -0.13],
    qrs: 1.26,
  },
  fallot: {
    r: [0.17, 0.71, 1.71, 1.48, 0.93, 0.74, 0.57, 0.45],
    s: [0.85, 0.13, 0.09, 0.31, 0.51, 0.73, 1.08, 1.14],
    t: [0.08, 0.14, 0.25, 0.19, 0.09, 0.11, 0.16, 0.16],
    qrs: 1.05,
  },
  hvg: {
    r: [1.49, 1.04, 0.2, 0.39, 0.78, 1.79, 3.38, 2.95],
    s: [0.07, 0.15, 2.22, 2.64, 1.96, 0.79, 0.19, 0.08],
    t: [-0.23, 0.11, 0.18, 0.35, 0.32, 0.06, -0.44, -0.38],
    qrs: 1.34,
  },
  bbd: {
    r: [0.77, 0.92, 0.35, 0.56, 0.72, 0.96, 1.23, 1.08],
    s: [0.15, 0.16, 0.64, 0.54, 0.35, 0.19, 0.14, 0.12],
    t: [0.16, 0.19, -0.32, -0.29, -0.16, 0.11, 0.23, 0.22],
    late: [-0.55, -0.24, 1.12, 0.86, 0.49, 0.08, -0.42, -0.57],
    qrs: 1.22,
  },
};
const profECG = () =>
  ["transition", "nouveauNe", "nourrisson", "pompe", "fallot", "nourrisson"][
    idx
  ];
function tension(table, l) {
  const [a, b] = table;
  return l < 6
    ? [a, b, b - a, -(a + b) / 2, a - b / 2, b - a / 2][l]
    : table[l - 4];
}
function trace(
  events,
  lead,
  from,
  to,
  scale,
  unit,
  x0,
  y0,
  step = 2,
  profile = profECG(),
) {
  const m = morphologies[profile],
    stretch = m.qrs || 1;
  const rr =
    events.vent.length > 1
      ? events.vent[1] - events.vent[0]
      : 60000 / current()[0];
  const pAmp = tension(
    [0.077, 0.15, 0.067, 0.088, 0.109, 0.115, 0.106, 0.08],
    lead,
  );
  const rAmp = tension(m.r, lead),
    sAmp = tension(m.s, lead),
    tAmp = tension(m.t, lead);
  const late = m.late ? tension(m.late, lead) : 0;
  const qAmp = tension(
    profile === "hvg"
      ? [0.13, 0.09, 0, 0, 0, 0.03, 0.17, 0.15]
      : [0.049, 0.064, 0, 0, 0, 0.015, 0.05, 0.052],
    lead,
  );
  const strain =
    profile === "hvg"
      ? tension([0.096, 0.01, 0, 0, 0, 0.06, 0.17, 0.15], lead)
      : profile === "pompe"
        ? tension([0.046, 0.034, 0.01, 0.025, 0.04, 0.05, 0.07, 0.06], lead)
        : 0;
  const tCentre = Math.min(275, 0.32 * rr + 31) + (profile === "bbd" ? 18 : 0);
  const P = events.atr.filter(([t]) => t > from - 95 && t < to + 95),
    Q = events.vent.filter((t) => t > from - 480 && t < to + 95);
  let d = "",
    ip = 0,
    iq = 0;
  for (let t = from; t <= to; t += step) {
    let y =
      0.006 * Math.sin(t * 0.012 + lead) +
      0.008 * Math.sin(t * 0.003) +
      0.002 * Math.sin(t * 0.21 + lead);
    while (ip < P.length && P[ip][0] < t - 90) ip++;
    while (iq < Q.length && Q[iq] < t - 480) iq++;
    for (let n = ip; n < P.length && P[n][0] < t + 90; n++) {
      const u = t - P[n][0],
        retro = P[n][1] < 0;
      const amp = retro && lead === 6 ? -0.1 : pAmp;
      y +=
        amp *
        P[n][1] *
        (0.77 * gauss(u + 5, 11 * stretch) + 0.42 * gauss(u - 10, 9 * stretch));
      if (lead === 6 && !retro) y -= 0.058 * gauss(u - 20, 8);
    }
    for (let n = iq; n < Q.length && Q[n] < t + 65; n++) {
      const u = t - Q[n],
        z = u / stretch;
      y +=
        -qAmp * gauss(z + 13, 4.4) +
        rAmp * gauss(z, z < 0 ? 5.8 : 5.1) -
        sAmp * gauss(z - 16, z < 16 ? 5.7 : 7);
      if (m.late) y += late * gauss(u - 63, u < 63 ? 15.7 : 18.2);
      const tp = u - tCentre;
      y +=
        tAmp *
        gauss(
          tp,
          tp < 0 ? Math.min(56, 0.095 * rr + 6) : Math.min(39, 0.065 * rr + 4),
        );
      if (strain) y -= strain * gauss(u - 0.54 * tCentre, 0.23 * tCentre);
    }
    d +=
      (d ? "L" : "M") +
      (x0 + (t - from) * scale).toFixed(2) +
      " " +
      (y0 - y * unit).toFixed(2);
  }
  return d;
}
function grille(w, h, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" aria-label="Tracé ECG simulé sur papier millimétré" viewBox="0 0 ${w} ${h}" role="img"><defs><pattern id="mm" width="1" height="1" patternUnits="userSpaceOnUse"><path d="M1 0H0V1" fill="none" stroke="#f3b4b1" stroke-width=".11"/></pattern><pattern id="cm" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="url(#mm)"/><path d="M5 0H0V5" fill="none" stroke="#e48386" stroke-width=".19"/></pattern></defs><rect width="100%" height="100%" fill="#fffcf9"/><rect width="100%" height="100%" fill="url(#cm)"/><g stroke="#162335" stroke-width=".23" stroke-linejoin="round" fill="none">${body}</g></svg>`;
}
const txtECG = (x, y, s, size = 3) =>
  `<text x="${x}" y="${y}" font-family="monospace" font-size="${size}" stroke="none" fill="#192534">${s}</text>`;
const comparaisons = {
  1: {
    mode: "hvg",
    fc: 86,
    age: "Coarctation chez un enfant de 10 ans",
    titre: "Comparer à 10 ans",
    texte:
      "V1–V2 portent des S profondes, V5–V6 des R amples. Les anomalies de repolarisation latérales renforcent ici l’hypothèse de surcharge gauche. On interprète les voltages selon l’âge et on confronte à la masse du VG à l’écho. Chez Jules, l’ECG à J11 peut garder une prédominance droite malgré un obstacle serré.",
  },
  4: {
    mode: "bbd",
    fc: 96,
    age: "Autre enfant, 8 ans, après réparation de Fallot",
    titre: "Après réparation · 8 ans",
    texte:
      "Compare la durée des QRS. Le complexe en V1 comporte une déflexion terminale positive R′ après la S. En DI et V6, l’onde S terminale est large. L’activation tardive du VD donne ici un bloc de branche droit complet. Cet aspect est fréquent après réparation. Chez Zoé avant chirurgie, la grande onde R en V1 est précoce et le QRS reste fin.",
  },
};
function douze(second = false) {
  const exemple = second ? comparaisons[idx] : null;
  const fc = exemple?.fc || current()[0],
    profil = exemple?.mode || profECG();
  const events = chronologie(idx === 2 && !state().suite ? "tsv" : "sinus", fc);
  if (second) events.atr = events.vent.map((t) => [t - 142, 1]);
  const gain = profil === "hvg" || profil === "fallot" ? 5 : 10;
  let g = txtECG(
    4,
    5,
    `12 dérivations    25 mm/s    Membres 10 mm/mV    V1–V6 ${gain} mm/mV    ${fc} /min`,
    3.2,
  );
  for (let j = 0; j < 4; j++) {
    const y = 26 + j * 36;
    g += `<path d="M2 ${y}h2v-10h5v10h2"/>`;
    for (let k = 0; k < (j === 3 ? 1 : 4); k++) {
      const l = j === 3 ? 1 : k * 3 + j,
        t = k * 2500,
        x = 12 + k * 62.5;
      g += `<path d="${trace(events, l, t, j === 3 ? 10000 : t + 2500, 0.025, l >= 6 ? gain : 10, x, y, 1, profil)}"/>`;
      if (k) g += `<path stroke-dasharray="1 1" d="M${x} ${y - 4}v8"/>`;
      g += txtECG(x + 1, y - 14, deriv[l], 3.2);
    }
  }
  return grille(265, 151, g);
}
function visor(content, cls = "") {
  return `<div class="media ${cls}" data-a="zoom" title="Agrandir ou réduire">${content}</div><div class="actions">${btn("Agrandir / réduire", "zoom")}<span class="meta">Fais défiler le document pour voir les détails.</span></div>`;
}
function film(mode = "voie") {
  const events = chronologie(mode, 222, 9000),
    notes = {
      voie: "La réentrée s’interrompt. Après la pause, les ondes P sinusales précèdent les QRS fins. Ici, pas de préexcitation manifeste. La voie de retour peut être cachée.",
      coumel:
        "Les ondes P′ négatives sont tardives. Le circuit s’interrompt, deux battements sinusaux apparaissent, puis la réentrée redémarre. Cette forme incessante peut altérer la fonction du VG.",
      atriale:
        "Dans cet exemple, les ondes P′ se poursuivent pendant le bloc AV transitoire, même sans QRS. Le foyer atrial reste actif. Certaines tachycardies focales peuvent toutefois s’interrompre.",
    };
  let g = "";
  for (let i = 0; i < 3; i++) {
    const t = i * 3000,
      y = i * 31 + 20;
    g += txtECG(
      3,
      y - 14,
      ["Avant · 0–3 s", "Blocage nodal · 3–6 s", "Après · 6–9 s"][i],
      2.65,
    );
    g += `<path d="${trace(events, 1, t, t + 3000, 0.05, 10, 5, y, 1)}"/>`;
    if (!i)
      g +=
        `<path stroke="#b14026" d="M130 4v5m-1-1 1 1 1-1"/>` +
        txtECG(107, 5, "Injection", 2.4);
  }
  modal(
    "DII · Blocage nodal",
    `<div class="row">${[
      ["voie", "Nourrisson"],
      ["coumel", "Coumel"],
      ["atriale", "Foyer atrial"],
    ]
      .map(([n, l]) => btn(l, "film", n, n === mode ? "on" : ""))
      .join("")}</div>
 <p class="meta">Simulation • 50 mm/s · 10 mm/mV · Trois bandes consécutives du même enregistrement.</p>${visor(grille(160, 94, g), "paper")}${reveal("Discuter les ondes P et les QRS", notes[mode])}<p class="source">Chronologies adaptées d’ECG interactif, module Arythmies. La fréquence sinusale du nourrisson a été adaptée à cette vignette.</p>`,
    true,
  );
}
function ouvrirECG(second = false) {
  const real = idx === 5,
    other = comparaisons[idx];
  const interp = second
    ? other.texte
    : (state().suite && suite[idx]?.ecg) || cas().ecg;
  if (!second)
    note(
      "ECG",
      real
        ? "Document initial disponible."
        : "Tracé enregistré à " + current()[0] + "/min.",
    );
  const tabs = other
    ? `<div class="row">${btn(cas().nom + " · " + cas().age, "compare", "patient", !second ? "on" : "")}${btn(other.titre, "compare", "exemple", second ? "on" : "")}</div>`
    : "";
  const origine = real
    ? "Document clinique du cours, diapo 27. Le tracé a été enregistré avant le déchocage."
    : second
      ? other.age + " · ECG comparatif simulé."
      : "ECG simulé · Vérifie la vitesse et le gain de chaque groupe de dérivations.";
  const doc = real
    ? '<img alt="ECG initial, douze dérivations" src="' +
      IMG["ecg-initial.png"] +
      '">'
    : douze(second);
  modal(
    second
      ? "ECG de comparaison"
      : real
        ? "ECG initial · avant le déchocage"
        : "ECG · 12 dérivations",
    `${tabs}<p class="meta">${origine}</p>${visor(doc, "paper")}${reveal("Discuter le tracé", interp)}${idx === 2 && state().suite ? btn("Revoir la séquence sous Striadyne", "film", "voie", "primary") : ""}`,
    true,
  );
}
const radios = [
  [
    "thorax-01.png",
    "Cliché néonatal de référence.",
    "J. Y. Lee, 2010 · Fig. 4A",
    "https://doi.org/10.3345/kjp.2010.53.6.669",
    "by-nc/3.0",
  ],
  [
    "thorax-neonatal.jpg",
    "Cliché de référence à 6 jours de vie. Jules a 11 jours.",
    "Cerevisae, 2023 · Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File:Normal_neonatal_chest_x-ray.jpg",
    "by-sa/4.0",
  ],
  [
    "thorax-03.jpg",
    "Cliché de référence à 2 mois. La flèche de la publication repère le thymus.",
    "S. Manchanda et coll., 2017 · Fig. 2",
    "https://doi.org/10.5409/wjcp.v6.i1.10",
    "by-nc/4.0",
  ],
  [
    "thorax-04.jpg",
    "Cliché comparatif de congestion à 14 ans. Le cas publié avait une autre cause cardiaque.",
    "B.-K. Kim et coll., 2011 · Fig. 1",
    "https://doi.org/10.4250/jcu.2011.19.4.221",
    "by-nc/3.0",
  ],
  [
    "thorax-05.png",
    "Cliché néonatal de référence, consultable dès l’arrivée. La prise en charge du malaise se fait au lit.",
    "J. Y. Lee, 2010 · Fig. 1A",
    "https://doi.org/10.3345/kjp.2010.53.6.669",
    "by-nc/3.0",
  ],
  [
    "thorax-nourrisson.png",
    "Radiographie clinique du nourrisson de la vignette.",
    "P. Padovani · Cours Sandwich, diapo 23 · diffusion autorisée",
    "",
    "",
  ],
];
function creditRadio(i) {
  const [, , author, href, license] = radios[i];
  if (!href) return author;
  return `<a href="${href}" rel="noopener" target="_blank">${author}</a> · <a href="https://creativecommons.org/licenses/${license}/" rel="noopener" target="_blank">CC ${license.toUpperCase().replace("/", " ")}</a>`;
}
function radio() {
  const [img, caption] = radios[idx];
  note("Radio de thorax", "Cliché de face et compte rendu disponibles.");
  modal(
    "Thorax de face",
    `<p class="source">${caption} ${creditRadio(idx)}</p>${visor('<img class="chest" alt="Radiographie du thorax de face" src="' + IMG[img] + '">')}${reveal("Lire le compte rendu", cas().rx)}`,
    true,
  );
}
function scope() {
  const [fc, fr, sat] = current(),
    ev = chronologie(idx === 2 && !state().suite ? "tsv" : "sinus", fc, 4000);
  const colors = ["#73fa9a", "#64d8ff", "#ffe38b"];
  let h = "";
  [
    [fc, "FC · /min"],
    [sat, "SpO₂ · %"],
    [fr, idx === 0 ? "FR assistée · /min" : "FR · /min"],
  ].forEach(([n, l], i) => {
    let d = "";
    const beats =
      i === 2
        ? Math.max(1, Math.round(fr / 15))
        : Math.max(1, Math.round(fc / 15));
    if (!i) d = trace(ev, 1, 0, 4000, 0.15, 45, 0, 60);
    else
      for (let j = 0; j <= 600; j++) {
        let t = ((j * beats) / 600) % 1;
        let u =
          i === 1
            ? (1 - Math.exp(-t * 18)) * Math.exp(-4 * t) +
              0.06 * gauss(t - 0.45, 0.045)
            : 0.45 - 0.4 * Math.cos(2 * Math.PI * t);
        d +=
          (j ? "L" : "M") + j + " " + (77 - (i === 1 ? 78 : 60) * u).toFixed(1);
      }
    h += `<div class="wave"><svg viewBox="0 0 1200 100" aria-hidden="true"><path d="${d}" fill="none" stroke="${colors[i]}" stroke-width="1.8"/><path d="${d}" transform="translate(600)" fill="none" stroke="${colors[i]}" stroke-width="1.8"/></svg></div><div style="color:${colors[i]}">${l}<b>${n}</b></div>`;
  });
  note(
    "Scope",
    `FC ${fc}/min · FR ${fr}/min · SpO₂ ${sat} %${idx === 0 ? " sous FiO₂ " + state().o2 + " %" : ""}`,
  );
  modal(
    "Scope · chambre " + num(idx),
    `<div class="readout">${h}</div><p class="source">Simulation de monitorage · SpO₂ à la main droite. ${idx === 0 ? "FiO₂ " + state().o2 + " % · assistance ventilatoire en cours." : ""} Courbes illustratives, sans mesure diagnostique des intervalles.</p>`,
  );
}
