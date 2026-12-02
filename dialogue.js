/* Moteur de dialogue
   File de répliques, effet machine à écrire, choix des questions et déblocage des pièces. */
const D={loc:null,queue:[],timer:null,mouth:null,typing:false,full:''};
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const dlgEl=$('#dlg');
function openDialog(id){
 const d=DLG[id];D.loc=id;S.asked=S.asked||{};S.asked[id]=S.asked[id]||[];
 $('#scene').innerHTML=SCENE[d.scene]+(d.pers?person(PERS[d.pers],d.x):'')+(d.front?SCENE[d.front]:'')+`<defs><radialGradient id="vg" cx="50%" cy="45%" r="75%"><stop offset="60%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".38"/></radialGradient></defs><rect width="960" height="540" fill="url(#vg)"/>`;
 $('#dlgPlace').textContent=LOC.find(l=>l.id===id).name;
 dlgEl.hidden=false;document.body.style.overflow='hidden';
 D.queue=(S.asked[id].length?["Vous revoilà. Que voulez-vous savoir de plus ?"]:d.intro).map(t=>({who:d.who,text:t}));
 if(!d.pers&&S.asked[id].length)D.queue=[{who:'Vous',text:'Vous revenez sur les lieux.'}];
 next();
}
function type(line){
 const d=DLG[D.loc],sp=line.who!=='Vous'&&line.who!=='Dossier'&&d.pers;
 $('#dlgName').textContent=line.who;$('#dlgName').className='nm'+(line.who==='Vous'?' me':line.who==='Dossier'?' sys':'');
 $('#dlgCh').innerHTML='';const T=$('#dlgText');D.full=line.text;
 if(RM){T.textContent=line.text;return done()}
 let i=0;D.typing=true;T.textContent='';
 if(sp)D.mouth=setInterval(()=>$('#scene').classList.toggle('mo-on'),120);
 D.timer=setInterval(()=>{i+=2;T.textContent=line.text.slice(0,i);if(i>=line.text.length)done()},24);
}
function done(){clearInterval(D.timer);clearInterval(D.mouth);$('#scene').classList.remove('mo-on');D.typing=false;$('#dlgText').textContent=D.full;
 if(D.queue.length)$('#dlgCh').innerHTML='<button class="nx" data-next>Suite ▸</button>';
 else if(D.closing)$('#dlgCh').innerHTML='<button class="nx" data-next>Quitter ▸</button>';
 else choices();
 const b=$('#dlgCh button');if(b)b.focus({preventScroll:true});
}
function next(){const l=D.queue.shift();if(l)type(l);else choices()}
function choices(){
 const d=DLG[D.loc],asked=S.asked[D.loc];
 $('#dlgCh').innerHTML=d.topics.map((t,i)=>`<button data-topic="${i}" class="${asked.includes(i)?'asked':''}">${t.q}${asked.includes(i)?' <span>déjà demandé</span>':''}</button>`).join('')+`<button class="end" data-endtalk>${d.pers?'Terminer l\'entretien':'Partir'}</button>`;
 const b=$('#dlgCh button');if(b)b.focus({preventScroll:true});
}
function ask(i){
 const d=DLG[D.loc],t=d.topics[i];if(!S.asked[D.loc].includes(i))S.asked[D.loc].push(i);
 D.queue=[];if(d.pers)D.queue.push({who:'Vous',text:t.q});
 t.a.forEach(x=>D.queue.push({who:d.who,text:x}));
 const fresh=t.gives.filter(id=>!S.found.includes(id));
 fresh.forEach(id=>{S.found.push(id);D.queue.push({who:'Dossier',text:'Pièce ajoutée au dossier : '+P.find(p=>p.id===id).title})});
 save();next();
}
function closeDialog(withBye){
 if(withBye&&!D.closing){D.closing=true;D.queue=[{who:DLG[D.loc].who,text:DLG[D.loc].bye}];next();return}
 clearInterval(D.timer);clearInterval(D.mouth);D.closing=false;dlgEl.hidden=true;document.body.style.overflow='';
 view={t:'loc',id:D.loc};renderAll();scrollPanel();
 const pin=document.querySelector(`[data-loc="${D.loc}"]`);if(pin)pin.focus({preventScroll:true});
}
dlgEl.addEventListener('click',e=>{
 if(e.target.closest('#dlgClose'))return closeDialog(false);
 const tp=e.target.closest('[data-topic]');if(tp)return ask(+tp.dataset.topic);
 if(e.target.closest('[data-endtalk]'))return closeDialog(true);
 if(e.target.closest('[data-next]')){if(D.closing&&!D.queue.length)return closeDialog(false);return next()}
 if(D.typing&&e.target.closest('.box,.stage'))done();
});
dlgEl.addEventListener('keydown',e=>{if(e.key==='Escape')closeDialog(false)});
