/* Scénario · dialogues
   Pour chaque lieu : personnage, décor, réplique d'accueil, questions possibles et pièces qu'elles débloquent. */
const DLG={
 cabinet:{who:'Dr Hélène Morvan',pers:'morvan',x:560,scene:'cabinet',front:'cabinetFront',
  intro:["Ah, vous voilà enfin. Asseyez-vous, je n'ai pas beaucoup de temps : la salle d'attente est pleine depuis une semaine."],
  topics:[
   {q:"Qui sont vos malades ?",a:["Les premiers sont arrivés le 6 au matin. Fièvre, crampes, diarrhées, parfois très violentes.","Presque tous habitent le Haut-Bourg. Les quatre du Bas-Bourg ? Trois travaillent là-haut : l'animatrice du centre de loisirs, une vendeuse de la boulangerie et la secrétaire de mairie."],gives:['t1']},
   {q:"Avez-vous fait faire des analyses ?",a:["J'ai envoyé quatorze prélèvements de selles au laboratoire. Les résultats sont arrivés hier.","Tenez, gardez la copie. Je vous ai aussi imprimé la fiche technique sur la bactérie en question."],gives:['d1','d2']},
   {q:"Quand les symptômes ont-ils commencé ?",a:["J'ai noté la date de début pour chaque patient. Trois cas le 6, ça grimpe jusqu'au 8, puis plus rien après le 11.","Voilà le relevé, je l'ai mis sous forme de courbe."],gives:['e3']},
   {q:"Le maire accuse le buffet de la fête…",a:["Le maire parle beaucoup. Moi, je constate.","Une intoxication par un buffet, ça frappe tout le monde dans les heures qui suivent, presque en même temps. Ici, les cas s'étalent sur six jours. Faites le calcul."],gives:[]}],
  bye:"Revenez me voir si vous trouvez quelque chose. Et faites vite."},
 mairie:{who:'Gérard Pastor, maire',pers:'pastor',x:600,scene:'mairie',front:'mairieFront',
  intro:["Entrez, entrez. Je vous préviens : cette affaire est montée en épingle. Une petite gastro après un banquet, il n'y a pas de quoi alerter la région."],
  topics:[
   {q:"Que s'est-il passé, selon vous ?",a:["C'est le traiteur, voyons ! La salade de riz est restée au soleil, j'en suis certain.","Tout le monde était à la fête le 5 au soir. Notre eau, elle, est contrôlée chaque année. Inutile d'affoler la population."],gives:['t2']},
   {q:"Avez-vous la liste des participants à la fête ?",a:["Ma secrétaire a tout recoupé avant de tomber malade, la pauvre : qui était à la fête, qui n'y était pas, et qui est malade.","Tenez. Vous verrez que ça confirme ce que je dis."],gives:['e1']},
   {q:"S'est-il passé autre chose ces jours-là ?",a:["Rien de spécial… Ah si, l'orage, dans la nuit du 3 au 4. Des trombes d'eau, des coupures de courant. Le bulletin météo est affiché dans le hall, prenez-en une copie.","Mais enfin, la pluie ne rend pas les gens malades !"],gives:['d5']},
   {q:"D'où vient l'eau du village ?",a:["De deux réservoirs. Le forage pour le Bas-Bourg, la source du Moulin pour le Haut-Bourg. Une eau magnifique, notre source.","C'est Lucien, l'agent des eaux, qui s'en occupe. Il n'est pas très bavard, mais il est sérieux."],gives:[]}],
  bye:"Bon. Faites votre travail, mais discrètement, hein ?"},
 salle:{who:'Yannick Le Goff, traiteur',pers:'legoff',x:470,scene:'salle',front:'salleFront',
  intro:["Vous êtes de la santé publique ? Parfait. Je veux qu'on me lave de tout soupçon, mon commerce est en train de couler."],
  topics:[
   {q:"Comment le buffet était-il conservé ?",a:["En vitrine réfrigérée, à 4 °C, du début à la fin. J'ai même les relevés du thermomètre.","La salade de riz n'a jamais vu le soleil, quoi qu'en dise le maire."],gives:[]},
   {q:"Qui a mangé quoi ?",a:["Tout le monde a mangé la même chose : salade de riz, taboulé, poulet rôti, tartes.","Les gens du Bas-Bourg aussi ! Et chez eux, presque personne n'est malade. Expliquez-moi ça."],gives:['t3']},
   {q:"Avez-vous utilisé l'eau du village ?",a:["Pour rincer quelques verres ici, oui. Mais tous les plats sont préparés dans mon laboratoire, en ville, à vingt kilomètres."],gives:[]}],
  bye:"Trouvez le vrai coupable. Je compte sur vous."},
 boul:{who:'Karim Benali, boulanger',pers:'benali',x:480,scene:'boul',front:'boulFront',
  intro:["Bonjour… Excusez ma mine, je me relève à peine. Trois jours avec une fièvre de cheval."],
  topics:[
   {q:"Étiez-vous à la fête du 5 juillet ?",a:["La fête ? Non, j'étais au fournil, comme chaque soir. Le pain ne se fait pas tout seul.","Pourtant, je suis tombé malade le 7. Je bois l'eau du robinet, et je pétris avec, évidemment."],gives:['t4']},
   {q:"Quelqu'un d'autre est malade ici ?",a:["Sophie, ma vendeuse. Elle habite en bas, au Bas-Bourg, mais elle remplit sa bouteille au robinet du magasin toute la journée."],gives:[]},
   {q:"Votre pain pourrait-il être en cause ?",a:["Le pain cuit à 250 degrés. Aucune bactérie ne survit à mon four, je vous le garantis.","Et les clients du Bas-Bourg achètent exactement le même pain."],gives:[]}],
  bye:"Bon courage. Prenez un croissant, c'est offert."},
 ecole:{who:'Lina Duval, animatrice',pers:'duval',x:480,scene:'ecole',front:'ecoleFront',
  intro:["Bonjour ! Pardon pour le désordre, les enfants viennent de partir. Je suis encore un peu faible, alors j'y vais doucement."],
  topics:[
   {q:"Vous habitez le Haut-Bourg ?",a:["Non, j'habite le Bas-Bourg. Mais tout l'été, j'anime le centre de loisirs ici, à l'école du Haut-Bourg."],gives:[]},
   {q:"Que buvez-vous pendant la journée ?",a:["Avec la chaleur, je remplissais ma gourde au robinet de la cour, plusieurs fois par jour.","Mon mari, lui, ne monte jamais ici. Il boit l'eau de chez nous, en bas. Il va très bien."],gives:['t8']},
   {q:"Des enfants sont-ils malades ?",a:["Plusieurs, surtout ceux du Haut-Bourg. Ceux qui apportent leur bouteille de la maison n'ont rien eu, c'est curieux."],gives:[]}],
  bye:"J'espère que vous trouverez vite. Les parents sont inquiets."},
 ferrand:{who:'Odile Ferrand',pers:'ferrand',x:560,scene:'ferrand',front:'ferrandFront',
  intro:["Entrez, je vous en prie. Paul se repose dans la chambre, il est encore faible. Je vous sers un verre ? J'ai de l'eau en bouteille."],
  topics:[
   {q:"Votre mari a été malade ?",a:["Trois jours au lit. On était tous les deux à la fête, on a mangé exactement les mêmes plats.","Lui boit l'eau du robinet. Moi, je ne bois que de l'eau en bouteille depuis des années. Et moi, rien du tout."],gives:['t5']},
   {q:"Vous avez participé au questionnaire du quartier ?",a:["Oui, j'ai fait le porte-à-porte avec la stagiaire de la région. On a demandé à chacun ce qu'il boit d'habitude.","Voilà le tableau. Les chiffres parlent d'eux-mêmes."],gives:['e2']},
   {q:"Pourquoi l'eau en bouteille ?",a:["Une vieille habitude. Après les grosses pluies, l'eau du robinet est parfois un peu trouble, ici en haut. Ça ne m'a jamais plu."],gives:[]}],
  bye:"Prenez soin de vous. Et faites attention à ce que vous buvez."},
 ferme:{who:'Martine Roux, éleveuse',pers:'roux',x:420,scene:'ferme',
  intro:["Bonjour. Regardez où vous mettez les pieds, c'est boueux de partout depuis l'orage."],
  topics:[
   {q:"Où se trouve votre troupeau ?",a:["Fin juin, je l'ai monté au pré du Moulin. L'herbe y est meilleure l'été.","C'est juste au-dessus de la source, oui."],gives:[]},
   {q:"Comment s'est passé l'orage chez vous ?",a:["Un déluge. Ça ruisselait de partout, une vraie rivière de boue qui descendait du pré vers le captage.","J'ai eu peur pour mes bêtes, mais elles n'ont rien eu."],gives:['t6']},
   {q:"Vos vaches sont-elles malades ?",a:["Elles se portent comme des charmes. Le vétérinaire est passé le mois dernier.","Il m'a expliqué qu'une vache peut porter des microbes dans l'intestin sans être malade elle-même."],gives:[]},
   {q:"Vendez-vous du lait cru au village ?",a:["Non. Tout part à la laiterie coopérative, qui le pasteurise. Je n'en vends pas une goutte ici."],gives:[]}],
  bye:"Si vous montez au pré, refermez bien la barrière derrière vous."},
 pre:{who:'Vous',pers:null,scene:'pre',
  intro:["Le pré descend en pente douce vers la source du Moulin. Le troupeau broute, indifférent à votre présence."],
  topics:[
   {q:"Examiner la clôture",a:["La clôture passe à une trentaine de mètres seulement du petit bâtiment de captage.","Aucun panneau n'indique de périmètre de protection."],gives:[]},
   {q:"Suivre les traces de boue",a:["Des traînées de boue mêlée de bouses descendent du pré, passent sous la clôture et filent jusqu'au regard de la source.","Vous prenez des photos et rédigez un constat."],gives:['o1']}],
  bye:"Vous redescendez vers le village."},
 r2:{who:'Lucien Barbet, agent des eaux',pers:'barbet',x:480,scene:'r2',
  intro:["… Bonjour. C'est la mairie qui vous envoie ? Entrez. Attention à la tête, c'est bas."],
  topics:[
   {q:"Quel quartier cette station alimente-t-elle ?",a:["R2 capte la source du Moulin et alimente tout le Haut-Bourg. Le Bas-Bourg, c'est R1, le forage, de l'autre côté du village."],gives:[]},
   {q:"Pourquoi ce voyant rouge ?",a:["… La pompe à chlore. Normalement, elle m'envoie un SMS si elle s'arrête. Là, rien. Je ne l'ai découvert que le 9, en passant.","Regardez le journal de l'automate : elle s'est arrêtée la nuit de l'orage."],gives:['t7','d4']},
   {q:"L'eau a-t-elle été analysée ?",a:["Le laboratoire est venu prélever le 9, ici et au forage. Les résultats sont arrivés ce matin.","… Pour R2, ce n'est pas bon."],gives:['d3']}],
  bye:"Je l'ai relancée, la pompe. J'aurais dû m'en rendre compte plus tôt… Je sais."},
 r1:{who:'Vous',pers:null,scene:'r1',
  intro:["Le local du forage est propre et silencieux. La pompe ronronne, un voyant vert clignote."],
  topics:[
   {q:"Examiner la pompe à chlore",a:["Ici, la pompe de chloration est branchée sur un onduleur : en cas de coupure de courant, une batterie prend le relais.","Le compteur indique un dosage continu, sans interruption."],gives:[]},
   {q:"Lire la feuille affichée au mur",a:["Les résultats d'analyse du 9 juillet sont punaisés au mur, pour les deux réservoirs. Vous en faites une copie."],gives:['d3']}],
  bye:"Vous refermez la porte du local."}
};
