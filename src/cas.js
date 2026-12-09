// Seules les données des vignettes sont ici. Aucun score ni ordre de visite.
const CAS = [
  {
    nom: "Mila",
    age: "1 heure",
    voix: "La sage-femme",
    plainte:
      "Mila est née à terme, il y a une heure. On la ventile, mais sa langue et ses lèvres restent bleues. Tu peux venir ?",
    v: [158, 40, 63, 65, "57/34"],
    aspect:
      "Cyanose centrale persistante. Le thorax se soulève sous assistance respiratoire.",
    pouls: "Pouls périphériques palpables aux quatre membres.",
    stetho: "Pas de souffle net. Entrée d’air bilatérale.",
    ecg: "Rythme sinusal. Prédominance droite compatible avec l’âge. Le tracé ne précise pas l’anatomie des gros vaisseaux.",
    rx: "Cardiomégalie avec silhouette ovoïde et médiastin supérieur étroit. Trame vasculaire pulmonaire accentuée. Cet aspect peut être discret, en particulier dans les premières heures.",
    appel:
      "Tu me dis comment tu la ventiles ? Sa saturation a bougé avec l’oxygène ? Qu’est-ce que tu veux que je regarde en premier ?",
    echo: "Deux gros vaisseaux parallèles. Aorte issue du VD, artère pulmonaire issue du VG. Communication interatriale très restrictive, canal artériel ouvert.",
    question:
      "Le canal est ouvert. Pourquoi le sang qui revient des poumons atteint-il si peu l’aorte ?",
    titre: "Deux circulations en parallèle",
    decision:
      "Devant une cyanose profonde persistante malgré une oxygénation et une ventilation vérifiées, je demande immédiatement une écho et j’alerte la filière interventionnelle. Je précise les saturations, leurs sites et la FiO₂. Aucun examen complémentaire ne doit retarder l’appel.",
    raison:
      "Dans cette transposition des gros vaisseaux, les deux circuits fonctionnent en parallèle. Le sang oxygéné revient dans l’oreillette gauche et repart vers les poumons. Le passage atrial est insuffisant. Il faut discuter en urgence une septostomie atriale au ballon de Rashkind avec le centre expert.",
    plus: "La PGE1 peut favoriser le mélange en maintenant le canal. Si le passage atrial reste très restrictif, l’afflux pulmonaire peut majorer la congestion sans corriger suffisamment l’hypoxémie. Dans l’atrésie pulmonaire à septum intact avec canal en fermeture, la perméabilité du canal peut être indispensable au débit pulmonaire.",
  },
  {
    nom: "Jules",
    age: "11 jours",
    voix: "Le père de Jules",
    plainte:
      "À la maternité, il finissait ses biberons. Depuis trois jours, il boit de moins en moins. Ce matin, il s’est arrêté après quelques gorgées.",
    v: [158, 64, 98, 97, "83/49", "66/42"],
    aspect:
      "Bonne coloration. Polypnée sans signe de lutte. Temps de recoloration cutanée de 2 secondes.",
    pouls:
      "Pouls brachiaux bien perçus. Les deux pouls fémoraux sont difficiles à percevoir.",
    stetho: "Souffle systolique parasternal droit, coté 2/6.",
    ecg: "Rythme sinusal à 158/min. Pas d’argument franc pour une hypertrophie ventriculaire gauche. Ce tracé n’exclut pas un obstacle aortique.",
    rx: "Pas de cardiomégalie évidente ni de surcharge pulmonaire franche sur ce cliché de référence.",
    appel:
      "Qu’est-ce qui t’a fait m’appeler pour Jules ? Tu as pu comparer ses pouls et ses pressions aux bras et aux jambes ?",
    echo: "Isthme aortique très serré. Canal artériel presque fermé. Fonction systolique du ventricule gauche légèrement altérée.",
    question:
      "Quand le canal se ferme, qui assure le débit vers les jambes ? Quel travail supplémentaire demandes-tu au ventricule gauche ?",
    titre: "Le ventricule gauche face à l’obstacle",
    decision:
      "Des pouls fémoraux moins nets que les brachiaux imposent de rechercher un obstacle systémique. Je compare les pressions et la perfusion, puis je mobilise sans délai la cardiopédiatrie et la réanimation. Je discute le soutien ductal et le transfert avec elles.",
    raison:
      "La coarctation augmente la postcharge du VG. Quand le canal se ferme, l’apport depuis l’artère pulmonaire vers l’aorte descendante peut disparaître. La perfusion distale devient vulnérable, même si la saturation reste bonne. Un faible gradient, notamment en bas débit, ne suffit pas à exclure l’obstacle.",
    plus: "Avant une perfusion de PGE1 décidée avec l’équipe spécialisée, anticiper en particulier l’apnée. Surveillance cardiorespiratoire continue et capacité d’assistance ventilatoire immédiatement disponible sont à discuter avec l’équipe.",
  },
  {
    nom: "Sami",
    age: "6 semaines",
    voix: "La mère de Sami",
    plainte:
      "Il est devenu tout pâle pendant le biberon. En le prenant contre moi, j’ai senti son cœur battre à toute vitesse. Je ne sais pas quand ça a commencé.",
    v: [222, 48, 98, 98, "84/50"],
    aspect:
      "Pâle, encore réactif. Temps de recoloration cutanée de 2 secondes.",
    pouls:
      "Pouls centraux présents, périphériques perçus, très rapides et réguliers.",
    stetho: "Rythme très rapide et régulier. Pas de souffle net.",
    ecg: "Tachycardie régulière à QRS fins à 222/min. Ondes P négatives après les QRS en DII, RP′ court. Aspect compatible avec une réentrée orthodromique sur voie accessoire.",
    rx: "Silhouette cardiothymique de taille habituelle pour l’âge. Pas de surcharge vasculaire pulmonaire, de foyer alvéolaire ou d’épanchement pleural.",
    appel:
      "Comment est Sami sur le plan circulatoire ? Sa mère sait depuis quand ça dure ?",
    echo: "Fonction systolique du VG conservée lors de cet examen. Pas de dilatation ventriculaire manifeste.",
    question:
      "Si le rythme est moins rapide mais ne s’interrompt jamais, quel risque court le ventricule gauche ?",
    titre: "La fréquence et le temps",
    decision:
      "J’apprécie conscience, pouls, perfusion, respiration et pression, et je sollicite l’équipe. Le tracé et le monitorage accompagnent la réduction. Si la perfusion se dégrade, la prise en charge urgente d’une tachycardie instable, notamment la cardioversion synchronisée, prime sur l’identification du circuit.",
    raison:
      "La voie accessoire conduit ici vers l’oreillette. L’interruption du passage nodal peut couper la réentrée. Un arrêt sous blocage nodal ne suffit pas, seul, à identifier la voie. Dans la tachycardie atriale de comparaison, l’activité atriale persiste pendant la raréfaction des QRS.",
    plus: "La fréquence raccourcit le remplissage et peut limiter le volume éjecté. L’ancienneté, la réserve et la tolérance sont déterminantes. Une tachycardie de Coumel, parfois moins spectaculaire mais incessante, peut entraîner une cardiomyopathie rythmique.",
  },
  {
    nom: "Malo",
    age: "15 ans",
    voix: "Malo",
    plainte:
      "J’ai eu de la fièvre cette semaine. Cette nuit, j’ai dû dormir assis. Dès que je m’allonge, j’ai l’impression d’étouffer.",
    v: [152, 34, 98, 98, "83/49"],
    aspect:
      "Pâleur, dyspnée, extrémités froides. Recoloration en 4 secondes. À la palpation, le foie déborde et il est sensible.",
    pouls: "Pouls rapides et faibles aux quatre membres.",
    stetho: "Galop et crépitants discrets aux deux bases.",
    ecg: "Tachycardie sinusale, anomalies non spécifiques de la repolarisation. La cause de la défaillance reste à préciser.",
    rx: "Silhouette cardiaque modérément élargie et accentuation bilatérale de la trame vasculaire pulmonaire, compatibles avec une congestion. La cause doit être précisée à l’échographie.",
    appel:
      "Il a les mains chaudes ou froides ? Tu me redonnes sa tension et son temps de recoloration ? La réanimation est prévenue ?",
    echo: "Altération diffuse et sévère de la fonction systolique du VG. Pas d’épanchement péricardique compressif.",
    question:
      "Combien d’oxygène parvient aux tissus si le volume éjecté diminue et que la saturation reste la même ?",
    titre: "Une saturation qui rassure à tort",
    decision:
      "Hypotension, pouls faibles et recoloration lente témoignent du bas débit. L’orthopnée, les crépitants et le foie sensible orientent vers une congestion. Je mobilise immédiatement la réanimation et la cardiopédiatrie devant un choc cardiogénique.",
    raison:
      "La saturation décrit la proportion d’hémoglobine oxygénée. Elle ne mesure pas le volume sanguin qui atteint les organes. À contenu artériel en oxygène constant, le transport d’oxygène varie avec le débit cardiaque.",
    plus: "L’épisode fébrile et la dysfonction globale font évoquer une myocardite. L’écho caractérise la défaillance, sans en prouver la cause. L’évaluation étiologique se poursuit en parallèle de la stabilisation.",
  },
  {
    nom: "Zoé",
    age: "3 mois",
    voix: "La mère de Zoé",
    plainte:
      "Zoé a une tétralogie de Fallot. On attend son opération. Elle vient de se mettre à pleurer et d’un coup elle est devenue toute bleue. Regardez comme elle respire !",
    v: [169, 60, 59, 59, "80/47"],
    aspect:
      "Cyanose centrale intense, agitation et hyperpnée après les pleurs.",
    pouls: "Pouls rapides et palpables aux quatre membres.",
    stetho:
      "Le souffle d’éjection, d’habitude bien audible selon l’équipe, s’entend à peine.",
    ecg: "Tachycardie sinusale. Axe droit, onde R dominante en V1 et ondes S marquées en V5–V6. Ces éléments, interprétés selon l’âge et l’anatomie connue, sont compatibles avec une hypertrophie ventriculaire droite.",
    rx: "Sur le cliché de référence, pointe du cœur relevée, arc moyen gauche concave et raréfaction de la trame vasculaire pulmonaire. Ce document illustre l’anatomie sous-jacente. Le malaise se reconnaît immédiatement au lit.",
    appel:
      "J’arrive. Comment respire Zoé ? Tu entends toujours son souffle ? Qu’est-ce que vous avez déjà fait ?",
    echo: "Anatomie connue sur la dernière écho. Large CIV, aorte à cheval et obstruction de la voie d’éjection du VD. L’intervention au lit n’attend pas une nouvelle image.",
    question:
      "Le souffle disparaît alors que l’enfant bleuit. Est-ce vraiment parce que l’obstacle s’améliore ?",
    titre: "Quand le souffle s’éteint",
    decision:
      "Je reconnais un malaise hypercyanotique, j’appelle sans délai de l’aide et je commence les premières mesures avec l’équipe. Limiter l’agitation, position genoux-thorax, oxygène et réévaluation immédiate. Si le malaise persiste, escalade urgente avec la réanimation selon le protocole local.",
    raison:
      "Quand le débit à travers la voie pulmonaire chute, le souffle d’éjection s’atténue. Davantage de sang désoxygéné passe du VD vers l’aorte à travers la CIV. La cyanose s’aggrave.",
    plus: "L’augmentation des résistances systémiques peut limiter le passage droite-gauche et favoriser le débit pulmonaire. Une amélioration initiale ne dispense pas de surveillance ni de l’évaluation spécialisée.",
  },
  {
    nom: "Noé",
    age: "3 mois",
    voix: "Le père de Noé",
    plainte:
      "Dès qu’il commence à téter, il pâlit, il transpire et il se met à hurler. Maintenant, il ne prend presque plus rien et il vomit.",
    v: [188, 64, 100, 100, "64/38"],
    aspect:
      "Au déchocage, extrémités froides, pâleur, recoloration en 4 secondes et hépatomégalie.",
    pouls: "Pouls fémoraux présents mais faibles, comme les brachiaux.",
    stetho: "Tachycardie et souffle systolique à l’apex.",
    ecg: "Sur le tracé initial, ondes Q anormales en territoire latéral, notamment en DI et aVL, avec anomalies précordiales. Chercher une atteinte ischémique. La fréquence actuelle est celle du scope au déchocage.",
    rx: "Cardiomégalie chez ce nourrisson. À mettre en regard de l’ECG et de la tolérance actuelle.",
    appel:
      "Je viens avec l’échographe. Tu peux me décrire ce qui se passe pendant les tétées et ce que tu as vu sur l’ECG ?",
    echo: "VG dilaté et hypocontractile. Insuffisance mitrale. La coronaire gauche naît de l’artère pulmonaire. Le Doppler y montre un flux rétrograde vers l’artère pulmonaire.",
    question:
      "Pourquoi les symptômes deviennent-ils visibles plusieurs semaines après la naissance, surtout en buvant ?",
    titre: "Une coronaire à contre-courant",
    decision:
      "J’alerte immédiatement la réanimation et la cardiopédiatrie pour le choc. Devant les symptômes aux tétées, la cardiomégalie et les signes ECG, je demande une étude urgente des origines coronaires et du sens des flux au Doppler.",
    raison:
      "Dans l’ALCAPA, la coronaire gauche naît de l’artère pulmonaire. Avec la baisse des pressions pulmonaires, sa perfusion devient insuffisante. À l’effort de tétée, la demande du myocarde augmente. L’ischémie peut entraîner dysfonction du VG et fuite mitrale.",
    plus: "Lorsque des collatérales se développent depuis la coronaire droite, une partie du flux peut repartir vers l’artère pulmonaire à basse pression. La prise en charge spécialisée et l’évaluation chirurgicale sont urgentes.",
  },
];
const suite = {
  2: {
    fc: 136,
    stetho: "Le rythme a ralenti. Il est régulier, sans souffle net.",
    ecg: "Rythme sinusal à 136/min. Chaque onde P précède un QRS fin. Une voie accessoire cachée reste possible.",
  },
  4: {
    fc: 144,
    sat: 82,
    stetho: "Le souffle d’éjection est de nouveau audible. La cyanose diminue.",
    aspect:
      "L’enfant s’apaise, la cyanose régresse partiellement. L’équipe reste au lit.",
  },
};
