import {pronto,seguiAccesso,entra,esci,nuovaPassword,unisci,seguiDocumento,seguiRaccolta} from './db.js';
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const pad=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()),parse=s=>new Date(s+'T12:00');
const shift=(s,n)=>{const d=parse(s);d.setDate(d.getDate()+n);return iso(d)},today=()=>iso(new Date());
const sg=p=>p>0?'+'+p:'−'+Math.abs(p),pts=p=>sg(p)+(Math.abs(p)===1?' punto':' punti');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7),other=k=>k==='a'?'b':'a';
const START=[['Ti amo sentito',2,1],['Bacio',1],['Coccole',1],['Interesse',1],['Dimostrazione',3],['Regalo',3],['Sbuffamento',-1],['Lamentela',-1],['Mancanza',-2],['Abbraccio',1],['Complimento',1],['Messaggio carino',1],['Risata insieme',1],['Aiuto in casa',2],['Cenetta',2],['Scuse sincere',2],['Sorpresa',3],['Risposta fredda',-1],['Ritardo',-1],['Sempre al telefono',-1],['Muso lungo',-2],['Promessa mancata',-3]];
const H='M32 57C6 40 4 25 10 16C17 7 28 10 32 20C36 10 47 7 54 16C60 25 58 40 32 57Z';
const ICON={
 cuore:['Cuore','#ffc2d1','#f08aa5',`<path d="${H}" fill="#ff3568"/><path d="M15 27q0-9 8-11" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M48 6l3-5M57 12l5-3" stroke="#ff3568" stroke-width="4" stroke-linecap="round"/>`],
 bacio:['Bacio','#ffd0c2','#f3a089','<path d="M4 31Q17 13 26 17Q32 21 38 17Q47 13 60 31Q32 27 4 31Z" fill="#e3174f"/><path d="M4 31Q32 66 60 31Q32 37 4 31Z" fill="#ff3f6d"/><path d="M12 31Q32 27 52 31Q32 37 12 31Z" fill="#7d0f2f"/><path d="M24 46q8 4 16 0" stroke="#ffb3c4" stroke-width="4" fill="none" stroke-linecap="round"/>'],
 orso:['Orsetto','#ffdca8','#eeb469','<circle cx="14" cy="16" r="10" fill="#a8683a"/><circle cx="50" cy="16" r="10" fill="#a8683a"/><circle cx="14" cy="16" r="5" fill="#f3b98a"/><circle cx="50" cy="16" r="5" fill="#f3b98a"/><ellipse cx="32" cy="35" rx="26" ry="23" fill="#c07f4c"/><ellipse cx="32" cy="44" rx="13" ry="10" fill="#fbe0c2"/><path d="M17 32q4-5 8 0M39 32q4-5 8 0M27 47q5 5 10 0" stroke="#4a2513" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="32" cy="40" rx="5" ry="3.500" fill="#4a2513"/><circle cx="13" cy="41" r="4" fill="#ff9c8f"/><circle cx="51" cy="41" r="4" fill="#ff9c8f"/>'],
 fumetto:['Fumetto','#bfe9ff','#7fc4ea','<path d="M10 8H54Q61 8 61 15V39Q61 46 54 46H34L20 59V46H10Q3 46 3 39V15Q3 8 10 8Z" fill="#2196d8"/><path d="M32 41C18 32 18 24 21 20C25 16 30 17 32 22C34 17 39 16 43 20C46 24 46 32 32 41Z" fill="#fff"/>'],
 stella:['Stella','#fff0a3','#ecca4d','<path d="M32 5L40 22L59 25L45 38L49 57L32 48L15 57L19 38L5 25L24 22Z" fill="#ffb81c" stroke="#ffb81c" stroke-width="5" stroke-linejoin="round"/><circle cx="25" cy="31" r="3" fill="#5a2c10"/><circle cx="39" cy="31" r="3" fill="#5a2c10"/><path d="M27 38q5 5 10 0" stroke="#5a2c10" stroke-width="3" fill="none" stroke-linecap="round"/>'],
 regalo:['Regalo','#c9f2cf','#8ed39a','<path d="M8 28H56V54Q56 59 51 59H13Q8 59 8 54Z" fill="#8a4be0"/><rect x="4" y="19" width="56" height="13" rx="4" fill="#a56bf2"/><path d="M26 19H38V59H26Z" fill="#ffd23f"/><path d="M32 19Q10 16 15 7Q23 0 32 19Q41 0 49 7Q54 16 32 19Z" fill="none" stroke="#ffb400" stroke-width="5" stroke-linejoin="round"/>'],
 fiore:['Fiore','#ffd3ef','#eb9fd0','<path d="M32 36V60M32 52q12-2 14-11M32 56q-11-2-13-10" stroke="#2f9c5f" stroke-width="5" fill="none" stroke-linecap="round"/><g fill="#ff6db8"><circle cx="32" cy="12" r="9"/><circle cx="20" cy="20" r="9"/><circle cx="44" cy="20" r="9"/><circle cx="25" cy="33" r="9"/><circle cx="39" cy="33" r="9"/></g><circle cx="32" cy="24" r="8" fill="#ffd23f"/>'],
 pizza:['Pizza','#ffe0b8','#efb676','<path d="M6 14Q32 0 58 14L33 60Z" fill="#ffcf4a"/><path d="M4 16Q32 0 60 16" stroke="#c9742c" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="26" cy="25" r="6" fill="#e2402f"/><circle cx="42" cy="26" r="5" fill="#e2402f"/><circle cx="33" cy="41" r="5" fill="#e2402f"/>'],
 sbuffo:['Sbuffo','#d9dff5','#a9b4dc','<path d="M16 50A13 13 0 0 1 14 24A17 17 0 0 1 44 15A14 14 0 0 1 52 41Q54 50 44 50Z" fill="#7486c4"/><path d="M20 27l9 4M43 27l-9 4M26 41q6-5 12 0" stroke="#252c57" stroke-width="3.500" stroke-linecap="round" fill="none"/><circle cx="26" cy="34" r="2.500" fill="#252c57"/><circle cx="38" cy="34" r="2.500" fill="#252c57"/><circle cx="54" cy="55" r="4" fill="#7486c4"/><circle cx="61" cy="60" r="2.500" fill="#7486c4"/>'],
 megafono:['Megafono','#ffd6b0','#eea66b','<path d="M14 36l5 20q1 4 5 3l4-1-5-22Z" fill="#a83c12"/><path d="M6 25Q6 22 10 22H22L46 8V52L22 40H10Q6 40 6 36Z" fill="#f2662b"/><path d="M46 8q6 0 6 22t-6 22q-5 0-5-22t5-22Z" fill="#ffc48a"/><path d="M57 19l5-4M59 30h5M57 41l5 4" stroke="#a83c12" stroke-width="4" stroke-linecap="round"/>'],
 rotto:['Cuore rotto','#dccdf2','#b39ad8',`<path d="${H}" fill="#8a63c9"/><path d="M32 18l-8 11 12 6-8 10 4 13" stroke="#dccdf2" stroke-width="5" fill="none" stroke-linejoin="round"/>`],
 abbraccio:['Abbraccio','#ffe3a0','#ecc05d','<circle cx="21" cy="22" r="14" fill="#fdca2f"/><circle cx="43" cy="22" r="14" fill="#ffa94d"/><path d="M4 60Q4 36 21 36T36 60Z" fill="#2196d8"/><path d="M28 60Q28 36 43 36T60 60Z" fill="#e3408f"/><path d="M14 46Q32 58 50 46" stroke="#fdca2f" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M14 21q3-4 6 0M24 21q3-4 6 0M35 21q3-4 6 0M45 21q3-4 6 0M18 27q4 4 8 0M39 27q4 4 8 0" stroke="#4a2513" stroke-width="2.500" fill="none" stroke-linecap="round"/>'],
 corona:['Corona','#ffd9f1','#eaa3d0','<path d="M6 18L20 32L32 9L44 32L58 18L53 52H11Z" fill="#ffc21c" stroke="#ffc21c" stroke-width="4" stroke-linejoin="round"/><path d="M11 46H53V54H11Z" fill="#f09a12"/><circle cx="6" cy="16" r="5" fill="#ff5d8f"/><circle cx="32" cy="8" r="5" fill="#2bb7d9"/><circle cx="58" cy="16" r="5" fill="#ff5d8f"/><circle cx="32" cy="39" r="4" fill="#ff5d8f"/>'],
 telefono:['Messaggio','#c8f3ea','#84cfc0','<rect x="15" y="3" width="34" height="58" rx="8" fill="#26406e"/><rect x="19" y="10" width="26" height="42" rx="3" fill="#fff"/><path d="M32 43C21 36 21 29 23 26C26 22 30 23 32 27C34 23 38 22 41 26C43 29 43 36 32 43Z" fill="#ff3568"/><circle cx="32" cy="56.500" r="2.200" fill="#fff"/>'],
 risata:['Risata','#fff0a3','#ecca4d','<circle cx="32" cy="32" r="27" fill="#ffcb2e"/><path d="M14 27q6-9 12 0M38 27q6-9 12 0" stroke="#4a2513" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M15 35H49Q47 54 32 54T15 35Z" fill="#8c1f3b"/><path d="M23 49q9-8 18 0-4 5-9 5t-9-5Z" fill="#ff7f9c"/><path d="M9 32q-7 8-2 12t6-4ZM55 32q7 8 2 12t-6-4Z" fill="#45b9ee"/>'],
 casa:['Casa','#d3f2c4','#9bcf86','<path d="M12 30H52V58H12Z" fill="#fff7e6"/><path d="M4 33L32 7L60 33" fill="#f2564b" stroke="#f2564b" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="M27 58V44a5 5 0 0 1 10 0V58Z" fill="#a8683a"/><path d="M32 33C25 28 26 23 28 22Q31 21 32 24Q33 21 36 22C38 23 39 28 32 33Z" fill="#fff"/>'],
 festa:['Festa','#d9d4ff','#a9a0ea','<path d="M6 60L20 22L44 46Z" fill="#ff9e2c"/><path d="M13 41L25 53M17 30L36 49" stroke="#fff" stroke-width="5"/><ellipse cx="32" cy="34" rx="17" ry="7" transform="rotate(45 32 34)" fill="#d86f0f"/><path d="M34 26Q32 12 40 5M42 34Q54 32 60 40" stroke="#ff3f8a" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="50" cy="12" r="4" fill="#2196d8"/><circle cx="59" cy="24" r="3.500" fill="#2fb56a"/><circle cx="24" cy="9" r="3.500" fill="#8a4be0"/><path d="M42 24l7-6" stroke="#ffc21c" stroke-width="5" stroke-linecap="round"/><circle cx="52" cy="52" r="3.500" fill="#ff5d5d"/>'],
 neve:['Fiocco di neve','#d2eeff','#97cae8','<g stroke="#2b8fd0" stroke-width="5" stroke-linecap="round" fill="none"><path d="M32 5V59M8.600 18.500L55.400 45.500M8.600 45.500L55.400 18.500"/><path d="M25 10l7 7 7-7M25 54l7-7 7 7M10 28l9-3-2-9M54 36l-9 3 2 9M10 36l9 3-2 9M54 28l-9-3 2-9" stroke-width="4"/></g>'],
 orologio:['Orologio','#ffe0b8','#efb676','<path d="M14 54l-6 7M50 54l6 7" stroke="#a8321f" stroke-width="6" stroke-linecap="round"/><circle cx="14" cy="11" r="9" fill="#f2564b"/><circle cx="50" cy="11" r="9" fill="#f2564b"/><circle cx="32" cy="35" r="25" fill="#f2564b"/><circle cx="32" cy="35" r="18" fill="#fff"/><path d="M32 23V35L41 40" stroke="#43204f" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'],
 schermo:['Telefono','#dfe2ea','#b0b6c6','<rect x="17" y="3" width="30" height="58" rx="8" fill="#3b3f55"/><rect x="21" y="10" width="22" height="42" rx="3" fill="#8fa0c8"/><path d="M26 26l4 4M30 26l-4 4M34 26l4 4M38 26l-4 4M27 40q5-5 10 0" stroke="#252c57" stroke-width="2.800" stroke-linecap="round" fill="none"/><path d="M9 22v20M55 22v20" stroke="#7c86a8" stroke-width="4" stroke-linecap="round"/>'],
 muso:['Muso lungo','#cfe0fb','#97b3e0','<circle cx="32" cy="32" r="27" fill="#6b9cf0"/><path d="M14 22l11-3M50 22l-11-3M21 46q11-10 22 0" stroke="#1d2f66" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="21" cy="30" r="3.800" fill="#1d2f66"/><circle cx="43" cy="30" r="3.800" fill="#1d2f66"/><path d="M47 35q-6 9 0 11t4-5Z" fill="#d9f1ff"/>'],
 pioggia:['Pioggia','#c6e0ee','#8db8cf','<path d="M16 38A12 12 0 0 1 16 15A16 16 0 0 1 44 11A13 13 0 0 1 50 38Z" fill="#5b7f99"/><path d="M19 46l-4 10M33 46l-4 12M47 46l-4 10" stroke="#2196d8" stroke-width="5" stroke-linecap="round"/>']};
const DEF={v0:'cuore',v1:'bacio',v2:'orso',v3:'fumetto',v4:'stella',v5:'regalo',v6:'sbuffo',v7:'megafono',v8:'rotto',v9:'abbraccio',v10:'corona',v11:'telefono',v12:'risata',v13:'casa',v14:'pizza',v15:'fiore',v16:'festa',v17:'neve',v18:'orologio',v19:'schermo',v20:'muso',v21:'pioggia'};
const key=(id,p)=>{const k=cfg?.events?.[id]?.k;return Object.hasOwn(ICON,k)?k:DEF[id]||(p<0?'pioggia':'stella')};
const pic=k=>`<svg viewBox="0 0 64 64" aria-hidden="true">${ICON[k][3]}</svg>`,tint=k=>`--t:${ICON[k][1]};--d:${ICON[k][2]}`,badge=k=>`<span class="ic" style="${tint(k)}">${pic(k)}</span>`;
const PER=[['all','Generale'],['month','Mese'],['week','Settimana']];
let cfg=null,months={},me=null,day=today(),dayAuto=true,per='all',more=40,ok=true,sure=null,cur=null,rule=null,undo=null,tt,naming=false,ready=false,picked=false;
try{me=localStorage.getItem('fanta-me')}catch{}
if(me!=='a'&&me!=='b')me=null;
const chain={},warn=t=>{$('warn').textContent=t||'';$('warn').hidden=!t};
const put=(el,h)=>{if(el._h===h)return;const f=el.contains(document.activeElement)&&document.activeElement.id;el._h=h;el.innerHTML=h;if(f)$(f)?.focus()};
// Il salvataggio compare subito e parte appena c'è rete: qui si aspetta solo un eventuale rifiuto.
const save=async(path,patch)=>{unisci(path,patch).catch(e=>warn(e?.code==='permission-denied'?'Questo account non può dare punti.':'Non sono riuscito a salvare. Riprova.'));return true};
const items=()=>Object.values(months).flatMap(m=>Object.entries(m.items||{}).filter(([,v])=>v).map(([id,v])=>({...v,id,from:m.from,to:other(m.from)}))).sort((x,y)=>x.d<y.d?1:x.d>y.d?-1:y.t-x.t);
const inPer=x=>{const t=today();if(per==='all')return true;if(per==='month')return x.d.slice(0,7)===t.slice(0,7);const m=shift(t,-((parse(t).getDay()+6)%7));return x.d>=m&&x.d<=shift(m,6)};
const evs=()=>Object.entries(cfg?.events||{}).filter(([,e])=>e&&!e.off).map(([id,e])=>({id,...e})).sort((x,y)=>x.i-y.i);
// Pulcino disegnato in piedi sull'asse: bow = fiocco e ciglia, altrimenti occhiali e ciuffo. mood: 1 felice, 0 sereno, -1 sbuffa.
const body=(o,bow,mood)=>{const sad=mood<0,eye=c=>`<g transform="translate(${c} 187)"><ellipse rx="11.5" ry="${sad?8:10}" fill="#fff"/><circle cx="${c<0?2:-2}" cy="1" r="${sad?7:8}" fill="#1c1210"/><circle cx="${c<0?5:1}" cy="-3" r="2.6" fill="#fff"/><circle cx="${c<0?0:-4}" cy="4" r="1.3" fill="#fff"/><ellipse class="lid" rx="13" ry="11.5" fill="#fbc62c"/></g>`;
const arm=(k,up)=>`<g transform="translate(${k*36} 214) scale(${k} 1) rotate(${up?-38:42})"><path class="${up?'hi':''}" d="M-8-9Q14-13 31-7Q40-1 31 5Q14 13-8 11Z" fill="url(#cw)"/></g>`;
return `<g class="bob"><path d="M-24 246q-14 1-16 8h30q0-7-6-9ZM24 246q14 1 16 8H10q0-7 6-9Z" fill="#e8651a"/>${arm(-o,false)}${arm(o,!sad)}${bow?'':'<path d="M-3 152Q-6 142-17 139Q-13 134-5 137Q-8 130-13 128Q-3 124 3 133Q9 142 5 153Z" fill="#f2b21d"/>'}
<path d="M0 146C32 146 50 164 49 187C48 203 39 206 40 217C46 226 46 250 26 252Q0 256-26 252C-46 250-46 226-40 217C-39 206-48 203-49 187C-50 164-32 146 0 146Z" fill="url(#cy)"/><path d="M-38 211Q0 224 38 211" stroke="#e59312" stroke-opacity=".45" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="-20" cy="164" rx="15" ry="6" fill="#fff" opacity=".28" transform="rotate(-24 -20 164)"/>
${eye(-24)}${eye(24)}${sad?'<path d="M-38 175l24 7M38 175l-24 7" stroke="#8a4a08" stroke-width="4" stroke-linecap="round"/>':''}${bow&&!sad?'<path d="M-32 179l-4-7M-26 177l-2-8M-20 178l1-7M32 179l4-7M26 177l2-8M20 178l-1-7" stroke="#2a1608" stroke-width="1.8" stroke-linecap="round"/>':''}
${sad?'<path d="M-11 201Q0 191 11 201Q0 206-11 201Z" fill="#f08a1c"/><path d="M-11 201Q0 197 11 201" stroke="#b8520c" stroke-width="1.8" fill="none"/>':`<path d="M-11 197Q0 ${mood?216:208} 11 197Z" fill="#8c2436"/><path d="M-6 203Q0 ${mood?212:206} 6 203Q0 198-6 203Z" fill="#f08bc0"/><path d="M-13 198Q-7 189 0 189T13 198Q0 194-13 198Z" fill="#f79a22"/>`}
${bow?'<g transform="rotate(5 0 148)"><path d="M-6 145Q-26 124-45 125Q-52 143-46 161Q-26 160-6 151Z" fill="#f56fc4"/><path d="M6 145Q26 124 45 125Q52 143 46 161Q26 160 6 151Z" fill="#f56fc4"/><path d="M-6 151Q-26 148-48 152L-46 161Q-26 160-6 151ZM6 151Q26 148 48 152L46 161Q26 160 6 151Z" fill="#d447a0"/><path d="M-9 147l-17-9M9 147l17-9" stroke="#d447a0" stroke-width="2.5" stroke-linecap="round"/><rect x="-9" y="139" width="18" height="17" rx="6" fill="#ff93d6"/></g>':
'<g><path d="M-44 160L-53 192M44 160L52 184" stroke="#2f86b8" stroke-width="5" stroke-linecap="round"/><path d="M-14 155Q0 150 14 155" stroke="#48a9dc" stroke-width="5" fill="none"/>'+[-1,1].map(k=>`<g transform="translate(${k*29} 158) rotate(${k*5})"><rect x="-17" y="-12" width="34" height="23" rx="2" fill="#48a9dc"/><rect x="-13" y="-8" width="26" height="15" fill="#1a1a22"/><path d="M-13-8H0V7H-13Z" fill="#fff"/><path d="M-13-1H0V7H-13Z" fill="#d5dde6"/></g>`).join('')+'</g>'}
${sad?[[60,178],[66,164]].map(([x,y])=>`<g transform="translate(${o*x} ${y})"><g class="puff" fill="#fff"><circle r="9"/><circle cx="9" cy="5" r="6"/><circle cx="-8" cy="4" r="6"/></g></g>`).join(''):''}</g>`};
const chick=(x,bow,mood)=>`<g transform="translate(${x} 248) scale(1.18) translate(0 -254)">${body(x<400?-1:1,bow,mood)}</g>`;
const face=(bow,mood,c='')=>`<svg class="${c}" viewBox="-62 116 124 108" aria-hidden="true">${body(1,bow,mood)}</svg>`;
const segs=(list,sel,act)=>list.map(([k,t])=>`<button id="${act}-${k}" data-${act}="${k}" aria-pressed="${k===sel}">${esc(t)}</button>`).join('');
const dayName=d=>{const t=today();return d===t?'Oggi':d===shift(t,-1)?'Ieri':parse(d).toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long',...(d.slice(0,4)!==t.slice(0,4)&&{year:'numeric'})}).replace(/^./,c=>c.toUpperCase())};
// Reazioni: saltello o scossa del pulcino quando arrivano punti nuovi, anche dall'altro telefono.
let seen=null;const kick=(el,c)=>{el.classList.remove('hop','shake','pop');void el.getBoundingClientRect();el.classList.add(c)};
const news=all=>{if(!cfg||!ready)return;if(seen)all.filter(x=>!seen.has(x.id)&&Date.now()-x.t<30000).forEach(x=>{kick($('c'+x.to),x.p>0?'hop':'shake');kick($('s'+x.to),'pop')});seen=new Set(all.map(x=>x.id))};
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const burst=(el,k)=>{if(calm.matches||!el)return;const q=el.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/3;for(let i=0;i<14;i++){const b=document.createElement('div');b.className='bit';b.style.cssText=`left:${x}px;top:${y}px`;b.innerHTML=pic(k);document.body.append(b);const a=Math.PI*2*i/14,r=70+Math.random()*80,dx=Math.cos(a)*r,dy=Math.sin(a)*r-60;
  b.animate([{transform:'scale(.3)',opacity:1},{transform:`translate(${dx}px,${dy}px) scale(${.7+Math.random()*.6}) rotate(${dx}deg)`,opacity:1,offset:.55},{transform:`translate(${dx*1.2}px,${dy+130}px) scale(.4) rotate(${dx*2}deg)`,opacity:0}],{duration:1000+Math.random()*400,easing:'cubic-bezier(.2,.7,.4,1)'}).onfinish=()=>b.remove()}};
function draw(){
  const N=cfg?.names||{a:'',b:''},all=items(),list=all.filter(inPer),S={a:0,b:0};list.forEach(x=>S[x.to]+=x.p);
  const df=S.a-S.b,m=Math.sign(df),fmt=n=>n<0?'−'+-n:n;
  for(const k of['a','b']){$('n'+k).textContent=N[k]||'\u00a0';$('s'+k).textContent=fmt(S[k])}
  const sw=!!cfg?.sw;document.documentElement.classList.toggle('sw',sw);
  put($('ca'),chick(222,sw,m));put($('cb'),chick(578,!sw,-m));put($('fa'),face(sw,1));put($('fb'),face(!sw,1));news(all);
  $('tilt').style.transform=`rotate(${Math.max(-9,Math.min(9,df*1.2))}deg)`;
  put($('period'),segs(PER,per,'per'));
  document.querySelectorAll('.game').forEach(e=>e.hidden=!cfg);
  if(!cfg)return;
  if(!naming)$('setup').hidden=true;
  $('lead').textContent=!list.length?'Ancora nessun punto: chi comincia?':!df?'Siete pari':`${m>0?N.a:N.b} è in vantaggio di ${Math.abs(df)}`;
  put($('me'),['a','b'].map(k=>`<button id="me-${k}" data-me="${k}" aria-pressed="${k===me}">${face((k==='b')!==sw,k===me?1:0)}<span>${esc(N[k])}</span></button>`).join(''));
  $('giveT').textContent=me?`Cosa ha fatto ${N[other(me)]}?`:'Cosa è successo?';
  $('giveS').textContent=me?`Tocca un adesivo e dai i punti a ${N[other(me)]}${day===today()?'':' per '+dayName(day).toLowerCase()}. Se non è successo niente, va bene così.`:'Prima tocca il tuo pulcino qui sopra: darai i punti all\'altro.';
  if($('day').value!==day)$('day').value=day;$('day').max=today();
  const T=today(),end=day>shift(T,-7)?T:shift(day,3),got={};all.forEach(x=>(got[x.d]??=new Set).add(x.to));
  put($('days'),[6,5,4,3,2,1,0].map(n=>{const d=shift(end,-n);return `<button id="d-${d}" data-day="${d}" aria-pressed="${d===day}" aria-label="${dayName(d)}"><small>${d===T?'oggi':parse(d).toLocaleDateString('it-IT',{weekday:'short'})}</small>${+d.slice(8)}<i>${['a','b'].map(k=>got[d]?.has(k)?`<u style="background:var(--${k})"></u>`:'').join('')}</i></button>`}).join(''));
  const cnt={};all.forEach(x=>{if(x.from===me&&x.d===day)cnt[x.e]=(cnt[x.e]||0)+1});
  const card=e=>{const k=key(e.id,e.p);return `<div class="tl"><button class="ev" id="ev-${esc(e.id)}" data-ev="${esc(e.id)}" style="${tint(k)}" ${me&&ok?'':'disabled'}>${pic(k)}<span>${esc(e.n)}</span><b class="num">${sg(e.p)}</b>${cnt[e.id]?`<em aria-label="${cnt[e.id]} volte">×${cnt[e.id]}</em>`:''}</button>${cnt[e.id]&&ok?`<button class="min" id="min-${esc(e.id)}" data-min="${esc(e.id)}" aria-label="Togli un punto dato: ${esc(e.n)}"></button>`:''}</div>`};
  const E=evs(),P=E.filter(e=>e.p>0),M=E.filter(e=>e.p<0);
  put($('evs'),(P.length?`<h3>Cose belle</h3><div class="evs ${me&&ok?'':'off'}">${P.map(card).join('')}</div>`:'')+(M.length?`<h3>Cose meno belle</h3><div class="evs ${me&&ok?'':'off'}">${M.map(card).join('')}</div>`:''));
  let last='';const shown=list.slice(0,more);
  put($('log'),shown.length?'<ul>'+shown.map(x=>{const h=x.d!==last?`<li><h3>${esc(dayName(last=x.d))}</h3></li>`:'';return h+`<li><div><button class="it" id="it-${esc(x.id)}" data-it="${esc(x.id)}">${badge(key(x.e,x.p))}<span class="tx">${esc(x.n)}<small>a ${esc(N[x.to])}${x.o?': '+esc(x.o):''}</small></span><span class="num c${x.to}">${sg(x.p)}</span></button>${ok?`<button class="del" id="del-${esc(x.id)}" data-del="${esc(x.id)}" aria-label="Elimina: ${esc(x.n)} a ${esc(N[x.to])}"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5"/></svg></button>`:''}</div></li>`}).join('')+'</ul>'+(list.length>more?'<div class="row"><button data-more id="more">Mostra altri</button></div>':''):`<div class="empty">${face(!sw,0)}<p>Qui compare ogni punto assegnato. Tocca il cestino per eliminarlo, o il punto per aggiungere una nota.</p></div>`);
  const C={};list.forEach(x=>{(C[x.e]??={k:key(x.e,x.p),n:cfg.events[x.e]?.n||x.n,a:0,b:0})[x.to]++});
  const R=Object.values(C).sort((x,y)=>y.a+y.b-x.a-x.b),mx=Math.max(1,...R.flatMap(r=>[r.a,r.b]));
  put($('cmp'),R.length?`<div class="cmp hd"><div class="ca">${face(sw,1)}<b>${esc(N.a)}</b></div><span></span><div class="cb">${face(!sw,1)}<b>${esc(N.b)}</b></div></div>`+R.map(r=>`<div class="cmp"><div class="ca"><i style="width:${r.a/mx*100}%"></i><b>${r.a}</b></div><span>${badge(r.k)}${esc(r.n)}</span><div class="cb"><i style="width:${r.b/mx*100}%"></i><b>${r.b}</b></div></div>`).join(''):'<p class="empty" style="padding-inline:0">Dopo i primi punti vedrete chi dà più baci e chi sbuffa di più.</p>');
  put($('rules'),E.map(e=>`<button id="ru-${esc(e.id)}" data-ru="${esc(e.id)}" ${ok?'':'disabled'}>${badge(key(e.id,e.p))}<span class="tx">${esc(e.n)}</span><b>${sg(e.p)}</b></button>`).join(''));
  $('swap').disabled=$('add').disabled=$('names').disabled=!ok;
}
const toast=(t,fn,to,mood=0)=>{undo=fn;put($('tface'),face(((to||'a')==='b')!==!!cfg.sw,mood));$('ttext').textContent=t;$('undo').hidden=!fn;$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('toast').hidden=true,7000)};
const mpath=(d,f)=>`mesi/${d.slice(0,7)}_${f}`;
async function give(e){
  burst($('ev-'+e.id),key(e.id,e.p));
  if(dayAuto)day=today();
  const id=uid(),d=day,f=me,p=mpath(d,f),to=cfg.names[other(f)];
  if(await save(p,{from:f,items:{[id]:{e:e.id,n:e.n,p:e.p,d,t:Date.now()}}}))toast(`${e.n}: ${pts(e.p)} a ${to}`,()=>save(p,{items:{[id]:null}}),other(f),e.p>0?1:-1);
}
const setup=()=>{$('setup').hidden=false;$('lead').textContent='Pronti a giocare?';$('na').textContent='Primo';$('nb').textContent='Secondo'};
document.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const D=b.dataset;
  if('close'in D)b.closest('dialog').close();
  else if(D.per){per=D.per;more=40;draw()}
  else if(D.day)go(D.day);
  else if(D.me){me=D.me;try{localStorage.setItem('fanta-me',me)}catch{}draw()}
  else if(D.ev){const e=evs().find(x=>x.id===D.ev);if(!e)return;if(e.c){sure=e;put($('sureI'),pic(key(e.id,e.p)).replace('<svg','<svg class="big"'));$('sureT').textContent=e.n==='Ti amo sentito'?'Era un ti amo sentito?':`${e.n}: era sentito?`;$('sureY').textContent=`Sì, ${pts(e.p)}`;$('dsure').showModal()}else give(e)}
  else if(D.del)del(items().find(x=>x.id===D.del));
  else if(D.min)del(items().find(x=>x.from===me&&x.d===day&&x.e===D.min));
  else if('more'in D){more+=100;draw()}
  else if(D.it){cur=items().find(x=>x.id===D.it);if(!cur)return;const mine=ok&&cur.from===me;$('noteT').textContent=`${cur.n} ${sg(cur.p)}`;$('noteS').textContent=`Da ${cfg.names[cur.from]} a ${cfg.names[cur.to]}, ${dayName(cur.d).toLowerCase()}.`+(mine?'':cur.o?` «${cur.o}»`:'')+(mine?'':` La nota può scriverla solo ${cfg.names[cur.from]}.`);$('note').value=cur.o||'';for(const i of['noteL','noteOk'])$(i).hidden=!mine;$('noteDel').hidden=!ok;$('dnote').showModal()}
  else if(D.ru){rule=evs().find(x=>x.id===D.ru);if(rule)openRule()}
});
const openRule=()=>{$('ruleT').textContent=rule?'Modifica voce':'Nuova voce';$('rn').value=rule?.n||'';$('rp').value=rule?rule.p:'';$('rc').checked=!!rule?.c;$('ruleDel').hidden=!rule;picked=!!rule;const k=rule?key(rule.id,rule.p):'fiore';for(const i of $('icons').querySelectorAll('input'))i.checked=i.value===k;$('drule').showModal()};
$('icons').innerHTML='<legend>Icona</legend>'+Object.entries(ICON).map(([k,v])=>`<label><input type="radio" name="ico" id="ico-${k}" value="${k}" aria-label="${v[0]}">${badge(k)}</label>`).join('');
$('icons').onchange=()=>picked=true;$('rp').oninput=()=>{if(!picked)$('ico-'+(/^[-−]/.test($('rp').value)?'pioggia':'fiore')).checked=true};
$('rays').innerHTML=Array.from({length:12},(_,i)=>`<path d="M391 122L400 92L409 122Z" transform="rotate(${i*30} 400 196)"/>`).join('');
for(const k of['ca','cb'])$(k).onclick=()=>{kick($(k),'hop');const l=$('lead'),t=l.textContent;if(t==='Pio pio!')return;l.textContent='Pio pio!';setTimeout(()=>{if(l.textContent==='Pio pio!')l.textContent=t},1200)};
$('sureY').onclick=()=>{$('dsure').close();give(sure)};
$('undo').onclick=()=>{$('toast').hidden=true;undo?.()};
$('fnote').onsubmit=e=>{e.preventDefault();$('dnote').close();save(mpath(cur.d,cur.from),{items:{[cur.id]:{o:$('note').value.trim()}}})};
const del=async c=>{if(!c)return;const p=mpath(c.d,c.from),{id,from,to,...v}=c;if(await save(p,{items:{[id]:null}}))toast(`Eliminato: ${v.n} ${sg(v.p)} a ${cfg.names[to]}`,()=>save(p,{items:{[id]:v}}),to)};
$('noteDel').onclick=()=>{$('dnote').close();del(cur)};
$('add').onclick=()=>{rule=null;openRule()};
$('frule').onsubmit=e=>{e.preventDefault();const p=parseInt($('rp').value.replace('−','-'),10),n=$('rn').value.trim();if(!n)return;if(!p){$('rp').value='';$('rp').reportValidity();return}
  $('drule').close();save('gioco/regole',{events:{[rule?.id||uid()]:{n,p,c:$('rc').checked,k:$('icons').querySelector(':checked')?.value||'stella',i:rule?.i??Date.now()}}})};
$('ruleDel').onclick=async()=>{$('drule').close();const r=rule;if(await save('gioco/regole',{events:{[r.id]:{off:true}}}))toast(`Tolta: ${r.n}`,()=>save('gioco/regole',{events:{[r.id]:{off:false}}}))};
$('swap').onclick=()=>save('gioco/regole',{sw:!cfg.sw});
$('names').onclick=()=>{naming=true;$('inA').value=cfg.names.a;$('inB').value=cfg.names.b;$('setup').hidden=false;$('fsetup').querySelector('.go').textContent='Salva nomi';$('setup').scrollIntoView({block:'center'});$('inA').focus()};
$('fsetup').onsubmit=async e=>{e.preventDefault();const names={a:$('inA').value.trim(),b:$('inB').value.trim()};if(!names.a||!names.b)return;
  const patch={names};if(!cfg)patch.events=Object.fromEntries(START.map(([n,p,c],i)=>['v'+i,{n,p,c:!!c,i}]));
  const btn=e.target.querySelector('button');btn.disabled=true;if(await save('gioco/regole',patch)){naming=false;$('setup').hidden=true}btn.disabled=false};
const go=d=>{day=d>today()?today():d;dayAuto=day===today();draw()};
$('day').onchange=e=>e.target.value?go(e.target.value):draw();
document.addEventListener('visibilitychange',()=>{if(!document.hidden){if(dayAuto)day=today();draw()}});

const ERR={'auth/invalid-credential':'Email o password non corrette.','auth/wrong-password':'Email o password non corrette.','auth/user-not-found':'Email o password non corrette.','auth/invalid-email':'Controlla l\'email.','auth/too-many-requests':'Troppi tentativi. Aspetta qualche minuto e riprova.','auth/network-request-failed':'Non c\'è connessione. Riprova.'};
const oops=e=>$('lmsg').textContent=ERR[e?.code]||'Qualcosa non ha funzionato. Riprova.';
$('flogin').onsubmit=async e=>{e.preventDefault();$('lmsg').textContent='';$('lgo').disabled=true;try{await entra($('lemail').value.trim(),$('lpass').value);$('lpass').value=''}catch(x){oops(x)}$('lgo').disabled=false};
$('lreset').onclick=async()=>{if(!$('lemail').reportValidity())return;try{await nuovaPassword($('lemail').value.trim());$('lmsg').textContent='Se l\'email è registrata, ti arriva un messaggio per scegliere una nuova password.'}catch(x){oops(x)}};
$('logout').onclick=()=>esci().then(()=>location.reload());
$('backup').onclick=async()=>{const f=new File([JSON.stringify({regole:cfg,mesi:months})],`punti-fanta-bepu-${today()}.json`,{type:'application/json'});
  if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]})}catch{}return}
  const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
const valido=d=>d?.regole?.names?.a&&d.regole.names.b&&typeof d.regole.events==='object'&&typeof d.mesi==='object'&&Object.entries(d.mesi).every(([k,m])=>/^\d{4}-\d\d_[ab]$/.test(k)&&m.from===k.slice(-1)&&typeof m.items==='object'&&Object.values(m.items).every(x=>x===null||(/^\d{4}-\d\d-\d\d$/.test(x.d)&&Number.isInteger(x.p)&&typeof x.n==='string')));
$('fimport').onsubmit=e=>e.preventDefault();
$('ifile').onchange=async e=>{const f=e.target.files[0];if(!f||cfg)return;let d;try{d=JSON.parse(await f.text())}catch{}
  if(!valido(d)){$('imsg').textContent='Questo file non contiene i punti di Fanta BePu.';return}
  try{await Promise.all(Object.entries(d.mesi).map(([k,m])=>unisci('mesi/'+k,m)));await unisci('gioco/regole',d.regole)}catch{$('imsg').textContent='Non sono riuscito a importare. Controlla la connessione e riprova.'}};
let stop=[];
function gioca(){
  $('lead').textContent='Carico i punti…';
  const late=setTimeout(()=>warn('Non riesco ancora a leggere i punti. Controlla la connessione.'),10000);
  const fail=e=>{clearTimeout(late);$('lead').textContent='';if(e?.code==='permission-denied'){warn('Questo account non fa parte della coppia. Esci ed entra con quello giusto.');$('login').hidden=false}else warn('Collegamento perso. Chiudi e riapri l\'app.')};
  stop=[seguiDocumento('gioco/regole',(d,cache)=>{if(!cache){clearTimeout(late);if($('warn').textContent.startsWith('Non riesco ancora'))warn('')}
    if(d){cfg=d;draw()}else if(!cache){cfg=null;draw();setup()}},fail),
  seguiRaccolta('mesi',(m,cache)=>{months=m;ready=!cache;draw()},fail)];
}
draw();
if(!pronto){$('lead').textContent='Quasi pronti!';warn('Manca ancora il collegamento al database.')}
else seguiAccesso(u=>{stop.forEach(f=>f());stop=[];$('login').hidden=!!u;if(u){warn('');gioca()}else{$('lead').textContent='Chi è?';cfg=null;months={};document.querySelectorAll('.game').forEach(e=>e.hidden=true)}});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
