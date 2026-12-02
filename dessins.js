/* Dessins réutilisables (SVG)
   Vaches, arbres, personnages et éléments de décor, générés par du code. */
let cowN=0;
const SPOTS=[
 `<path d="M-44 -72C-22 -74-14 -58-26 -48C-38 -40-54 -52-44 -72Z"/><path d="M-2 -64C14 -70 28 -56 18 -42C8 -32-10 -42-2 -64Z"/><path d="M26 -30C32 -42 50 -38 46 -22Z"/><ellipse cx="-14" cy="-30" rx="9" ry="5"/>`,
 `<path d="M-56 -50C-44 -66-24 -60-28 -42C-32 -26-56 -30-56 -50Z"/><path d="M6 -72C24 -74 32 -60 22 -52C12 -46 0 -56 6 -72Z"/><path d="M-6 -36C4 -44 16 -36 10 -26C2 -20-12 -26-6 -36Z"/>`,
 `<path d="M-30 -74C-6 -76 4 -60-8 -50C-20 -42-40 -56-30 -74Z"/><path d="M18 -48C30 -56 46 -48 42 -34C38 -24 20 -30 18 -48Z"/><ellipse cx="-44" cy="-34" rx="8" ry="6"/>`];
function cowSVG(x,y,s,o={}){
 const id='cw'+(cowN++),f=o.flip?-1:1,g=o.graze,sw=o.sw||1.4,L='#262626',W='#fbfbf9',V=SPOTS[(o.v||0)%3];
 const leg=(lx,c)=>`<rect x="${lx}" y="-34" width="9" height="34" rx="3" fill="${c}"/><rect x="${lx}" y="-5" width="9" height="5" rx="1.5" fill="${L}"/>`;
 const neck=g?`<path d="M30 -64Q50 -62 58 -38L50 -24Q40 -32 32 -36Z" fill="${W}"/>`:`<path d="M30 -66Q44 -74 54 -64L56 -46Q44 -40 34 -32Z" fill="${W}"/>`;
 const head=`<g transform="${g?'translate(50,-34) rotate(18)':'translate(50,-66)'}">
  <path d="M-4 -8Q-7 -17 0 -19M8 -8Q10 -17 4 -20" stroke="#d6c69c" stroke-width="${sw*1.8}" fill="none" stroke-linecap="round"/>
  <ellipse cx="-10" cy="0" rx="9" ry="4" fill="#e7c3c3" transform="rotate(-24 -10 0)"/>
  <path d="M-8 -6C-11 8-8 24 2 31C10 36 21 33 22 25C24 13 15-4 5-8C0-10-6-10-8-6Z" fill="${W}"/>
  <path d="M-6 -6C0 -10 8 -8 10 0C6 6-2 6-6 -6Z" fill="${L}" stroke="none"/>
  <ellipse cx="12" cy="27" rx="11" ry="8" fill="#f1b5bb"/><circle cx="8" cy="28" r="1.6" fill="${L}" stroke="none"/><circle cx="16" cy="27" r="1.6" fill="${L}" stroke="none"/>
  <circle cx="7" cy="9" r="2.4" fill="${L}" stroke="none"/></g>`;
 return `<g class="cw" transform="translate(${x},${y}) scale(${s*f},${s})" stroke="${L}" stroke-width="${sw}" stroke-linejoin="round">
  <defs><clipPath id="${id}"><rect x="-54" y="-70" width="98" height="46" rx="21"/></clipPath></defs>
  <ellipse cx="-4" cy="0" rx="52" ry="5" fill="rgba(0,0,0,.18)" stroke="none"/>
  <path d="M-52 -62C-64 -54-62 -36-60 -20" fill="none" stroke-width="${sw*1.3}"/><ellipse cx="-60" cy="-16" rx="3.5" ry="6" fill="${L}"/>
  ${leg(-38,'#dcdcd8')}${leg(22,'#dcdcd8')}
  <rect x="-54" y="-70" width="98" height="46" rx="21" fill="${W}"/>
  <g clip-path="url(#${id})" fill="${L}" stroke="none">${V}</g>
  <ellipse cx="-14" cy="-24" rx="9" ry="5" fill="#f0a9b1"/>
  ${leg(-48,W)}${leg(32,W)}${neck}${head}</g>`;
}
const tree=([x,y,q,k])=>`<circle cx="${F(x+q*.3)}" cy="${F(y+q*.45)}" r="${F(q)}" class="tsh"/><circle cx="${F(x)}" cy="${F(y)}" r="${F(q)}" class="t${k}"/><circle cx="${F(x-q*.3)}" cy="${F(y-q*.35)}" r="${F(q*.42)}" class="thl"/>`;
function person(p,x){
 const a=p.acc||[],has=k=>a.includes(k);let s=`<g transform="translate(${x},0)" class="who">`;
 if(has('long'))s+=`<path d="M-70 230C-80 300-70 360-60 380H60C70 360 80 300 70 230Z" fill="${p.hair}"/>`;
 if(p.style==='curly')s+=[[-62,215],[-50,180],[-22,160],[12,158],[44,172],[62,205],[70,240],[-70,248]].map(([u,v])=>`<circle cx="${u}" cy="${v}" r="28" fill="${p.hair}"/>`).join('');
 s+=`<path d="M-175 540C-168 420-100 370 0 368S168 420 175 540Z" fill="${p.top}"/>`;
 if(has('coat'))s+=`<path d="M-175 540C-168 420-100 370 0 368S168 420 175 540Z" fill="#fbfbfb"/><path d="M-40 370L0 450L40 370Z" fill="${p.top}"/><path d="M-40 370L-12 470L-60 540M40 370L12 470L60 540" stroke="#d6d9de" stroke-width="3" fill="none"/>
  <path d="M-34 372C-50 420-40 470-10 482M34 372C50 420 40 470 10 482" stroke="#5b6472" stroke-width="5" fill="none"/><circle cx="0" cy="486" r="11" fill="#9aa3ae" stroke="#5b6472" stroke-width="3"/>`;
 if(has('vest'))s+=`<path d="M-150 540C-140 440-100 392-46 376L-30 540ZM150 540C140 440 100 392 46 376L30 540Z" fill="#e8f23a"/><path d="M-146 470H-34M146 470H34M-150 505H-32M150 505H32" stroke="#c8ccd2" stroke-width="10"/>`;
 if(has('overalls'))s+=`<path d="M-80 540V440H80V540Z" fill="#3e5f8a"/><path d="M-80 445L-62 372M80 445L62 372" stroke="#3e5f8a" stroke-width="18"/><circle cx="-70" cy="445" r="6" fill="#d8c06a"/><circle cx="70" cy="445" r="6" fill="#d8c06a"/>`;
 if(has('apron'))s+=`<path d="M-85 540V420Q0 405 85 420V540Z" fill="#ffffff" stroke="#e1ddd3" stroke-width="2"/><path d="M-70 420L-40 372M70 420L40 372" stroke="#ffffff" stroke-width="10"/>`;
 if(has('collar'))s+=`<path d="M-42 370L0 410L42 370L28 364L0 392L-28 364Z" fill="#f4f0ea"/>`;
 if(has('sash'))s+=`<path d="M-120 400L130 540" stroke="#2a4fb0" stroke-width="44"/><path d="M-120 400L130 540" stroke="#f5f5f5" stroke-width="28"/><path d="M-120 400L130 540" stroke="#d33a33" stroke-width="12"/>`;
 if(has('lanyard'))s+=`<path d="M-36 372Q0 470 36 372" stroke="#d64545" stroke-width="5" fill="none"/><rect x="-14" y="448" width="28" height="36" rx="4" fill="#fff" stroke="#d64545" stroke-width="3"/>`;
 s+=`<rect x="-24" y="300" width="48" height="74" rx="20" fill="${p.skin}"/><circle cx="-61" cy="256" r="13" fill="${p.skin}"/><circle cx="61" cy="256" r="13" fill="${p.skin}"/>
  <ellipse cx="0" cy="250" rx="62" ry="74" fill="${p.skin}"/>`;
 const H={short:`<path d="M-64 248C-70 160 70 160 64 248C52 205-52 205-64 248Z" fill="${p.hair}"/>`,
  bun:`<circle cx="0" cy="168" r="30" fill="${p.hair}"/><path d="M-64 252C-72 160 72 160 64 252C58 214 20 196 0 200S-58 214-64 252Z" fill="${p.hair}"/>`,
  bald:`<path d="M-64 268C-68 236-62 218-56 210L-50 262ZM64 268C68 236 62 218 56 210L50 262Z" fill="${p.hair}"/>`,
  curly:`<path d="M-58 220C-50 186 50 186 58 220C40 206-40 206-58 220Z" fill="${p.hair}"/>`,
  cap:`<path d="M-66 232C-66 160 66 160 66 232Z" fill="${p.cap}"/><path d="M-66 230Q0 214 104 236Q40 250-66 238Z" fill="${p.cap}" opacity=".85"/>`,
  toque:`<rect x="-52" y="140" width="104" height="80" rx="8" fill="#fff" stroke="#e6e2da" stroke-width="2"/><circle cx="-36" cy="140" r="26" fill="#fff"/><circle cx="0" cy="128" r="30" fill="#fff"/><circle cx="36" cy="140" r="26" fill="#fff"/><rect x="-60" y="206" width="120" height="22" rx="6" fill="#f3f0ea"/>`};
 s+=H[p.style]||'';
 if(has('beard'))s+=`<path d="M-58 262C-52 330-20 340 0 340S52 330 58 262C48 296 26 304 0 304S-48 296-58 262Z" fill="${p.hair}"/>`;
 if(has('stubble'))s+=`<path d="M-54 270C-46 320-20 334 0 334S46 320 54 270C44 300 22 310 0 310S-44 300-54 270Z" fill="${p.hair}" opacity=".35"/>`;
 s+=`<path d="M-36 226Q-22 218-8 224M8 224Q22 218 36 226" stroke="${p.style==='bald'?'#777':p.hair}" stroke-width="5" fill="none" stroke-linecap="round"/>
  <g class="eyes"><ellipse cx="-22" cy="248" rx="5.5" ry="7" fill="#232323"/><ellipse cx="22" cy="248" rx="5.5" ry="7" fill="#232323"/></g>
  <path d="M0 252Q-8 274 2 278" stroke="rgba(0,0,0,.25)" stroke-width="3" fill="none"/>`;
 if(has('glasses'))s+=`<g fill="none" stroke="#3a3a3a" stroke-width="3"><circle cx="-23" cy="248" r="16"/><circle cx="23" cy="248" r="16"/><path d="M-7 246H7M-39 246L-60 240M39 246L60 240"/></g>`;
 if(has('mustache'))s+=`<path d="M-26 290Q-12 280 0 286Q12 280 26 290Q12 296 0 292Q-12 296-26 290Z" fill="${p.hair}"/>`;
 if(has('flour'))s+=`<ellipse cx="34" cy="276" rx="9" ry="5" fill="#fff" opacity=".7"/>`;
 s+=`<g class="mouth"><path class="mc" d="M-16 298Q0 306 16 298" stroke="#7a3b32" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse class="mo" cx="0" cy="300" rx="12" ry="8" fill="#6b2b28"/></g></g>`;
 return s;
}
const win=(x,y,w,h,sky='#bfe3ff',f='#f4f1ea')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${f}"/><rect x="${x+10}" y="${y+10}" width="${w-20}" height="${h-20}" fill="${sky}"/><path d="M${x+w/2} ${y+10}V${y+h-10}M${x+10} ${y+h/2}H${x+w-10}" stroke="${f}" stroke-width="8"/>`;
const room=(wall,floor,fy=430)=>`<rect width="960" height="540" fill="${wall}"/><rect y="${fy}" width="960" height="${540-fy}" fill="${floor}"/><rect y="${fy-8}" width="960" height="10" fill="rgba(0,0,0,.15)"/>`;
const desk=(c,top)=>`<rect x="90" y="446" width="780" height="110" rx="6" fill="${c}"/><rect x="80" y="436" width="800" height="18" rx="5" fill="${top}"/>`;
