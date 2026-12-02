/* Outils partagés
   Petites fonctions utilisées par tous les autres fichiers. */
const $=s=>document.querySelector(s);
function rng(seed){return()=>((seed=Math.imul(seed^seed>>>15,seed|1)+0x6D2B79F5|0)>>>0)%10000/10000}
const PIP=(p,P)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[cx,cy]=P[j];if((b>p[1])!=(cy>p[1])&&p[0]<(cx-a)*(p[1]-b)/(cy-b)+a)c=!c}return c};
const esc=t=>t.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const F=n=>n.toFixed(1);
const L=(x,y,t,o='')=>`<text x="${x}" y="${y}" ${/class=/.test(o)?'':'class="lbl"'} ${o}>${t}</text>`;
