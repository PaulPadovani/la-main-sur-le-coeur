// Modèles qualitatifs pour la discussion, sans estimation individuelle.
const azur = "#1767c7",
  rouge = "#d1433c",
  violet = "#784b9b",
  encre = "#163758",
  vert = "#0d7b78";
const label = (x, y, s, a = "middle") =>
  `<text x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
const route = (d, c, w = 8) =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const flux = (d, c, w = 12) =>
  route(d, c, w) +
  `<path class="flow" d="${d}" fill="none" stroke="white" opacity=".92" stroke-width="${Math.max(1, w * 0.26)}"/>`;
const node = (x, y, s, c, w = 100) =>
  `<rect x="${x - w / 2}" y="${y - 18}" width="${w}" height="36" rx="9" stroke="${c}" stroke-width="2.5" fill="#fff"/>` +
  label(x, y + 5, s);
const plate = (h, alt) =>
  `<div class="plate"><svg role="img" aria-label="${alt}" viewBox="0 0 640 262">${h}</svg></div>`;
function slider(id, nom, start = 50, min = 0, max = 100, step = 5) {
  return `<label>${nom}<input type="range" min="${min}" max="${max}" step="${step}" value="${start}" id="${id}" data-sim><output id="${id}Val"></output></label>`;
}
// Le professeur s’appuie sur les observations déjà recueillies et laisse l’interne répondre.
const enseignements = [
  {
    ouverture:
      "Tu viens d’arriver auprès de Mila. Comment vérifies-tu que l’oxygène atteint ses alvéoles ? Et comment sauras-tu s’il atteint l’aorte ?",
    indice:
      "Tu as vérifié la ventilation. Qu’est-ce qui a changé entre 60 et 100 % de FiO₂ ? Si le sang se charge en oxygène dans le poumon, où peut-il repartir ?",
    preuve:
      "Avant de regarder les chiffres, suis une goutte de sang depuis une veine pulmonaire. Dans quelle artère arrive-t-elle ? Où peut-elle rejoindre le circuit qui va au cerveau ?",
    prediction:
      "Imaginons qu’on élargisse seulement le passage entre les oreillettes. Dans quel sens doit passer le sang oxygéné pour que la saturation systémique monte ?",
    lignes: [
      [
        "Pourquoi la FiO₂ seule ne suffit-elle pas ?",
        "Chez Mila, sous assistance efficace, la saturation à la main passe de 63 à 65 %. En transposition, le sang veineux systémique suit OD → VD → aorte. Le retour pulmonaire suit OG → VG → artère pulmonaire. Augmenter l’oxygène alvéolaire modifie peu le contenu en O₂ du circuit systémique si le sang oxygéné reste en grande partie dans l’autre circuit.",
      ],
      [
        "À l’écho, quelle image changerait ta décision ?",
        "Identifier les connexions ventriculo-artérielles, puis apprécier la mobilité du septum interatrial, la taille effective du passage et le sens des flux au Doppler. Examiner aussi le canal, une éventuelle CIV, le retour veineux pulmonaire et la fonction des ventricules. Ici, l’hypoxémie profonde et le passage atrial restrictif imposent de mobiliser immédiatement le centre capable de réaliser une septostomie de Rashkind.",
      ],
      [
        "Pourquoi le canal ouvert peut-il ne pas suffire ?",
        "Un flux aorte → artère pulmonaire peut augmenter le débit pulmonaire et le retour à l’OG. Si la sortie de l’OG vers l’OD est très restrictive, la pression veineuse pulmonaire peut monter et la congestion s’aggraver. La PGE1 peut aider en maintenant le canal pendant l’organisation de la septostomie. Dans l’atrésie pulmonaire à septum intact sans flux antérograde efficace, le canal assure directement l’apport sanguin pulmonaire.",
      ],
      [
        "Et si c’était une HTAP persistante ou un retour veineux anormal ?",
        "Deux points d’écart main–pied discriminent peu. En HTAP persistante, un shunt surtout atrial peut laisser les deux sites également désaturés. Rechercher la direction des shunts, la configuration septale et les pressions droites. Vérifier la connexion de chaque veine pulmonaire et rechercher une obstruction. Une aggravation sous NO inhalé peut traduire une hypertension veineuse pulmonaire, notamment en cas d’obstacle au retour ou de dysfonction gauche. Cet indice reste peu spécifique.",
      ],
    ],
  },
  {
    ouverture:
      "Chez Jules, quel signe irais-tu chercher aux jambes avant de te laisser rassurer par sa couleur ?",
    indice:
      "Les pouls sont nets aux bras et faibles aux jambes. Entre quelles branches de l’aorte chercherais-tu l’obstacle ?",
    preuve:
      "L’isthme est serré et le canal se ferme. Remonte depuis les reins jusqu’au cœur. Par quelle autre voie le sang pouvait-il leur parvenir hier ?",
    prediction:
      "Garde le remplissage et la contractilité constants. Augmente la postcharge. Où va se déplacer le point de fin de systole ? Que devient la largeur de la boucle ?",
    lignes: [
      [
        "Relier le pouls, la pression et le canal",
        "L’écart systolique bras–mollet est ici de 17 mmHg. C’est un indice à rapprocher des pouls et de la perfusion. Quand le canal permet un flux artère pulmonaire → aorte descendante, le VD peut contribuer à la perfusion sous-isthmique. Sa fermeture démasque la dépendance au passage par l’isthme. En bas débit, même un obstacle critique peut générer un petit gradient.",
      ],
      [
        "Lire la boucle dans le sens du cycle",
        "En bas à droite, le VG termine son remplissage au volume télédiastolique (VTD). La pression monte à volume constant, puis l’éjection se fait vers la gauche du graphique. En haut à gauche, il reste le volume télésystolique (VTS). La largeur, VTD − VTS, donne le volume d’éjection systolique (VES). L’aire de la boucle représente le travail externe par battement.",
      ],
      [
        "Distinguer trois façons de modifier le VES",
        "À précharge et contractilité fixées, une hausse de postcharge augmente la pression télésystolique et le VTS. Le VES baisse. À charge artérielle donnée, une hausse de contractilité augmente la pente de la relation pression-volume télésystolique et réduit le VTS. Une hausse de précharge déplace le bord droit vers un VTD plus grand. Chez un VG défaillant, elle peut surtout augmenter les pressions de remplissage et la congestion.",
      ],
      [
        "Avant la perfusion, que faut-il avoir anticipé ?",
        "Avec la cardiopédiatrie et la réanimation, discuter la PGE1 pour soutenir la perfusion distale et organiser le transfert. Avant de commencer, désigner qui surveille la respiration et qui peut ventiler immédiatement en cas d’apnée. Réévaluer pouls, perfusion, diurèse et fonction du VG.",
      ],
    ],
  },
  {
    ouverture:
      "Sami a six semaines. Quelle information te ferait interrompre la lecture de l’ECG pour agir immédiatement ?",
    indice:
      "À 222 par minute, combien de temps reste-t-il pour un cycle entier ? Si la fréquence double, jusqu’où le volume éjecté peut-il baisser avant que le débit diminue ?",
    preuve:
      "Regarde la dernière onde P avant la pause, puis cherche la première P qui revient. Les oreillettes ont-elles continué au même rythme quand les QRS se sont arrêtés ?",
    prediction:
      "Fais doubler la fréquence, puis diminue de moitié le volume éjecté. Le débit est-il préservé ? Et si la tachycardie dure depuis hier ?",
    lignes: [
      [
        "Évaluer d’abord la réserve",
        "À 222/min, un cycle dure environ 270 ms. La diastole se raccourcit et le remplissage peut chuter. Débit = fréquence × VES. Doubler la fréquence compense tout juste une division du VES par deux. Chez Sami, la réactivité et le TRC sont encore préservés. Réévaluer conscience, pouls, perfusion, pression, respiration et signes de congestion. Une décompensation impose l’appel et le traitement immédiat d’une tachycardie instable.",
      ],
      [
        "Suivre la boucle de réentrée",
        "Dans la réentrée orthodromique illustrée ici, la conduction descend par le nœud AV et le réseau His-Purkinje, d’où les QRS fins. Elle remonte vers l’oreillette par une voie accessoire. En DII, repère P′ rétrograde juste après le QRS. L’interruption nodale rompt le circuit. L’arrêt est compatible avec une tachycardie dépendante du nœud. Il ne prouve pas à lui seul quelle voie est en cause.",
      ],
      [
        "Pourquoi conserver l’enregistrement pendant la pause ?",
        "Compare les trois bandes. Si les P′ gardent le même intervalle alors que les QRS se raréfient, l’activité atriale est autonome dans cet exemple. Après réduction, cherche le PR et l’empâtement initial du QRS. Une voie à conduction antérograde peut se démasquer. Une voie exclusivement rétrograde laisse un ECG sinusal sans onde delta.",
      ],
      [
        "Coumel à 167/min, moins urgent à comprendre ?",
        "La voie rétrograde lente provoque un RP′ long, avec des P′ négatives en inférieur. Le blocage nodal interrompt la boucle, puis elle repart après deux battements sinusaux dans la séquence. La charge cumulée de tachycardie peut altérer la fonction du VG. Demande depuis quand l’enfant s’alimente moins bien et recherche une dilatation ou une dysfonction ventriculaire.",
      ],
    ],
  },
  {
    ouverture:
      "Malo dort assis. Qu’est-ce que tu vas chercher en lui prenant la main ? Et en palpant son foie ?",
    indice:
      "Le scope affiche 98 %, mais la recoloration prend quatre secondes. Si tu devais expliquer cet écart à son père, que lui dirais-tu ?",
    preuve:
      "Le VG se contracte mal. Peux-tu relier ça à la fois aux mains froides et à la difficulté à s’allonger ?",
    prediction:
      "Garde la fréquence et le contenu artériel en oxygène constants. Divise le volume éjecté par deux. Qu’indiquent maintenant le saturomètre et le transport d’oxygène ?",
    lignes: [
      [
        "Une pompe, deux conséquences",
        "En aval, la baisse du VES réduit le débit systémique. La vasoconstriction périphérique contribue aux mains froides et au TRC allongé. En amont, la hausse de pression de remplissage gauche se transmet à l’OG puis aux veines pulmonaires. L’orthopnée et les crépitants évoquent la congestion pulmonaire. Le foie sensible suggère une congestion veineuse systémique associée.",
      ],
      [
        "Ce que mesure la SpO₂",
        "Le transport artériel d’oxygène dépend du débit et du contenu artériel. DO₂ = débit cardiaque × CaO₂ × 10 si le débit est en L/min et le contenu en mL/dL. CaO₂ ≈ 1,34 × Hb × SaO₂ + 0,003 × PaO₂, avec Hb en g/dL, SaO₂ en fraction et PaO₂ en mmHg. Le saturomètre estime la saturation et ne mesure ni l’hémoglobine ni le débit.",
      ],
      [
        "Que fait l’organisme quand le débit chute ?",
        "À consommation d’O₂ maintenue, l’extraction périphérique augmente et la saturation veineuse peut baisser alors que la saturation artérielle varie peu. Si cette compensation s’épuise, l’apport devient insuffisant. Interprète ensemble la vigilance, la diurèse, le TRC et l’évolution du lactate.",
      ],
      [
        "Quel diagnostic peux-tu déjà défendre ?",
        "Le choc cardiogénique justifie la mobilisation immédiate de la réanimation et de la cardiopédiatrie. L’écho précise la fonction biventriculaire, le remplissage, les valves et le péricarde. La myocardite est une hypothèse devant l’histoire fébrile et la dysfonction diffuse. Il faut garder ouvertes les autres causes de défaillance myocardique.",
      ],
    ],
  },
  {
    ouverture:
      "La mère de Zoé dit qu’elle n’a jamais été aussi bleue. Sa dernière lettre décrit un souffle très net. Que t’attends-tu à entendre maintenant ?",
    indice:
      "Le souffle devient presque inaudible. Quelle quantité de sang doit encore franchir la voie pulmonaire pour faire du bruit ?",
    preuve:
      "Le souffle revient et la saturation remonte. Est-ce que l’anatomie de Zoé a eu le temps de changer ?",
    prediction:
      "Augmente l’obstacle à l’éjection du VD, puis augmente les résistances systémiques à obstacle constant. Quelle voie devient relativement plus favorable ?",
    lignes: [
      [
        "Où naît le souffle ?",
        "Dans la forme classique, la grande CIV est peu restrictive et les pressions systoliques ventriculaires sont proches. Le souffle d’éjection vient surtout du flux dans la voie pulmonaire rétrécie. Si ce débit s’effondre, le souffle peut s’éteindre malgré un obstacle majeur. L’intensité du souffle dépend donc aussi du débit.",
      ],
      [
        "Suivre le sang pendant les pleurs",
        "L’agitation et la stimulation adrénergique peuvent accentuer l’obstruction infundibulaire dynamique. Le passage vers l’artère pulmonaire diminue. Une part accrue du retour veineux systémique gagne l’aorte à cheval via la CIV. La désaturation favorise l’hyperpnée et l’agitation, qui peuvent entretenir le malaise.",
      ],
      [
        "Pourquoi replier les genoux ?",
        "La position genoux-thorax augmente les résistances vasculaires systémiques. À obstacle pulmonaire donné, elle peut diminuer le shunt droite-gauche. Calmer Zoé limite la stimulation adrénergique. L’oxygène complète ces mesures, dont l’efficacité dépend du flux qui atteint encore les poumons.",
      ],
      [
        "Comment juger la réponse ?",
        "Dans la simulation, la saturation passe de 59 à 82 %, la fréquence baisse et le souffle redevient audible. Vérifie aussi la conscience, la ventilation et la perfusion. Appel, intervention immédiate et surveillance spécialisée se poursuivent ensemble. Un malaise persistant nécessite une escalade urgente.",
      ],
    ],
  },
  {
    ouverture:
      "Que fait Noé juste avant de pâlir ? Quel effort revient plusieurs fois par jour à cet âge ?",
    indice:
      "Regarde DI et aVL sur le premier ECG. Où se situe l’anomalie ? Comment relier cette région du VG aux pleurs qui interrompent les tétées ?",
    preuve:
      "Tu vois du flux dans la coronaire gauche. C’est rassurant ? Montre-moi d’où il vient et dans quel sens il circule.",
    prediction:
      "Fais baisser les pressions pulmonaires après la naissance. Que devient la pression qui alimente la coronaire gauche ? Puis imagine que des collatérales se développent.",
    lignes: [
      [
        "Pourquoi des symptômes à trois mois ?",
        "Si la coronaire gauche naît de l’artère pulmonaire, une pression pulmonaire initialement élevée peut maintenir un flux antérograde. La chute des résistances et de la pression pulmonaire réduit ensuite la pression de perfusion coronaire, notamment en diastole. Le sang fourni par cette artère est aussi moins oxygéné. La tétée augmente la demande myocardique et peut révéler l’ischémie.",
      ],
      [
        "Relier le tracé au souffle apical",
        "Sur le tracé initial, regarde les ondes Q de DI et aVL et la progression des R précordiales. Des Q latérales anormales chez un nourrisson en insuffisance cardiaque doivent faire étudier les coronaires. L’ischémie du VG et de l’appareil sous-valvulaire mitral, ainsi que la dilatation annulaire, peuvent contribuer à la fuite mitrale.",
      ],
      [
        "Quelle coupe et quel Doppler demander ?",
        "En petit axe parasternal centré sur les gros vaisseaux, suivre les deux ostia et leurs trajets sur plusieurs plans. Vérifier au Doppler couleur la continuité avec l’aorte ou l’artère pulmonaire et le sens du flux. Rechercher une coronaire droite dilatée et des collatérales septales. Une apparente proximité entre coronaire gauche et aorte sur une seule coupe peut être trompeuse.",
      ],
      [
        "D’où vient le flux rétrograde ?",
        "La coronaire droite reçoit le sang aortique. Si des collatérales rejoignent le réseau gauche, une partie de ce flux peut s’échapper vers l’artère pulmonaire à basse pression. Ce vol coronaire aggrave l’ischémie. Le choc fait mobiliser la réanimation pendant la confirmation anatomique et l’évaluation chirurgicale urgente.",
      ],
    ],
  },
];
function questionAuLit() {
  const s = state(),
    n = s.notes,
    d = enseignements[idx];
  const signe = [
    s.vent && s.o2 === 100,
    n["Palpation des pouls"],
    n.ECG,
    n.Scope || n["Examen au lit"],
    n.Auscultation,
    n.ECG,
  ][idx];
  const avance = [s.echo, s.echo, s.suite, s.echo, s.suite, s.echo][idx];
  return avance ? d.preuve : signe ? d.indice : d.ouverture;
}
function prof() {
  const d = enseignements[idx];
  modal(
    "Au lit avec le professeur",
    `<p class="quote">${questionAuLit()}</p><div class="actions">${btn("Faire varier les paramètres", "lab", "", "primary")}${btn("Passer au diaporama", "slides")}</div><h3>On reprend le raisonnement ?</h3>${d.lignes.map(([q, t]) => reveal(q, t)).join("")}${reveal("Que transmettre à l’équipe de garde ?", cas().decision)}`,
  );
}
function lab() {
  const list = [
    slider("s", "Ouverture interatriale", 10),
    slider("s", "Précharge") +
      slider("p", "Postcharge") +
      slider("k", "Contractilité"),
    slider("s", "Fréquence", 220, 120, 280, 10) +
      slider("p", "Volume éjecté relatif", 55, 15, 100),
    slider("s", "Volume éjecté relatif", 45, 10, 100),
    slider("s", "Obstacle pulmonaire", 85) +
      slider("p", "Résistances systémiques", 40),
    slider("s", "Pressions pulmonaires", 80),
  ];
  modal(
    cas().titre,
    `<p class="predict">${enseignements[idx].prediction}</p><div class="controls">${list[idx]}</div><div id="plot"></div><div class="actions">${btn("Situation initiale", "lab")}${idx === 2 ? btn("Comparer les trois rythmes", "film", "voie") : ""}${btn("Retour au professeur", "prof")}</div>${reveal("Interpréter", cas().raison + "<br><br>" + cas().plus)}<p class="source">Modèle pédagogique qualitatif. Les paramètres relatifs illustrent une tendance et ne prédisent aucune valeur chez un patient.</p>`,
  );
  dessine();
}
function dessine() {
  const lire = (id) => Number($(id)?.value || 0),
    s = lire("s"),
    p = lire("p"),
    k = lire("k");
  const val = (id, v) => {
    if ($(id + "Val")) $(id + "Val").textContent = v;
  };
  const niveau = (v) =>
    v < 31 ? "faible" : v > 69 ? "élevée" : "intermédiaire";
  val("s", niveau(s));
  val("p", niveau(p));
  val("k", niveau(k));
  let g = "",
    b = "",
    extra = "";
  if (idx === 0) {
    val("s", s < 25 ? "restrictive" : s < 66 ? "intermédiaire" : "large");
    g =
      flux(
        "M188 71V183Q188 220 124 220H90Q35 220 35 160V98Q35 49 90 49H166Q188 49 188 71",
        azur,
        17,
      ) +
      flux(
        "M452 71V183Q452 220 516 220H550Q605 220 605 160V98Q605 49 550 49H474Q452 49 452 71",
        rouge,
        17,
      );
    g +=
      flux("M423 76H217", violet, 3 + s * 0.17) +
      flux("M217 104H423", violet, 3 + s * 0.1);
    g +=
      node(188, 89, "OD", azur, 66) +
      node(188, 164, "VD", azur, 66) +
      node(452, 89, "OG", rouge, 66) +
      node(452, 164, "VG", rouge, 66) +
      node(81, 132, "Corps", azur, 82) +
      node(557, 132, "Poumons", rouge, 92) +
      label(320, 49, "Mélange atrial") +
      label(113, 250, "Aorte") +
      label(511, 250, "Artère pulmonaire") +
      label(320, 161, "Deux circuits") +
      label(320, 182, "en parallèle");
    b =
      s < 25
        ? "Peu de sang oxygéné rejoint la circulation systémique. Que peut changer une septostomie ?"
        : "Le mélange interatrial devient plus efficace. Les ventricules restent connectés aux mêmes artères.";
    extra =
      "Schéma centré sur les échanges atriaux. Le canal ouvert du cas n’est pas représenté.";
  } else if (idx === 1) {
    val("p", p < 31 ? "faible" : p > 69 ? "élevée" : "intermédiaire");
    const pv = (pre, post, cont) => {
      const ed = 94 + (pre - 50) * 0.46,
        el = 1.7 + (cont - 50) * 0.016,
        ea = 1.08 + (post - 50) * 0.014;
      const es = (ea * ed + el * 6) / (ea + el),
        pressure = el * (es - 6),
        ves = ed - es;
      const a = 53 + es * 3.23,
        z = 53 + ed * 3.23,
        top = 213 - pressure * 1.63,
        h = 207 - 14 * Math.pow(ed / 110, 5);
      return {
        d: `M${a} 207 Q${z - 28} 208 ${z} ${h}V${top + 10} Q${z - 12} ${top - 30} ${a} ${top}Z`,
        a,
        z,
        ves,
        top,
      };
    };
    const ref = pv(50, 50, 50),
      now = pv(s, p, k),
      q = Math.round((now.ves / ref.ves) * 100);
    g =
      route("M44 21V223H468", encre, 2) +
      label(53, 21, "Pression", "start") +
      label(463, 249, "Volume", "end");
    g += `<path d="${ref.d}" stroke="#7492ad" stroke-width="3" stroke-dasharray="6 4" fill="none"/><path d="${now.d}" stroke="${azur}" stroke-width="4" fill="#478de52b"/>`;
    g +=
      route(`M${now.a} 180v8h${now.z - now.a}v-8`, rouge, 3) +
      label((now.a + now.z) / 2, 176, "VES");
    g +=
      label(539, 66, "Éjection") +
      label(539, 89, "relative") +
      `<text x="536" y="139" text-anchor="middle" style="font-size:35px;fill:#1159ac">${q} %</text>` +
      label(539, 175, "Référence") +
      route("M494 193H584", "#7492ad", 3) +
      label(539, 217, "100 %");
    b =
      "La largeur de la boucle correspond au volume d’éjection systolique. La boucle en pointillés représente la situation initiale.";
    extra =
      "Modèle simplifié de couplage ventriculo-artériel. Précharge représentée par le volume télédiastolique, postcharge par l’élastance artérielle effective, contractilité par la pente télésystolique. La forme de la boucle est schématique.";
  } else if (idx === 2 || idx === 3) {
    let fc = idx === 2 ? s : 152,
      ves = idx === 2 ? p : s,
      ratio = (fc * ves) / (idx === 2 ? 120 : 152);
    val("s", idx === 2 ? fc + " /min" : ves + " % de référence");
    val("p", ves + " % de référence");
    const bars = [
      ["Fréquence", (fc / (idx === 2 ? 120 : 152)) * 100, fc + " /min", azur],
      ["Volume éjecté", ves, ves + " %", azur],
      [
        idx === 2 ? "Débit cardiaque" : "Transport d’O₂",
        ratio,
        Math.round(ratio) + " %",
        rouge,
      ],
    ];
    const scale = idx === 2 ? 1.5 : 3.35;
    bars.forEach(([n, z, l, c], j) => {
      let y = 53 + j * 76;
      g +=
        label(12, y + 5, n, "start") +
        route("M170 " + y + "h350", "#dce9f5", 23) +
        route("M170 " + y + "h" + z * scale, c, 22) +
        label(630, y + 5, l, "end");
    });
    g +=
      `<path d="M${170 + 100 * scale} 26v204" stroke="${encre}" stroke-width="2" stroke-dasharray="4 4"/>` +
      label(170 + 100 * scale, 250, "Référence");
    b =
      idx === 2
        ? "Débit = fréquence × volume éjecté. Le débit de référence correspond à 120/min et à un volume éjecté de 100 %. Que se passe-t-il si le remplissage diminue ?"
        : "La SpO₂ reste à 98 %. À fréquence et contenu artériel en O₂ constants, le transport d’oxygène varie comme le volume éjecté.";
  } else if (idx === 4) {
    val("s", s < 31 ? "faible" : s > 69 ? "marqué" : "modéré");
    val("p", p < 31 ? "faibles" : p > 69 ? "élevées" : "intermédiaires");
    const f = (107 - s) / (107 - s + 107 - p);
    g =
      flux("M96 135H231", azur, 28) +
      flux("M230 135C304 135 293 59 394 59H525", azur, 2 + 29 * f) +
      flux("M230 135C304 135 293 208 394 208H525", violet, 2 + 29 * (1 - f));
    g +=
      node(98, 135, "VD", azur, 78) +
      node(536, 59, "Poumons", azur, 112) +
      node(536, 208, "Aorte", violet, 99) +
      label(310, 27, "Voie pulmonaire") +
      label(353, 245, "Via la CIV") +
      label(410, 136, "Partage des flux");
    b =
      f < 0.32
        ? "Le flux pulmonaire s’amenuise. Le souffle peut devenir très faible pendant que la cyanose s’aggrave."
        : "Plus de sang peut emprunter la voie pulmonaire. Le souffle peut redevenir plus audible.";
    extra =
      "Les épaisseurs indiquent le sens des variations. Elles ne représentent pas un calcul de Qp/Qs.";
  } else {
    val("s", s < 40 ? "basses" : s < 65 ? "intermédiaires" : "hautes");
    g =
      node(97, 48, "Aorte", rouge) +
      node(533, 48, "Artère pulmonaire", azur, 184);
    g +=
      flux("M97 68V191H201", rouge, 13) +
      node(102, 143, "Coronaire D", rouge, 136);
    if (s < 40) g += flux("M201 191H532V68", violet, 10);
    else
      g +=
        flux("M532 68V191H386", azur, 4 + s * 0.11) +
        route("M201 191H273", "#a0b7d1", 4);
    g +=
      node(530, 143, "Coronaire G", azur, 143) +
      node(320, 191, "Myocarde VG", violet, 144) +
      label(
        320,
        239,
        s < 40
          ? "Collatérales et fuite vers l’AP"
          : "Apport dépendant de la pression pulmonaire",
      );
    b =
      s < 40
        ? "Exemple avec collatérales développées. Le flux peut s’inverser vers l’artère pulmonaire, comme sur le Doppler du cas."
        : "Au début de la vie, des pressions pulmonaires plus élevées peuvent préserver un flux antérograde. Le sang reste moins oxygéné.";
    extra =
      "Deux situations illustratives. Le développement des collatérales varie selon le patient et ne résulte pas d’un seuil unique.";
  }
  $("plot").innerHTML =
    plate(g, cas().titre) +
    "<p>" +
    b +
    "</p>" +
    (extra ? '<p class="source">' + extra + "</p>" : "");
}
document.addEventListener("input", (e) => {
  if (e.target.hasAttribute("data-sim")) dessine();
});
