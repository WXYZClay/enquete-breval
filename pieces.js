/* Scénario · pièces du dossier
   Chaque pièce : onglet, titre, contenu affiché et phrase notée dans le carnet. */
const P=[
{id:'d1',tab:'Documents',ref:'Pièce D1 · Laboratoire',title:'Coprocultures des malades',
 body:`<p>14 prélèvements de selles analysés (8–10 juillet).</p><table><tr><th>Recherche</th><th class="n">Positifs</th></tr>
 <tr><td><i>Campylobacter jejuni</i></td><td class="n hl">10 / 14</td></tr><tr><td><i>Salmonella</i></td><td class="n">0 / 14</td></tr>
 <tr><td><i>E. coli</i> producteurs de shigatoxines</td><td class="n">0 / 14</td></tr><tr><td>Norovirus</td><td class="n">0 / 14</td></tr></table>`,
 clue:'Les coprocultures désignent Campylobacter jejuni (10/14). Aucune salmonelle.'},
{id:'d2',tab:'Documents',ref:'Pièce D2 · Fiche technique',title:'Campylobacter en bref',
 body:`<ul style="padding-left:18px;margin:0"><li>Incubation : <b>2 à 5 jours</b> (parfois jusqu'à 10).</li><li>Réservoir : intestin des volailles et des <b>bovins</b>.</li><li>Transmission : viande peu cuite, lait cru, <b>eau non traitée</b>.</li><li>Très sensible au chlore ; dose infectante faible.</li></ul><p class="mute" style="margin-top:8px">À comparer : <i>Salmonella</i> incube en 6 à 72 heures.</p>`,
 clue:'Campylobacter incube 2 à 5 jours, vit dans l\'intestin des bovins et se transmet par l\'eau non chlorée.'},
{id:'d3',tab:'Documents',ref:'Pièce D3 · Analyses d\'eau du 9 juillet',title:'Eau des deux réservoirs',
 body:`<table><tr><th>Paramètre</th><th class="n">R1 (forage)</th><th class="n">R2 (source du Moulin)</th><th class="n">Norme</th></tr>
 <tr><td><i>E. coli</i> /100 mL</td><td class="n">0</td><td class="n hl">38</td><td class="n">0</td></tr>
 <tr><td>Entérocoques /100 mL</td><td class="n">0</td><td class="n hl">22</td><td class="n">0</td></tr>
 <tr><td>Chlore libre mg/L</td><td class="n">0,25</td><td class="n hl">0,00</td><td class="n">≈ 0,1–0,3</td></tr>
 <tr><td>Turbidité NFU</td><td class="n">0,3</td><td class="n hl">2,8</td><td class="n">≤ 1</td></tr></table>`,
 clue:'L\'eau du réservoir R2 contient des bactéries fécales, n\'a plus de chlore et est trouble. R1 est conforme.'},
{id:'d4',tab:'Documents',ref:'Pièce D4 · Station de traitement R2',title:'Journal de la pompe de chloration',
 body:`<div class="log">03/07 23:52  Microcoupure secteur
04/07 02:14  DÉFAUT alimentation pompe doseuse
04/07 02:15  Alarme SMS : échec d'envoi (réseau)
04/07 → 09/07  Aucun dosage enregistré
09/07 16:05  Redémarrage manuel (agent L. Barbet)</div>`,
 clue:'La chloration de R2 est en panne du 4 au 9 juillet, sans alarme transmise.'},
{id:'d5',tab:'Documents',ref:'Pièce D5 · Météo locale',title:'Bulletin du 3–4 juillet',
 body:`<p>Orage violent dans la nuit du 3 au 4 juillet : <b>48 mm de pluie en deux heures</b>, coupures de courant sur le secteur, ruissellement important sur les coteaux nord.</p>`,
 clue:'Orage dans la nuit du 3 au 4 juillet : fortes pluies, ruissellement, coupures de courant.'},
{id:'o1',tab:'Documents',ref:'Pièce D6 · Constat sur le terrain',title:'Visite du pré du Moulin',
 body:`<p>Le pré descend en pente vers la source du Moulin. La clôture passe à <b>une trentaine de mètres du captage</b>. Des traînées de boue mêlée de bouses sont encore visibles jusqu'au regard de la source.</p><p class="mute">Aucun panneau ne matérialise le périmètre de protection du captage.</p>`,
 clue:'Des traînées de boue et de bouses descendent du pré jusqu\'au captage de la source du Moulin, à 30 m de la clôture.'},
{id:'t1',tab:'Témoignages',ref:'Témoin · Dr Hélène Morvan, médecin du village',title:'« Tous du haut du village, ou presque »',
 body:`<blockquote>Les premiers patients sont arrivés le 6 au matin. Presque tous habitent le Haut-Bourg. Les quatre du Bas-Bourg ? Trois travaillent là-haut : l'animatrice du centre de loisirs, une vendeuse de la boulangerie et la secrétaire de mairie.</blockquote>`,
 clue:'Les cas du Bas-Bourg travaillent dans le Haut-Bourg (3 sur 4) : l\'exposition se fait en haut du village.'},
{id:'t2',tab:'Témoignages',ref:'Témoin · Gérard Pastor, maire',title:'« C\'est le traiteur, voyons ! »',
 body:`<blockquote>Tout le monde était à la fête le 5 au soir. La salade de riz est restée au soleil, j'en suis certain. Notre eau, elle, est contrôlée chaque année. Inutile d'affoler la population.</blockquote>`,
 clue:'Le maire accuse le buffet du 5 juillet et défend l\'eau. Affirmation à vérifier par les données.'},
{id:'t3',tab:'Témoignages',ref:'Témoin · Yannick Le Goff, traiteur',title:'« Mes plats étaient au frais »',
 body:`<blockquote>Le buffet était en vitrine réfrigérée. Et les gens du Bas-Bourg ont mangé exactement la même chose : chez eux, presque personne n'est malade. Expliquez-moi ça.</blockquote>`,
 clue:'Même buffet pour tout le village, mais peu de malades chez les convives du Bas-Bourg.'},
{id:'t4',tab:'Témoignages',ref:'Témoin · Karim Benali, boulanger (Haut-Bourg)',title:'« Je n\'y suis même pas allé »',
 body:`<blockquote>La fête ? J'étais au fournil, comme chaque soir. Pourtant j'ai été malade le 7, avec une fièvre de cheval. Je bois l'eau du robinet, je pétris avec aussi.</blockquote>`,
 clue:'Le boulanger du Haut-Bourg est malade sans être allé à la fête ; il boit l\'eau du robinet.'},
{id:'t5',tab:'Témoignages',ref:'Témoin · Odile Ferrand (Haut-Bourg)',title:'« Moi, je ne bois que de l\'eau en bouteille »',
 body:`<blockquote>On était tous les deux à la fête, on a mangé les mêmes plats. Mon mari boit l'eau du robinet : il a été malade trois jours. Moi je bois de l'eau en bouteille depuis des années : rien du tout.</blockquote>`,
 clue:'Couple du Haut-Bourg, mêmes plats à la fête : seul celui qui boit l\'eau du robinet est malade.'},
{id:'t6',tab:'Témoignages',ref:'Témoin · Martine Roux, éleveuse',title:'« Mes vaches sont au pré du Moulin »',
 body:`<blockquote>Fin juin j'ai monté le troupeau au pré du Moulin, juste au-dessus de la source. Après l'orage, ça ruisselait de partout, une vraie rivière de boue qui descendait vers le captage.</blockquote>`,
 clue:'Un troupeau de vaches pâture au-dessus du captage de R2 ; l\'orage a fait ruisseler la boue vers la source.'},
{id:'t7',tab:'Témoignages',ref:'Témoin · Lucien Barbet, agent des eaux',title:'« Je n\'ai rien reçu »',
 body:`<blockquote>Le Haut-Bourg est alimenté par R2, la source du Moulin. Le Bas-Bourg par R1, le forage. Normalement la pompe m'envoie un SMS si elle s'arrête. Là, rien. Je ne l'ai découvert que le 9.</blockquote>`,
 clue:'Le Haut-Bourg est desservi par R2 (source du Moulin), le Bas-Bourg par R1 (forage).'},
{id:'t8',tab:'Témoignages',ref:'Témoin · Lina Duval, animatrice (Bas-Bourg)',title:'« Je remplissais ma gourde à l\'école »',
 body:`<blockquote>J'habite le Bas-Bourg, mais j'anime le centre de loisirs d'été, installé dans l'école du Haut-Bourg. Avec la chaleur, je remplissais ma gourde au robinet de la cour plusieurs fois par jour. Mon mari, qui ne monte jamais là-haut, va très bien.</blockquote>`,
 clue:'L\'animatrice du Bas-Bourg est malade : elle boit l\'eau de l\'école du Haut-Bourg ; son mari, resté en bas, va bien.'},
{id:'e1',tab:'Données',ref:'Pièce E1 · Enquête cas-population',title:'Taux d\'attaque par groupe',
 body:`<table><tr><th>Groupe</th><th class="n">Pers.</th><th class="n">Cas</th><th class="n">Taux</th></tr>
 <tr><td>Haut-Bourg, allés à la fête</td><td class="n">95</td><td class="n">14</td><td class="n hl">14,7 %</td></tr>
 <tr><td>Haut-Bourg, pas à la fête</td><td class="n">85</td><td class="n">13</td><td class="n hl">15,3 %</td></tr>
 <tr><td>Bas-Bourg, allés à la fête</td><td class="n">115</td><td class="n">3</td><td class="n">2,6 %</td></tr>
 <tr><td>Bas-Bourg, pas à la fête</td><td class="n">125</td><td class="n">1</td><td class="n">0,8 %</td></tr></table>
 <p class="mute">Taux d'attaque = cas ÷ personnes du groupe.</p>`,
 clue:'Au Haut-Bourg, on tombe malade autant sans être allé à la fête (15,3 %) qu\'en y étant allé (14,7 %).'},
{id:'e2',tab:'Données',ref:'Pièce E2 · Consommation d\'eau (Haut-Bourg)',title:'Robinet ou bouteille ?',
 body:`<table><tr><th>Boisson habituelle</th><th class="n">Pers.</th><th class="n">Cas</th><th class="n">Taux</th></tr>
 <tr><td>Eau du robinet</td><td class="n">150</td><td class="n">26</td><td class="n hl">17,3 %</td></tr>
 <tr><td>Eau en bouteille uniquement</td><td class="n">30</td><td class="n">1</td><td class="n">3,3 %</td></tr></table>
 <p class="mute">Le seul cas « bouteille » lave ses légumes à l'eau du robinet.</p>`,
 clue:'Au Haut-Bourg, boire l\'eau du robinet multiplie le risque par plus de 5 (17,3 % contre 3,3 %).'},
{id:'e3',tab:'Données',ref:'Pièce E3 · Courbe épidémique',title:'Date de début des symptômes',
 body:`<div class="curve"></div><div class="days"></div>
 <p class="mute" style="margin-top:8px">Premiers cas le 6 juillet, pic le 8, fin le 11.</p>`,
 clue:'Les premiers cas débutent le 6 juillet, soit à peine un jour après la fête mais 2 jours après l\'orage.'},
{id:'m1',tab:'Carte',ref:'Carte · Réseau d\'eau',title:'Superposer cas et réseau',
 body:`<p>Le réseau d'eau superposé à la carte : chaque quartier a son propre réservoir. Comparez la position des malades et les zones desservies.</p>`,
 clue:'Sur la carte, les cas se concentrent sur le secteur alimenté par R2, en aval du pré aux vaches.'}
];
const TABS=['Documents','Témoignages','Données','Carte'];
