/* Scénario · lieux de la carte
   Position du repère, texte du panneau et pièces que l'on peut y obtenir. */
const LOC=[
 {id:'cabinet',name:'Cabinet médical',x:374,y:398,who:'Dr Hélène Morvan, médecin généraliste',intro:'Le Dr Morvan reçoit les malades depuis le 6 juillet. Elle a envoyé les prélèvements au laboratoire et noté la date des premiers symptômes de chaque patient.',pieces:['t1','d1','d2','e3']},
 {id:'mairie',name:'Mairie',x:472,y:240,who:'Gérard Pastor, maire',intro:'Le maire vous reçoit, un peu sur la défensive. Sa secrétaire a recoupé la liste des convives de la fête avec les déclarations de cas.',pieces:['t2','e1','d5']},
 {id:'salle',name:'Salle des fêtes',x:318,y:318,who:'Yannick Le Goff, traiteur',intro:'C\'est ici qu\'a eu lieu le banquet du 5 juillet. Le traiteur récupère ses vitrines réfrigérées.',pieces:['t3']},
 {id:'boul',name:'Boulangerie',x:472,y:196,who:'Karim Benali, boulanger',intro:'Odeur de pain chaud. Le boulanger, encore pâle, vous fait entrer dans le fournil.',pieces:['t4']},
 {id:'ecole',name:'École (centre de loisirs)',x:472,y:150,who:'Lina Duval, animatrice',intro:'Pendant l\'été, l\'école du Haut-Bourg accueille le centre de loisirs. Un robinet d\'eau potable se trouve dans la cour.',pieces:['t8']},
 {id:'ferrand',name:'Maison Ferrand',x:341,y:221,who:'Odile Ferrand, retraitée',intro:'Odile Ferrand vous ouvre ; son mari se remet tout juste. Elle a aussi aidé à faire le questionnaire porte-à-porte du quartier.',pieces:['t5','e2']},
 {id:'ferme',name:'Ferme Roux',x:242,y:28,who:'Martine Roux, éleveuse',intro:'Une ferme d\'élevage bovin, en haut du village. Le troupeau pâture au pré du Moulin.',pieces:['t6']},
 {id:'pre',name:'Pré du Moulin',x:58,y:96,who:'Visite de terrain',intro:'Vous montez inspecter le pré, entre la ferme et la source.',pieces:['o1']},
 {id:'r2',name:'Réservoir R2 · source du Moulin',x:254,y:120,who:'Lucien Barbet, agent des eaux',intro:'La station qui capte et chlore l\'eau de la source du Moulin. L\'agent des eaux vous ouvre le local technique.',pieces:['t7','d4','d3']},
 {id:'r1',name:'Réservoir R1 · forage',x:780,y:290,who:'Station de pompage',intro:'Un forage profond, équipé de sa propre pompe de chloration, branchée sur un onduleur. Les résultats d\'analyse sont affichés dans le local.',pieces:['d3']}
];
