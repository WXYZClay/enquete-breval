/* Interface
   Dossier à onglets, panneau latéral (mission, lieu, foyer) et carnet d'indices. */
let tab='Documents';
const card=p=>{const d=S.notes.includes(p.id);return`<article class="card" id="pc-${p.id}"><div class="ref">${p.ref}</div><h3>${p.title}</h3><div class="body">${p.body}</div><button class="btn${d?' done':''}" data-c="${p.id}">${d?'✓ Indice noté':'Noter l\'indice'}</button></article>`};
const where=id=>id==='m1'?'le bouton « Afficher le réseau d\'eau »':LOC.filter(l=>l.pieces.includes(id)).map(l=>l.name).join(' ou ');
const locked=p=>`<article class="card locked"><div class="ref">${p.tab==='Témoignages'?'Témoin':'Pièce'} non découverte</div><h3>???</h3><p class="body">À trouver : ${where(p.id)}.</p></article>`;
function fillCurves(){const C=[0,0,0,0,3,8,10,6,3,1,0],D=[2,3,4,5,6,7,8,9,10,11,12],EV={3:'orage',5:'fête'};
 document.querySelectorAll('.curve').forEach(c=>c.innerHTML=C.map((n,i)=>`<div class="col"><span class="ev">${EV[D[i]]||''}</span>${n?`<span>${n}</span>`:''}<div class="bar" style="height:${n*14}px"></div></div>`).join(''));
 document.querySelectorAll('.days').forEach(c=>c.innerHTML=D.map(d=>`<span>${d}/7</span>`).join(''))}
function renderTabs(){$('#tabs').innerHTML=TABS.map(t=>{const n=P.filter(p=>p.tab===t).length,d=P.filter(p=>p.tab===t&&S.found.includes(p.id)).length;return`<button role="tab" aria-selected="${t===tab}" data-t="${t}">${t} · ${d}/${n}</button>`}).join('')}
function renderCards(){$('#cards').innerHTML=P.filter(p=>p.tab===tab).map(p=>S.found.includes(p.id)?card(p):locked(p)).join('');fillCurves()}
function renderPanel(){
 const el=$('#panel');let s='';
 if(view.t==='mission'){
  s=`<h2>Votre mission</h2><div class="stats"><div class="stat"><b>31</b><span>cas déclarés</span></div><div class="stat"><b>2</b><span>hospitalisations</span></div><div class="stat"><b>6 j</b><span>du 6 au 11 juillet</span></div></div>
  <ul><li>Identifier l'agent responsable.</li><li>Trouver la source de contamination.</li><li>Expliquer comment elle s'est produite.</li><li>Recommander la mesure prioritaire.</li></ul>
  <p><b>Comment enquêter :</b> cliquez sur les repères « ? » de la carte pour entrer dans un lieu et discuter avec la personne qui s'y trouve : choisissez vos questions, chaque bonne question peut vous rapporter une pièce. Cliquez sur n'importe quelle maison pour consulter la fiche du foyer. Notez les indices utiles dans votre carnet.</p>
  <div class="prog"><span><b>${S.seen.length}</b> / ${LOC.length} lieux visités</span><span><b>${S.found.length}</b> / ${P.length} pièces trouvées</span><span><b>${S.houses.length}</b> foyers consultés</span></div>`;
 }else if(view.t==='loc'){
  const l=LOC.find(x=>x.id===view.id);
  const got=l.pieces.filter(id=>S.found.includes(id)),miss=l.pieces.length-got.length;
  s=`<button class="back" data-back>← Mission</button><h2>${l.name}</h2><p class="who">${l.who}</p><p>${l.intro}</p>
  <div class="found">${got.length?`<b>${got.length} pièce${got.length>1?'s':''} obtenue${got.length>1?'s':''} ici</b>${miss?`, et encore ${miss} à obtenir en posant d'autres questions`:''} :
  <div class="chips">${got.map(id=>{const p=P.find(x=>x.id===id);return`<button data-go="${id}"><span class="k">${p.tab==='Témoignages'?'Témoignage':p.tab==='Données'?'Données':'Document'}</span>${p.title}</button>`}).join('')}</div>`:`<b>Aucune pièce obtenue ici pour l'instant.</b> Posez d'autres questions.`}
  <div style="margin-top:10px"><button class="btn" data-talk="${l.id}">${DLG[l.id].pers?'Reprendre l\'entretien':'Retourner sur place'}</button></div></div>
  ${got.map(id=>card(P.find(p=>p.id===id))).join('')}`;
 }else{
  const fi=FICHE[view.i];
  s=`<button class="back" data-back>← Mission</button><h2>Foyer ${fi.nom}</h2><p class="who">${fi.q} · fiche du questionnaire porte-à-porte</p><div class="fiche">`+(fi.malade?`<p class="sick">Un cas dans ce foyer</p><dl><dt>Malade</dt><dd>${fi.malade}</dd><dt>Symptômes</dt><dd>depuis le ${fi.date} juillet</dd><dt>Fête du 5/7</dt><dd>${fi.fete?'Présent':'Absent'}</dd><dt>Eau bue</dt><dd>${fi.eau}</dd></dl>`:`<p class="well">Personne n'est malade dans ce foyer.</p>`)+`</div>
  <p class="mute" style="margin-top:12px">Consultez plusieurs foyers et comparez : où vivent les malades, ce qu'ils boivent, s'ils étaient à la fête. Le tableau complet est à la mairie et chez Mme Ferrand.</p>`;
 }
 el.innerHTML=s;fillCurves();
}
function renderNotes(){
 const n=S.notes.length;$('#count').textContent=`${n} indice${n>1?'s':''} noté${n>1?'s':''} sur ${P.length}`;
 $('#meter').style.width=(n/P.length*100)+'%';
 $('#notes').innerHTML=n?S.notes.map(id=>{const p=P.find(x=>x.id===id);return`<li><b>${esc(p.ref.split(' · ')[0])}</b> — ${esc(p.clue)}</li>`}).join(''):'<li class="mute">Aucun indice pour l\'instant. Explorez la carte.</li>';
}
function addNote(id){if(S.found.includes(id)&&!S.notes.includes(id)){S.notes.push(id);save();renderTabs();renderCards();renderPanel();renderNotes();renderQ()}}
$('#tabs').onclick=e=>{const b=e.target.closest('[data-t]');if(b){tab=b.dataset.t;renderTabs();renderCards()}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b)addNote(b.dataset.c);const tk=e.target.closest('[data-talk]');if(tk)openDialog(tk.dataset.talk);const g=e.target.closest('[data-go]');if(g){const c=document.getElementById('pc-'+g.dataset.go);if(c)c.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})}if(e.target.closest('[data-back]')){view={t:'mission'};drawMap();renderPanel()}});
