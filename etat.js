/* État de la partie
   Progression, sauvegarde dans le navigateur (localStorage) et tirage au sort des réponses. */
let S={notes:[],ans:{},found:[],seen:[],houses:[]};
try{const s=JSON.parse(localStorage.getItem('breval4')||'null');if(s&&s.found)S=s}catch(e){}
const save=()=>{try{localStorage.setItem('breval4',JSON.stringify(S))}catch(e){}};
let view={t:'mission'};
const shuf=a=>{a=a.slice();for(let k=a.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a};
const newGame=prev=>{const opts=[],ok=[];Q.forEach((x,i)=>{const g=x.good[Math.floor(Math.random()*x.good.length)];const o=shuf(x.bad).slice(0,3);let pos;do pos=Math.floor(Math.random()*4);while(prev&&prev[i]===pos);o.splice(pos,0,g);opts.push(o);ok.push(pos)});return{opts,ok}};
const applyGame=()=>{Q.forEach((x,i)=>{x.o=S.opts[i];x.a=S.ok[i]});S.order=Q.map(()=>[0,1,2,3])};
if(!S.opts||S.opts.length!==Q.length){Object.assign(S,newGame());save()}
applyGame();
