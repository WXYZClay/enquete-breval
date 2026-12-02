/* Easter egg du bois de la Garenne
   Un clic sur la forêt de la carte : scène de nuit, une créature s'approche par à-coups,
   bondit vers le joueur, puis retour automatique sur la carte. */
const EGG={el:null,timers:[]};
function eggScene(){
 const trunk=(x,w,h,c,lean=0)=>`<path d="M${x-w/2} 540L${x-w/2+lean} ${540-h}H${x+w/2+lean}L${x+w/2} 540Z" fill="${c}"/>`;
 const far=[...Array(16)].map((_,k)=>trunk(30+k*62,14+(k*7)%10,330,'#152231',(k%3-1)*6)).join('');
 const mid=[...Array(9)].map((_,k)=>trunk(60+k*112,26+(k*5)%14,420,'#0d1622',(k%2?8:-6))).join('');
 const near=trunk(30,80,560,'#05080d',14)+trunk(940,70,560,'#05080d',-14)+trunk(160,50,560,'#070b11',-6)+trunk(850,40,560,'#070b11',8);
 const fog=[0,1,2].map(k=>`<ellipse class="fog f${k}" cx="${200+k*280}" cy="${400+k*25}" rx="380" ry="46" fill="#cfe0ef" opacity=".07"/>`).join('');
 return `<defs>
  <linearGradient id="nuit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1724"/><stop offset="1" stop-color="#03060a"/></linearGradient>
  <filter id="lueur" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 </defs>
 <rect width="960" height="540" fill="url(#nuit)"/><circle cx="760" cy="80" r="26" fill="#d9e4ee" opacity=".55"/>
 ${far}<rect y="430" width="960" height="110" fill="#04070b"/>${mid}${fog}
 <g class="bete" transform="translate(480,440)"><g class="corps"><g class="marche">
  <g class="bras bg"><path d="M-34 -150C-60 -110-76 -40-92 40" stroke="#020305" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-92 40l-10 22M-92 40l2 24M-92 40l12 20" stroke="#020305" stroke-width="6" stroke-linecap="round"/></g>
  <g class="bras bd"><path d="M34 -150C60 -110 76 -40 92 40" stroke="#020305" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M92 40l10 22M92 40l-2 24M92 40l-12 20" stroke="#020305" stroke-width="6" stroke-linecap="round"/></g>
  <path d="M-58 60C-66 -10-78 -90-62 -160C-54 -210-30 -246 0 -246S54 -210 62 -160C78 -90 66 -10 58 60L44 40 34 64 20 42 8 66-6 42-18 64-30 40-44 62Z" fill="#020305" stroke="#1e2c3d" stroke-width="2"/>
  <g class="tete">
   <path d="M-40 -232L-58 -282L-24 -244ZM40 -232L58 -282L24 -244Z" fill="#020305"/>
   <g class="yeux" filter="url(#lueur)"><ellipse cx="-20" cy="-196" rx="11" ry="6" fill="#ffe14a"/><ellipse cx="20" cy="-196" rx="11" ry="6" fill="#ffe14a"/></g>
   <path class="sourire" d="M-24 -168Q0 -152 24 -168" stroke="#c9c2a8" stroke-width="2.5" fill="none" stroke-dasharray="3 3"/>
   <g class="gueule"><path d="M-32 -172Q0 -110 32 -172Q0 -160-32 -172Z" fill="#3a0c0c"/><path d="M-28 -170l5 10 5-9 5 10 5-10 5 10 5-10 5 10 5-9 4 8" stroke="#e9e3cf" stroke-width="2.5" fill="none" stroke-linejoin="round"/></g>
  </g>
 </g></g></g>
 ${near}<rect class="noir" width="960" height="540" fill="#000"/>`;
}
function openEgg(){
 if(EGG.el)return;
 S.egg=true;save();
 const d=document.createElement('div');d.className='egg';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Bois de la Garenne');
 d.innerHTML=`<svg viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${eggScene()}</svg><p class="egg-txt" aria-live="polite"></p><button class="x" aria-label="Fuir le bois">×</button>`;
 document.body.appendChild(d);document.body.style.overflow='hidden';EGG.el=d;
 const svg=d.querySelector('svg'),txt=d.querySelector('.egg-txt');
 const at=(ms,fn)=>EGG.timers.push(setTimeout(fn,ms));
 const say=t=>{txt.textContent=t};
 d.querySelector('.x').onclick=closeEgg;d.addEventListener('keydown',e=>{if(e.key==='Escape')closeEgg()});d.querySelector('.x').focus({preventScroll:true});
 if(RM){svg.classList.add('vue');say('Deux yeux jaunes vous fixent entre les arbres… Vous rebroussez chemin en courant.');at(3000,closeEgg);return}
 say('Vous vous enfoncez dans le bois de la Garenne…');
 at(1400,()=>{svg.classList.add('vue');say('… Deux yeux brillent entre les arbres.')});
 at(3000,()=>{svg.classList.add('approche');say('Quelque chose vous observe. Et ça se rapproche.')});
 at(6200,()=>{svg.classList.add('bond');say('')});
 at(6650,()=>svg.classList.add('fin'));
 at(7300,closeEgg);
}
function closeEgg(){
 EGG.timers.forEach(clearTimeout);EGG.timers=[];
 if(!EGG.el)return;EGG.el.remove();EGG.el=null;document.body.style.overflow='';
 view={t:'mission'};renderAll();
 $('#map').scrollIntoView({behavior:'auto',block:'center'});
}
