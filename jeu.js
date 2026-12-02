/* Déductions et lancement du jeu
   Trois chances, fins d'échec, rapport final, bouton recommencer et premier affichage. */
const MAXERR=3;
function renderQ(){
 const errs=Q.reduce((n,x,i)=>n+(S.ans[i]?S.ans[i].tried.filter(j=>j!==x.a).length:0),0);
 const failed=errs>=MAXERR;
 const solved=Q.filter((x,i)=>S.ans[i]&&S.ans[i].tried.includes(x.a)).length;
 $('#lives').innerHTML=`<span>Chances restantes</span>${[0,1,2].map(k=>`<i class="${k<MAXERR-errs?'':'lost'}" aria-hidden="true"></i>`).join('')}<span class="mute">${Math.max(0,MAXERR-errs)} sur ${MAXERR}</span>`;
 let html='',open=true;
 Q.forEach((x,i)=>{
  const a=S.ans[i];
  if(!open){html+=`<div class="q"><h3>Déduction ${i+1}</h3><p class="hint">Résolvez la déduction précédente pour débloquer celle-ci.</p></div>`;return}
  html+=`<div class="q"><h3>Déduction ${i+1} · ${x.q}</h3>${S.notes.length<4&&i===0?'<p class="hint">Conseil : visitez quelques lieux et notez des indices avant de répondre.</p>':''}
  <div class="opts">${S.order[i].map(j=>{const o=x.o[j];let c='';if(a&&a.tried.includes(j))c=j===x.a?'right':'wrong';return`<button data-q="${i}" data-o="${j}" class="${c}"${failed||(a&&a.tried.includes(x.a))?' disabled':''}>${o}</button>`}).join('')}</div>
  <div class="fb${a&&a.tried.length?' on':''}">${a&&a.tried.length?(a.tried.includes(x.a)?'<b>Exact.</b> '+x.why:failed?'<b>Erreur.</b> Vous n\'avez plus de chance.':`<b>Erreur.</b> Relisez vos indices. Il vous reste ${MAXERR-errs} chance${MAXERR-errs>1?'s':''}.`):''}</div></div>`;
  if(!(a&&a.tried.includes(x.a)))open=false;
 });
 $('#questions').innerHTML=html;
 const FL=$('#fail');FL.classList.toggle('on',failed);
 if(failed&&!S.failEnd){S.failEnd=Math.random()<.5?'juge':'transfert';save()}
 if(failed)FL.innerHTML=S.failEnd==='juge'
  ?`<span class="stamp">Classée sans suite</span><h2>La juge clôt le dossier</h2><p>Trois conclusions erronées en si peu de temps : la juge d'instruction estime que l'enquête n'apporte aucun élément solide et la <b>classe sans suite</b>. Pendant ce temps, l'eau du Haut-Bourg continue de couler du robinet.</p><p class="mute">Déductions résolues : ${solved} / ${Q.length}.</p><button class="btn" data-restart>Reprendre l'enquête depuis le début</button>`
  :`<span class="stamp">Dossier transféré</span><h2>L'enquête est confiée à un autre enquêteur</h2><p>Trois erreurs de raisonnement ont fait douter votre hiérarchie. Le dossier est <b>confié à un collègue</b>, qui reprendra vos notes pour aller au bout.</p><p class="mute">Déductions résolues : ${solved} / ${Q.length}.</p><button class="btn" data-restart>Reprendre l'enquête depuis le début</button>`;
 const done=Q.every((x,i)=>S.ans[i]&&S.ans[i].tried.includes(x.a));
 const first=Q.filter((x,i)=>S.ans[i]&&S.ans[i].tried[0]===x.a).length;
 const R=$('#report');R.classList.toggle('on',done);
 if(done)R.innerHTML=`<span class="stamp">Dossier résolu</span><h2>Rapport d'investigation</h2>
 <p><b>Conclusion :</b> épidémie de campylobactériose d'origine hydrique touchant le secteur desservi par le réservoir R2 (Haut-Bourg).</p>
 <p><b>Chaîne causale :</b> orage du 3–4 juillet → coupure de courant et arrêt de la chloration de R2, sans alarme → ruissellement des déjections du troupeau du pré du Moulin vers le captage → distribution d'une eau contaminée et non désinfectée → cas du 6 au 11 juillet.</p>
 <p><b>Fausse piste écartée :</b> le buffet de la fête. Même taux d'attaque chez les participants et les non-participants du Haut-Bourg, et presque aucun cas parmi les convives du Bas-Bourg.</p>
 <p><b>Mesures :</b> restriction d'usage de l'eau au Haut-Bourg, distribution de bouteilles, rechloration et purge, contrôles quotidiens ; ensuite, alarme sur onduleur pour la pompe et périmètre de protection du captage interdit au pâturage.</p>
 <p class="mute">Bonnes réponses du premier coup : ${first} / ${Q.length} · Lieux visités : ${S.seen.length} / ${LOC.length} · Indices notés : ${S.notes.length} / ${P.length}</p>`;
}
$('#questions').onclick=e=>{const b=e.target.closest('[data-q]');if(!b||b.disabled)return;const i=+b.dataset.q,j=+b.dataset.o;
 S.ans[i]=S.ans[i]||{tried:[]};if(!S.ans[i].tried.includes(j))S.ans[i].tried.push(j);save();renderQ()};
const restart=()=>{S={notes:[],ans:{},found:[],seen:[],houses:[],asked:{},...newGame(S.ok)};applyGame();view={t:'mission'};save();netOn=false;$('#toggleNet').setAttribute('aria-pressed','false');$('#toggleNet').textContent='Afficher le réseau d\'eau';renderAll()};
$('#reset').onclick=restart;
document.addEventListener('click',e=>{if(e.target.closest('[data-restart]')){restart();document.getElementById('map').scrollIntoView({behavior:'smooth',block:'start'})}});

function renderAll(){drawMap();renderTabs();renderCards();renderPanel();renderNotes();renderQ()}
renderAll();
