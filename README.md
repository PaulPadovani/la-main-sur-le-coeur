# La main sur le cœur

**[Entrer dans le service](https://paulpadovani.github.io/la-main-sur-le-coeur/)**

Six situations de cardiologie pédiatrique pour les internes de pédiatrie. Un jeu de simulation du Dr Paul Padovani, conçu pour la discussion au lit du malade et le travail individuel.

![Vue du service et des six chambres](assets/service.png)

## Licence

Le code original du jeu et ses outils sont distribués sous [licence MIT](LICENSE). Cette licence s’applique aussi au code embarqué dans le fichier HTML hors ligne. Les radiographies, les ECG cliniques et les autres illustrations conservent leurs droits propres. Les conditions de réutilisation des documents cliniques figurent dans les [crédits](#cadre-pédagogique-et-crédits) et dans **Sources et crédits** à l’intérieur du jeu.

## Pendant la séance

Choisissez une chambre. Cliquez sur le patient pour recueillir le motif de consultation. Sélectionnez un instrument puis, selon le geste, cliquez sur le thorax ou sur le membre à examiner. La carte reste accessible par le bouton **Couloir**.

- Avant la mesure, faites préciser ce que l’interne cherche et ce qu’il fera du résultat.
- Dans le couloir, sélectionnez la radio mobile, le cardiopédiatre ou le professeur, puis la chambre de destination. L’appel est également disponible au lit.
- Pour discuter une décision ou manipuler un modèle, faites venir le professeur. Vous pouvez aussi suspendre le jeu et passer à votre propre diaporama.
- Le carnet **Observations** ne conserve que les éléments consultés pendant cette session. Il permet de recommencer une chambre indépendamment des autres.

La progression est libre. Les questions se discutent à voix haute. Le jeu ne note pas les réponses et ne collecte ni voix ni données personnelles.

## Rejouer sans réseau

Utilisez **Hors ligne** depuis le service. Conservez le fichier HTML et ouvrez-le dans un navigateur. Les images, le code et les modèles sont inclus. Seuls les liens vers les références externes nécessitent un accès internet. Fermer ou recharger la page remet la garde à zéro.

Au clavier, les touches 1 à 6 ouvrent une chambre depuis le service. Tabulation et Entrée permettent de choisir une interaction. Échap ferme un document, repose l’instrument ou ramène au couloir.

<details>
<summary>Repères pour la personne qui anime la séance · contient les diagnostics</summary>

| Chambre | Discussion clinique | Expérience avec le professeur |
|---|---|---|
| 01 | Cyanose réfractaire, TGV et mélange atrial restrictif | Modifier la communication entre les oreillettes |
| 02 | Coarctation à J11, pouls et pression aux membres | Faire varier la précharge, la postcharge et la contractilité |
| 03 | Tachycardie du nourrisson, tolérance et réserve fonctionnelle | Comparer les rythmes sous blocage nodal et la relation fréquence-débit |
| 04 | Choc cardiogénique, myocardite suspectée | Faire varier le transport d’oxygène à saturation constante |
| 05 | Malaise hypercyanotique de Fallot | Relier la diminution du souffle au partage des flux |
| 06 | ALCAPA et choc chez le nourrisson | Suivre le flux coronaire au cours de la transition pulmonaire |

</details>

## Cadre pédagogique et crédits

Les situations sont scénarisées d’après le *Cours Sandwich*, le prototype *Garde libre* et les projets [Un cœur à la carte](https://github.com/PaulPadovani/un-coeur-a-la-carte), [ECG interactif](https://github.com/PaulPadovani/ecg-interactif) et [Garde bleue](https://github.com/PaulPadovani/garde-bleue). Les séquences d’arythmies reprennent les chronologies pédagogiques du module Arythmies, adaptées aux vignettes.

Les modèles sont qualitatifs. Les tracés de synthèse et les comptes rendus simulés sont identifiés dans le jeu. Les valeurs illustrent chaque vignette et ne constituent pas des seuils de prescription. La simulation ne doit pas servir à diagnostiquer ou à traiter un patient. Les protocoles locaux et l’avis des équipes spécialisées restent indispensables.

- La radiographie et l’ECG initial de la chambre 06 sont les documents cliniques des diapositives 23 et 27 du cours, diffusés avec autorisation pour ce projet. Cette autorisation ne vaut pas licence générale de réutilisation. Le tracé est antérieur à la prise des constantes simulées au déchocage.
- La radiographie de référence de la chambre 02 est [Normal neonatal chest x-ray](https://commons.wikimedia.org/wiki/File:Normal_neonatal_chest_x-ray.jpg) de Cerevisae, 2023, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), sans modification. Elle a été obtenue à six jours de vie et illustre la vignette à J11.
- Les chambres 01 et 05 utilisent respectivement les figures 4A et 1A de [J. Y. Lee, 2010](https://doi.org/10.3345/kjp.2010.53.6.669), [CC BY-NC 3.0](https://creativecommons.org/licenses/by-nc/3.0/). Le panneau A de chaque figure a été extrait du PDF original au format PNG. Les clichés sont des exemples néonatals.
- La chambre 03 utilise la figure 2 de [S. Manchanda et coll., 2017](https://doi.org/10.5409/wjcp.v6.i1.10), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Il s’agit du cliché de référence à deux mois avec thymus normal, reproduit tel quel.
- La chambre 04 illustre la cardiomégalie et la congestion chez un adolescent à partir de la figure 1 de [B.-K. Kim et coll., 2011](https://doi.org/10.4250/jcu.2011.19.4.221), [CC BY-NC 3.0](https://creativecommons.org/licenses/by-nc/3.0/), reproduite telle quelle. L’exemple publié concernait un myxome de l’oreillette gauche.
- Les documents BY-NC sont réservés à l’usage non commercial. Les prénoms sont fictifs. L’ECG comparatif de la chambre 02 illustre une surcharge gauche plus tardive et celui de la chambre 05 un bloc de branche droit après réparation.
- Les autres examens, courbes et schémas sont pédagogiques. Les références scientifiques sont accessibles dans **Sources et crédits**.

## Modifier le projet

Le site est statique et fonctionne sans serveur applicatif. Les sources sont regroupées dans `src/`. Le dossier `assets/` contient uniquement les ressources destinées à être rendues publiques.

Après modification, exécuter avec Node.js depuis la racine du dépôt.

```sh
node outils/assembler.mjs
```

Le script génère `index.html`, à la fois page GitHub Pages et fichier autonome. Aucune dépendance externe n’est requise pour l’assemblage. Vérifier le fichier en local avant de publier les sources et la page générée ensemble.

Pour les tests de navigation, utiliser un environnement de développement équipé de Playwright et Chrome, puis exécuter `node outils/test.cjs`. Le test ouvre le fichier sans réseau, contrôle les six parcours et rouvre une copie téléchargée dans un profil vierge.
