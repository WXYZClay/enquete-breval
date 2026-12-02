/* Carte du village
   Paysage, maisons, fiches des foyers, réseau d'eau et repères cliquables. */
const r=rng(7);
const grid=(xs,ys)=>ys.flatMap(y=>xs.map(x=>[x,y]));
const HB=grid([160,190,220,250,320,350,380,410,440],[155,190,230,265]);
const BB=grid([430,460,490,520,550,600,630,660,690,720],[335,372,410,447]);
const ALL=[...HB,...BB];
const shuffle=a=>{a=a.slice();for(let k=a.length-1;k>0;k--){const j=Math.floor(r()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a};
const FER=23;
const hbCases=[FER,...shuffle([...Array(36).keys()].filter(k=>k!==FER)).slice(0,26)];
const bbCases=[36,47,56,67];
const CASESET=new Set([...hbCases,...bbCases]);
/* fiches des foyers */
const NOMS=['Martin','Bernard','Dubois','Garnier','Robin','Faure','Petit','Durand','Lemoine','Moreau','Chevalier','Laurent','Lefèvre','Mercier','Blanc','David','Bertrand','Morel','Fournier','Girard','Bonnet','Dupont','Lambert','Fontaine','Rousseau','Vincent','Muller','Lefort','Guerin','Boyer','Gauthier','Perrin','Clément','Gaillard','Brun','Joly','Barre','Colin','Arnaud','Picard'];
const PRE=['Jeanne','Marc','Sylvie','Louis','Claire','Bruno','Inès','Hugo','Nadia','Pierre','Léa','Alain','Chloé','Michel','Emma','Yves','Sarah','Denis','Manon','René','Julie','Paul','Anne','Théo'];
const pool=shuffle([6,6,7,7,7,7,7,7,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,10,10,10,11]);
const FICHE={};
ALL.forEach((_,i)=>{FICHE[i]={nom:NOMS[(i*7+3)%NOMS.length],q:i<36?'Haut-Bourg':'Bas-Bourg'}});
hbCases.forEach((k,n)=>{const fi=FICHE[k];fi.malade=`${PRE[(k*5)%PRE.length]} ${fi.nom}, ${22+((k*13)%60)} ans`;fi.date=pool[n];fi.fete=n<14;fi.eau=n===20?'Eau en bouteille (mais lave ses légumes au robinet)':'Eau du robinet'});
Object.assign(FICHE[FER],{nom:'Ferrand',malade:'Paul Ferrand, 71 ans',fete:true,eau:'Eau du robinet (son épouse : bouteille, pas malade)'});
[['Duval','Lina Duval, 34 ans',7,true,'Robinet de l\'école du Haut-Bourg, où elle travaille'],['Marchal','Sophie Marchal, 26 ans',8,true,'Fontaine de la boulangerie du Haut-Bourg, où elle travaille'],['Petit','Agnès Petit, 48 ans',7,true,'Carafe d\'eau du robinet à la mairie, où elle travaille'],['Girard','Thomas Girard, 52 ans',6,false,'A déjeuné chez sa mère au Haut-Bourg le 4 juillet']].forEach(([n,m,d,f,e],k)=>Object.assign(FICHE[bbCases[k]],{nom:n,malade:m,date:d,fete:f,eau:e}));

const WOOD=[[604,10],[790,10],[790,196],[762,212],[724,204],[692,222],[652,210],[618,198],[598,168],[606,132],[592,96],[602,56]];
const TREES=(()=>{const t=[];for(let y=16;y<226;y+=14)for(let x=592;x<792;x+=14){const p=[x+(r()-.5)*9,y+(r()-.5)*9];if(PIP(p,WOOD))t.push([p[0],p[1],7+r()*5,Math.floor(r()*4)])}return t.sort((a,b)=>a[1]-b[1])})();
const FIELDS=[
 {p:[[8,126],[126,122],[124,198],[8,202]],f:'pWheat'},{p:[[8,208],[124,204],[126,288],[8,290]],f:'pSoil'},
 {p:[[320,10],[440,10],[436,98],[322,102]],f:'pWheat'},{p:[[446,10],[578,10],[584,94],[442,98]],f:'pCrop'},
 {p:[[8,324],[300,321],[302,378],[8,380]],f:'pCrop'},{p:[[8,388],[150,387],[152,448],[8,450]],f:'pWheat'},{p:[[158,387],[302,386],[304,448],[156,448]],f:'pSoil'}];
const HEDGE=(()=>{const t=[];FIELDS.forEach(({p})=>[[p[1],p[2]],[p[2],p[3]]].forEach(([a,b])=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let s=0;s<d;s+=8)if(r()>.12)t.push([a[0]+(b[0]-a[0])*s/d+(r()-.5)*2,a[1]+(b[1]-a[1])*s/d+(r()-.5)*2,3+r()*2,Math.floor(r()*4)])}));
 for(let x=6;x<800;x+=11){if(x>550&&x<610)continue;t.push([x,464+r()*6+(x>420&&x<640?6:0),4+r()*3,Math.floor(r()*4)])}return t.sort((a,b)=>a[1]-b[1])})();
let netOn=false;
const BASE=`<defs>
  <pattern id="pWheat" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><rect width="9" height="9" fill="var(--wheat)"/><path d="M0 4.5H9" stroke="var(--wheatLine)" stroke-width="1.6"/></pattern>
  <pattern id="pSoil" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)"><rect width="8" height="8" fill="var(--soil)"/><path d="M0 4H8" stroke="var(--soilLine)" stroke-width="2.6"/></pattern>
  <pattern id="pCrop" width="9" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(88)"><rect width="9" height="8" fill="var(--crop)"/><path d="M1 4H8" stroke="var(--cropLine)" stroke-width="3.4" stroke-linecap="round"/></pattern>
  <pattern id="pGrass" width="16" height="14" patternUnits="userSpaceOnUse"><rect width="16" height="14" fill="var(--pre)"/><path d="M2 10l1.5-3.5l1.5 3.5M10 4l1.5-3.5l1.5 3.5M12 13l1-2.5l1 2.5" fill="none" stroke="var(--grassLine)" stroke-width="1"/></pattern>
 </defs>
 <rect width="800" height="520" class="meadow"/>
 ${[150,120,92,66,42].map(rr=>`<ellipse cx="85" cy="30" rx="${rr*1.5}" ry="${rr}" class="contour"/>`).join('')}
 ${FIELDS.map(({p,f})=>`<path d="M${p.join('L')}Z" fill="url(#${f})" class="field"/>`).join('')}
 <path d="M8 8H232L214 112Q120 122 8 104Z" fill="url(#pGrass)"/>
 <path d="M8 8H232L214 112Q120 122 8 104Z" class="fence"/><path d="M8 8H232L214 112Q120 122 8 104Z" class="posts"/>
 <rect x="186" y="66" width="18" height="7" rx="2" fill="var(--water)" stroke="var(--fence)" stroke-width="1.2"/>
 ${HEDGE.map(tree).join('')}
 ${cowSVG(60,70,.26,{v:0,sw:1})}${cowSVG(112,94,.26,{flip:1,graze:1,v:1,sw:1})}${cowSVG(156,60,.26,{graze:1,v:2,sw:1})}${cowSVG(92,46,.24,{flip:1,v:2,sw:1})}${cowSVG(180,98,.26,{v:1,graze:1,sw:1})}
 ${L(22,30,'Pré du Moulin','font-weight="700"')}
 <path d="M${WOOD.join('L')}Z" class="woodbase" stroke="var(--t1)" stroke-width="14" stroke-linejoin="round"/>
 ${TREES.map(tree).join('')}
 ${L(696,118,'Bois de la Garenne','text-anchor="middle" font-style="italic" font-weight="600"')}
 <path d="M0 478C120 466 200 498 320 486S520 468 620 484S740 498 800 480V520H0Z" class="river"/>
 ${L(110,508,'La Lèze','font-style="italic" class="lbl riv"')}
 <path d="M-10 308C150 302 300 300 420 300S650 292 810 284" class="road main"/>
 <path d="M285 300V128M150 172H500M150 247H500M150 172V300M575 300V500M420 353H745M420 428H745M745 290V428M262 90V128H285" class="road"/>
 <path d="M565 470V496M585 470V496" stroke="var(--ink)" stroke-width="2"/>
 <rect x="246" y="30" width="36" height="22" rx="2" class="roof"/><path d="M246 41H282" class="ridge"/><rect x="254" y="58" width="26" height="18" rx="2" class="roof"/><path d="M267 58V76" class="ridge"/>
 ${L(286,46,'Ferme Roux','font-size="12"')}`;
function drawMap(){
 let s=BASE;
 if(netOn)s+=`<rect x="136" y="132" width="390" height="152" rx="16" class="zone z2"/><rect x="408" y="322" width="350" height="142" rx="16" class="zone z1"/>
  <path d="M285 132V300M150 172H500M150 247H500M150 172V247" class="pipe p2"/><path d="M745 312V428H420M745 353H420M600 353V428" class="pipe p1"/>`;
 s+=ALL.map(([x,y],i)=>`<g class="house${view.t==='house'&&view.i===i?' sel':''}${S.houses.includes(i)?' vis':''}" data-h="${i}"><rect x="${x-9}" y="${y-7}" width="18" height="14" rx="1.5" class="roof"/><path d="M${x-8} ${y}H${x+8}" class="ridge"/>${CASESET.has(i)?`<circle cx="${x}" cy="${y}" r="5.5" class="case"/>`:''}</g>`).join('');
 s+=`<rect x="472" y="150" width="34" height="22" rx="2" class="pub"/>${L(512,166,'École')}
 <rect x="472" y="196" width="26" height="20" rx="2" class="pub"/>${L(504,211,'Boulangerie')}
 <rect x="472" y="240" width="30" height="22" rx="2" class="pub"/>${L(508,256,'Mairie')}
 <rect x="318" y="318" width="44" height="28" rx="3" class="pub"/>${L(340,364,'Salle des fêtes','text-anchor="middle"')}
 <rect x="374" y="398" width="30" height="22" rx="2" class="pub"/><path d="M389 402V416M382 409H396" stroke="var(--bg)" stroke-width="3"/>${L(389,436,'Cabinet médical','text-anchor="middle"')}
 <circle cx="285" cy="112" r="5" class="spring"/><rect x="266" y="118" width="38" height="22" rx="4" fill="var(--blue)"/><text x="285" y="134" text-anchor="middle" font-size="12" fill="#fff" font-weight="700">R2</text>
 ${L(312,116,'Source du Moulin','font-weight="600"')}
 <rect x="726" y="290" width="38" height="22" rx="4" fill="var(--soft)"/><text x="745" y="306" text-anchor="middle" font-size="12" fill="#fff" font-weight="700">R1</text>
 ${L(720,306,'Forage','text-anchor="end" font-weight="600"')}
 ${L(318,294,'Haut-Bourg · 180 hab.','font-size="16" font-weight="700"')}
 ${L(580,319,'Bas-Bourg · 240 hab.','font-size="16" font-weight="700" text-anchor="middle"')}
 <g transform="translate(612,256)"><circle r="17" class="compass"/><path d="M0 -13L5 3H-5Z" fill="var(--red)"/><path d="M0 13L5 -3H-5Z" fill="var(--soft)"/><text y="-21" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">N</text></g>
 <g transform="translate(644,262)"><path d="M0 0H100" stroke="var(--ink)" stroke-width="3"/><path d="M0 -4V4M50 -3V3M100 -4V4" stroke="var(--ink)" stroke-width="2"/>${L(104,4,'100 m','font-size="12"')}</g>`;
 s+=LOC.map(l=>{const v=S.seen.includes(l.id),all=l.pieces.every(p=>S.found.includes(p)),seen=v&&all;return`<g class="pin${seen?' seen':''}${v&&!all?' part':''}${view.t==='loc'&&view.id===l.id?' sel':''}" data-loc="${l.id}" transform="translate(${l.x},${l.y})" tabindex="0" role="button" aria-label="${l.name}${seen?' (visité)':''}"><circle r="10" class="pulse"/><circle r="15" fill="transparent"/><circle r="10" class="pinc"/><text text-anchor="middle" y="4">${seen?'✓':v?'…':'?'}</text></g>`}).join('');
 s+=`<g class="pin${S.egg?' seen':''}" data-egg="1" transform="translate(700,82)" tabindex="0" role="button" aria-label="Bois de la Garenne${S.egg?' (visité)':''}"><circle r="10" class="pulse"/><circle r="15" fill="transparent"/><circle r="10" class="pinc"/><text text-anchor="middle" y="4">${S.egg?'✓':'?'}</text></g>`;
 $('#map').innerHTML=s;
}
function openLoc(id){if(!S.seen.includes(id))S.seen.push(id);save();openDialog(id)}
function openHouse(i){if(!S.houses.includes(i))S.houses.push(i);view={t:'house',i};save();drawMap();renderPanel();scrollPanel()}
function scrollPanel(){if(window.innerWidth<760)$('#panel').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})}
$('#map').addEventListener('click',e=>{const p=e.target.closest('[data-loc]');if(p)return openLoc(p.dataset.loc);if(e.target.closest('[data-egg]'))return openEgg();const h=e.target.closest('[data-h]');if(h)openHouse(+h.dataset.h)});
$('#map').addEventListener('keydown',e=>{if(e.target.closest('[data-egg]')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();return openEgg()}const p=e.target.closest('[data-loc]');if(p&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openLoc(p.dataset.loc)}});
$('#toggleNet').onclick=e=>{netOn=!netOn;e.target.setAttribute('aria-pressed',netOn);e.target.textContent=netOn?'Masquer le réseau d\'eau':'Afficher le réseau d\'eau';if(netOn&&!S.found.includes('m1')){S.found.push('m1');save();renderAll()}else drawMap()};
