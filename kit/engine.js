const W=1080,H=1920,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const p=(t,a,d)=>clamp((t-a)/d);const out=x=>1-Math.pow(1-x,3);
const back=x=>x<=0?0:x>=1?1:1+2.7*Math.pow(x-1,3)+1.7*Math.pow(x-1,2);
const lerp=(a,b,x)=>a+(b-a)*x;
function g(x,y,s,c,flip,rot=0){return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${flip?-s:s} ${s})">${c}</g>`}
// feet at y=0, centred on x=0
function rex(w=0,o={}){const c=o.c||'#e2572b',d=o.d||'#a83a1c',b=o.b||'#ffc07a',m=o.mouth??.35;
 const leg=(col,a,x)=>`<g transform="translate(${x} 200) rotate(${a} 0 0)"><path d="M-48 -40 C-62 25 -40 70 0 82 C12 92 -8 118 -22 140 C-30 155 -20 168 -14 184 L62 184 C62 168 44 160 16 158 C22 135 48 110 50 82 C64 45 62 0 40 -40Z" fill="${col}"/>
 <path d="M30 184l8-10M46 184l6-9" stroke="#fff3dc" stroke-width="6" stroke-linecap="round"/></g>`;
 const s=Math.sin(w)*20, j=m*34, bob=Math.abs(Math.cos(w))*6*(w?1:0);
 return `<g transform="translate(-290 -384)">${leg(d,-s,285)}<g transform="translate(0 ${-bob})">
 <path d="M392 214 q26 8 30 30 l16 -4 M422 244 l14 8" stroke="${d}" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
 <g transform="rotate(${j} 440 135)"><path d="M405 125 L556 138 C562 160 535 172 500 174 C460 178 425 182 400 172Z" fill="${d}"/><path d="M445 134l8-15 8 16 8-15 8 16 8-15 8 16 8-15 8 16 8-14 7 15z" fill="#fff8e8"/></g>
 <path d="M452 130 L560 134 L548 ${140+j*1.6} L450 146Z" fill="#5a1220" opacity="${m>.1?1:0}"/>
 <g transform="rotate(${j} 440 135)"><path d="M430 140 L556 140 C562 160 535 172 500 174 C460 178 425 182 400 172Z" fill="${d}"/></g>
 <path d="M-20 ${128+Math.sin(w*.5)*16} C80 128 150 112 225 112 C290 110 335 112 365 84 C386 58 415 42 455 44 C470 32 492 36 498 50 C545 56 582 78 584 108 C585 126 572 135 552 135 L452 140 C436 172 420 196 408 222 C388 258 335 274 285 264 C225 254 185 216 145 184 C95 156 40 146 -20 ${128+Math.sin(w*.5)*16}Z" fill="${c}"/>
 <path d="M452 140 C436 172 420 196 408 222 C388 258 335 274 285 264 C330 250 372 220 392 180 C402 160 420 144 452 140Z" fill="${b}"/>
 ${[120,165,210,255,300,340].map((x,i)=>`<path d="M${x-11} ${[121,115,111,111,108,99][i]} q14 24 6 46 q22 -18 18 -48z" fill="${d}"/>`).join('')}
 <path d="M470 137l7 17 8-17 8 18 8-18 8 17 8-17 8 16 8-17 6 13 7-14z" fill="#fff8e8"/>
 <circle cx="478" cy="76" r="15" fill="#fff"/><circle cx="${483+(o.look||0)}" cy="${77+(o.lookY||0)}" r="8" fill="#1b1020"/><path d="M456 60 L500 ${o.angry===0?56:70}" stroke="${d}" stroke-width="9" stroke-linecap="round"/>
 <circle cx="566" cy="92" r="4.5" fill="${d}"/></g>${leg(c,s,265)}
 <g transform="translate(0 ${-bob})"><path d="M372 218 q22 14 22 34 l17 -2 M394 252 l13 11" stroke="${c}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${o.hold||''}</g></g>`}
const PL=[[60,178,26,-34],[98,160,38,-28],[140,136,54,-22],[190,108,72,-14],[246,90,84,-3],[304,92,80,9],[356,118,62,22],[398,156,44,32],[432,186,30,38]];
function plates(f,f2){return PL.map(([x,y,s,r],i)=>`<g transform="translate(${x} ${y+12}) rotate(${r})"><path d="M${-s*.36} 0 C${-s*.75} ${-s*.6} ${-s*.3} ${-s} 0 ${-s*1.25} C${s*.3} ${-s} ${s*.75} ${-s*.6} ${s*.36} 0Z" fill="${i%2?f:f2}"/><path d="M0 -6V${-s*.8}" stroke="#0002" stroke-width="5" stroke-linecap="round"/></g>`).join('')}
function steg(w=0){const c='#3f9d6b',d='#28704b',b='#a9d98a';const s=Math.sin(w)*14;
 const L=(x,y,h,col,a,t)=>`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M${-t} -20 C${-t} ${h*.4} ${-t*.6} ${h*.6} ${-t*.6} ${h} L${t*.85} ${h} C${t*.7} ${h*.6} ${t} ${h*.4} ${t} -20Z" fill="${col}"/><path d="M${-t*.2} ${h-4}h2M${t*.35} ${h-4}h2" stroke="#fff3dc" stroke-width="8" stroke-linecap="round"/></g>`;
 const ty=Math.sin(w*.5)*10;
 return `<g transform="translate(-290 -384)">${L(245,240,144,d,s,38)}${L(395,250,134,d,-s,27)}
 <g>${[[18,188,-50],[44,190,-28]].map(a=>`<path transform="translate(${a[0]} ${a[1]+ty*.8}) rotate(${a[2]})" d="M-9 4L0 -74L9 4Z" fill="#fff0d0"/>`).join('')}</g>
 ${plates('#f08a3c','#d9622b')}
 <path d="M-20 ${196+ty} C70 192 130 152 190 118 C250 86 330 96 388 152 C425 190 455 214 495 216 C540 216 574 236 574 256 C572 274 530 276 494 272 C455 276 425 284 392 290 C330 312 230 312 180 276 C130 236 60 212 -20 ${196+ty}Z" fill="${c}"/>
 <path d="M494 272 C455 276 425 284 392 290 C330 312 230 312 180 276 C250 290 340 284 400 262 C440 250 470 258 494 272Z" fill="${b}"/>
 ${[[210,165,13],[250,145,9],[290,170,15],[335,160,10],[240,205,10],[320,215,9],[170,180,8]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}" fill="${d}" opacity=".55"/>`).join('')}
 <circle cx="528" cy="237" r="11" fill="#fff"/><circle cx="531" cy="238" r="6" fill="#152018"/><path d="M574 256 q-24 10 -44 4" stroke="${d}" stroke-width="5" fill="none" stroke-linecap="round"/>
 ${L(215,235,149,c,-s,44)}${L(375,250,134,c,s,30)}</g>`}
function fossil(){const k='#f3e3c0';return `<g transform="translate(-290 -384)" stroke="${k}" fill="none" stroke-linecap="round">
 ${plates('#e4cd9f','#d6bb88')}<path d="M-20 200 C70 196 130 160 190 130 C250 104 330 112 388 164 C425 200 455 222 500 230" stroke-width="15" stroke-dasharray="15 19"/>
 ${[205,232,259,286,313,340,366].map((x,i)=>`<path d="M${x} ${[134,126,122,124,130,142,158][i]} q${-26} 70 ${10} ${[120,140,150,150,138,118,96][i]}" stroke-width="10"/>`).join('')}
 <path d="M196 150 L222 262 L200 372 L250 376" stroke-width="19" stroke-linejoin="round"/><path d="M380 190 L400 280 L384 372 L425 376" stroke-width="16" stroke-linejoin="round"/>
 <path d="M496 214 C540 210 582 234 580 254 C560 270 520 268 494 262Z" fill="${k}" stroke="none"/><circle cx="530" cy="236" r="9" fill="#4a2c22" stroke="none"/><path d="M500 280 L566 272" stroke-width="10"/>
 <path d="M18 190L-34 130M44 190L6 122" stroke-width="13"/></g>`}
const PAL={j:['#0d5c63','#8fd6a5','#fff1b8','#3c8d74','#23695c','#143f3d'],k:['#5b1f58','#ff8552','#ffe08a','#a63d5a','#6d2548','#38133a'],n:['#161b4d','#5b5bd6','#ffd1f0','#3a3a9c','#272a75','#14163f']};
function hill(y,a,f,ph,col){let d=`M-200 ${H}`;for(let x=-200;x<=W+200;x+=40)d+=`L${x} ${y+Math.sin(x*f+ph)*a+Math.sin(x*f*2.3+ph*2)*a*.35}`;return `<path d="${d}L${W+200} ${H}Z" fill="${col}"/>`}
function fern(x,y,s,c,t){let o='';for(let i=-3;i<=3;i++)o+=`<path transform="rotate(${i*24+Math.sin(t*1.6+x)*3})" d="M0 0 C-26 -70 -16 -140 0 -190 C16 -140 26 -70 0 0Z" fill="${c}"/>`;return g(x,y,s,o)}
function palm(x,y,s,c,t){let o=`<path d="M-14 0 C-4 -160 -18 -300 6 -420 L26 -420 C10 -300 22 -160 20 0Z" fill="${c}"/>`;for(let i=0;i<7;i++)o+=`<path transform="translate(16 -420) rotate(${-150+i*50/1+Math.sin(t+i)*3})" d="M0 0 C60 -50 130 -40 180 20 C120 0 60 10 0 0Z" fill="${c}"/>`;return g(x,y,s,o)}
function world(k,t,o={}){const c=PAL[k],gy=o.gy||1130,s=(o.sp||0)*t;let r=`<defs><linearGradient id="s${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".62" stop-color="${c[1]}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#s${k})"/>`;
 r+=`<circle cx="${o.sx||760}" cy="${gy-430}" r="190" fill="${c[2]}" opacity=".25"/><circle cx="${o.sx||760}" cy="${gy-430}" r="140" fill="${c[2]}"/>`;
 if(k=='k')r+=`<path d="M60 ${gy} L290 ${gy-400} L360 ${gy-400} L620 ${gy}Z" fill="${c[3]}"/><path d="M290 ${gy-400} L360 ${gy-400} L380 ${gy-345} L345 ${gy-370} L322 ${gy-320} L300 ${gy-365} L268 ${gy-345}Z" fill="#ffb14a"/>`+[0,1,2,3].map(i=>`<circle cx="${330+i*34+Math.sin(t+i)*8}" cy="${gy-440-i*62}" r="${38+i*17}" fill="${c[3]}" opacity="${.75-i*.13}"/>`).join('');
 r+=hill(gy-160,46,.006,s*.004+1,c[3]);
 for(let i=0;i<5;i++){const x=((i*290-s*.45)%1450+1450)%1450-180;r+=k=='j'||k=='k'?palm(x,gy-20,.8+(i%3)*.18,c[4],t):''}
 r+=hill(gy-30,20,.008,s*.006,c[4])+`<rect y="${gy}" width="${W}" height="${H}" fill="${c[5]}"/>`;return r}
function front(k,t,gy,sp){let r='';for(let i=0;i<6;i++){const x=((i*260-sp*t*1.5)%1560+1560)%1560-220;r+=fern(x,gy+170,.75+(i%2)*.3,PAL[k][4],t)}return r}
function T(x,y,s,txt,f='#fff',o={}){return `<text x="${x}" y="${y}" font-size="${s}" fill="${f}" text-anchor="${o.a||'middle'}" stroke="${o.st||'#1a0f24'}" stroke-width="${o.sw??s*.14}" stroke-linejoin="round" paint-order="stroke" ${o.x||''}>${txt}</text>`}
const pop=(t,a,x,y,c)=>{const k=back(p(t,a,.3));return k<=0?'':`<g transform="translate(${x} ${y}) scale(${k})">${c}</g>`};
function big(t,a,n,from){const v=Math.round(lerp(from,n,out(p(t,a,.8))));return pop(t,a,540,470,T(0,0,330,v,'#ffe14d')+T(0,130,92,'MILLION YEARS AGO'))}
let CH=[];function setWords(w){CH=[];let c=[];const fl=()=>{if(c.length)CH.push(c);c=[]};
 w=w.reduce((a,x)=>{if(a.length&&a[a.length-1].text==='T.'){a[a.length-1]={...a[a.length-1],text:'T. '+x.text,end_ms:x.end_ms}}else a.push({...x});return a},[]);
 for(const x of w){const n=c.map(y=>y.text).join(' ').length;if(c.length&&(c.length>=4||n+x.text.length>17))fl();c.push(x);if(/[.?!,]$/.test(x.text))fl()}fl()}
function caps(t){const ms=t*1000;let i=CH.findIndex((c,i)=>ms<(CH[i+1]?CH[i+1][0].start_ms:1e9));if(i<0)return'';const c=CH[i];if(ms<c[0].start_ms-60||ms>c[c.length-1].end_ms+500)return'';
 const s=.85+.15*back(p(ms,c[0].start_ms-40,140));let cur=0;c.forEach((w,j)=>{if(ms>=w.start_ms)cur=j});
 return `<g transform="translate(540 1420) scale(${s})">${T(0,0,104,c.map((w,j)=>`<tspan fill="${j==cur?'#ffe14d':'#fff'}">${w.text.replace(/[.,]+$/,'').toUpperCase()}</tspan>`).join(' '),'#fff',{sw:20,x:'xml:space="preserve"'})}</g>`}
let ENV=[];const ease=x=>x*x*(3-2*x);let EP={};
function swirl(o,t){if(o<=0)return'';let r='';for(let i=16;i>=0;i--){const R=i*95+((t*130)%95);r+=`<ellipse cx="540" cy="1380" rx="${R}" ry="${R}" fill="hsl(${(i*34+t*170)%360} 85% 58%)"/>`}return `<g opacity="${o}">${r}</g>`}
function lamp(t){return `<g transform="translate(118 1130)"><path d="M-44 0 L44 0 L62 290 L-62 290Z" fill="#ff7ad1" opacity=".35"/><path d="M-34 -34 H34 L44 0 H-44Z M-62 290 H62 L40 350 L62 400 H-62 L-40 350Z" fill="#2a1c3d"/>${[0,1,2,3].map(i=>`<ellipse cx="${Math.sin(t*.8+i*2)*12}" cy="${150+Math.sin(t*(.5+i*.13)+i*1.7)*105}" rx="${24+i*4}" ry="${28+Math.sin(t+i)*9}" fill="#ff4fa8"/>`).join('')}</g>`}
// EP = {dur, cuts:[t], zooms:[{type:'whoa'|'confused',in,out}], board(t)->svg (visible y 128..1180), pal(t)?}
function lvl(type,t,lag){return clamp((EP.zooms||[]).filter(z=>z.type==type).reduce((a,z)=>Math.max(a,p(t,z.in+lag,.3)-p(t,z.out-.3,.3)),0))}
function shoulderRex(t){return g(248,372,.42,rex(t*1.2,{mouth:.15+.1*Math.sin(t*2),angry:0}),true)}
function dismissed(t,a,line){let r=`<rect width="1080" height="1920" fill="#24463c"/>`+Array.from({length:14},(_,i)=>`<ellipse cx="${i*311%1080}" cy="${260+i*173%950}" rx="170" ry="36" fill="#fff" opacity=".035"/>`).join('');
 return r+pop(t,a,540,620,T(0,0,250,'CLASS','#f4f1e4',{sw:0}))+pop(t,a+.3,540,860,T(0,0,215,'DISMISSED','#ffe14d',{sw:0}))+pop(t,a+.65,540,1060,T(0,0,78,line,'#8ff0a4',{sw:0}))}
function draw(t){const c=(EP.zooms||[]).reduce((a,z)=>Math.max(a,ease(p(t,z.in-.45,.6))-ease(p(t,z.out-.1,.45))),0),wh=lvl('whoa',t,.05),z=lerp(1,1.62,c),cy=lerp(0,-1380*1.62+900,c);
 const f=(EP.cuts||[]).map(x=>{const d=t-x;return d>=0&&d<.12?`<rect x="78" y="148" width="924" height="900" fill="#fff" opacity="${.5*(1-d/.12)}"/>`:''}).join('');
 const board=`<rect x="46" y="116" width="988" height="964" rx="26" fill="#4a2c18"/><rect x="58" y="128" width="964" height="940" rx="18" fill="#8a5a30"/><svg x="78" y="148" width="924" height="900" viewBox="0 128 1080 1052" preserveAspectRatio="xMidYMid slice">${EP.board(t)}</svg>`;
 document.getElementById('r').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs><radialGradient id="wl" cx=".5" cy=".65" r=".8"><stop offset="0" stop-color="#5d3b86"/><stop offset="1" stop-color="#21143a"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#wl)"/>
 <g transform="translate(${540-540*z} ${cy}) scale(${z})">${wh?'':lamp(t)}${swirl(wh,t)}${wh>.99?'':`<g opacity="${1-wh}">${T(540,92,60,'PROFESSOR BAKED','#ffe14d',{sw:10})}${board}${f}</g>`}
 ${[0,1,2,3].map(i=>`<ellipse cx="${540+Math.sin(t*.23+i*1.9)*430}" cy="${1210+i*150+Math.sin(t*.4+i)*30}" rx="330" ry="46" fill="#cdbcff" opacity=".07"/>`).join('')}
 <g transform="translate(540 1445) scale(.98)">${host(t)}</g></g><g transform="translate(0 ${lerp(-292,175,c)})">${caps(t)}</g></svg>`}
window.host=function(t){const S='#c98d62',S2='#a96f48',S3='#8f5a38',K='#1c1615',K2='#40332e';
 const m=clamp(ENV[Math.round(t*30)]||0),who=lvl('whoa',t,.1),conf=lvl('confused',t,0);
 const cyc=t%3.9,bl=cyc>3.6?Math.sin((cyc-3.6)/.3*Math.PI):0;let open=lerp(.46,1.12,who);open=lerp(open,.58,conf)*(1-bl);
 const rot=Math.sin(t*.9)*3.2+conf*7,by=Math.sin(t*1.8)*6,lx=Math.sin(t*.55)*6*(1-who),ly=lerp(4,-1,who)-conf*7,mo=m*42+who*28;
 const eye=(x,k)=>{const h=29,w=43,lid=-h+2*h*(1-clamp(open*(k?1:.9)));return `<g transform="translate(${x} 2)"><clipPath id="me${k}"><path d="M${-w} 4 C-26 ${-h-4} 22 ${-h-4} ${w} 0 C24 ${h+2} -24 ${h+4} ${-w} 4Z"/></clipPath><g clip-path="url(#me${k})"><rect x="-60" y="-50" width="120" height="100" fill="#ffd6cf"/>
 <path d="M-42 4 q12 -7 20 1 M-40 12 q12 0 17 7 M42 2 q-13 -5 -18 3 M40 13 q-11 -1 -16 6" stroke="#dd3a30" stroke-width="3.6" fill="none"/>
 <circle cx="${lx}" cy="${ly}" r="19" fill="#3d2a20"/><circle cx="${lx}" cy="${ly}" r="${lerp(10,14,who)}" fill="#0d0809"/><circle cx="${lx+6}" cy="${ly-5}" r="4.5" fill="#fff"/>
 <rect x="-60" y="-60" width="120" height="${60+lid}" fill="${S2}"/><path d="M-60 ${lid}H60" stroke="#2a1a14" stroke-width="7"/></g>
 <path d="M${-w} 4 C-26 ${-h-4} 22 ${-h-4} ${w} 0" stroke="${S3}" stroke-width="4" fill="none"/><path d="M-34 ${h+9} q34 14 68 -2" stroke="${S3}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/></g>`};
 const curl=(x,y,r,i)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${K}"/><path d="M${x-r*.5} ${y+r*.15} a${r*.5} ${r*.5} 0 1 1 ${r*.75} ${r*.35}" stroke="${K2}" stroke-width="5" fill="none" stroke-linecap="round" transform="rotate(${i*67} ${x} ${y})"/>`;
 let back='',fr='';for(let i=0;i<=16;i++){const a=Math.PI*(1.04-i/16*1.08);back+=curl(Math.cos(a)*172,-62-Math.sin(a)*122,31+(i*7%5)*2,i)}
 [[-140,-104],[-112,-128],[-78,-138],[-44,-144],[-8,-141],[28,-146],[64,-139],[98,-131],[132,-110]].forEach((c,i)=>fr+=curl(c[0],c[1]+(i%2)*7,25+(i%3)*3,i+3));
 [[-160,-74,24],[-165,-40,20],[160,-76,24],[165,-42,20]].forEach((c,i)=>fr+=curl(c[0],c[1],c[2],i+1));
 const dye=['#ff5d8f','#ffb03b','#ffe14d','#4fd18b','#3fb6f2','#8a63f0','#ff5d8f'];
 let beads='';for(let i=0;i<=22;i++){const u=i/22*2-1;beads+=`<rect x="-7" y="-5" width="14" height="10" rx="4" fill="${i%2?'#f4ecd9':'#d9cdb2'}" transform="translate(${u*92} ${282+(1-u*u)*76}) rotate(${-u*52})"/>`}
 return `<g transform="translate(0 ${by})">
 <path d="M-330 900 C-335 480 -300 350 -120 300 L120 300 C300 350 335 480 330 900Z" fill="#8a6a45"/>
 <clipPath id="sh"><path d="M-112 296 L112 296 L60 900 L-60 900Z"/></clipPath><g clip-path="url(#sh)">${dye.map((c,i)=>`<circle cx="${Math.sin(t)*4}" cy="500" r="${290-i*42}" fill="${c}"/>`).join('')}</g>
 <path d="M-92 180 L92 180 L100 296 Q0 392 -100 296Z" fill="${S2}"/>${beads}
 <path d="M-122 298 L-90 290 L-22 620 L-70 900 L-140 900 L-160 520 L-120 480 L-175 440Z M122 298 L90 290 L22 620 L70 900 L140 900 L160 520 L120 480 L175 440Z" fill="#6f5233"/>
 <g transform="rotate(${rot} 0 240)">${back}
 <ellipse cx="-160" cy="30" rx="24" ry="42" fill="${S2}"/><ellipse cx="160" cy="30" rx="24" ry="42" fill="${S2}"/>
 <path d="M-156 -80 C-160 10 -154 90 -144 158 Q-141 180 -126 194 L-78 244 Q-62 262 -38 263 L38 263 Q62 262 78 244 L126 194 Q141 180 144 158 C154 90 160 10 156 -80 C120 -170 -120 -170 -156 -80Z" fill="${S}"/>
 <path d="M-147 136 L-144 158 Q-141 180 -126 194 L-78 244 Q-62 262 -38 263 L38 263 Q62 262 78 244 L126 194 Q141 180 144 158 L147 136 Q138 164 118 180 L74 226 Q60 242 36 243 L-36 243 Q-60 242 -74 226 L-118 180 Q-138 164 -147 136Z" fill="${S2}" opacity=".62"/>
 ${Array.from({length:70},(_,i)=>{const q=Math.abs(Math.sin(i*12.9898)*43758.5453)%1,z=Math.abs(Math.sin(i*78.233)*12543.123)%1,x=(q-.5)*150;return `<circle cx="${x}" cy="${222+z*34-Math.max(0,Math.abs(x)-45)*.55}" r="1.7" fill="#3a261c" opacity=".42"/>`}).join('')}
 ${fr}
 <circle cx="-170" cy="80" r="15" fill="none" stroke="#8d93a3" stroke-width="9"/><circle cx="-170" cy="80" r="15" fill="none" stroke="#d5d9e2" stroke-width="6"/><path d="M-182 72 a15 15 0 0 1 11 -8" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="170" cy="80" r="15" fill="none" stroke="#8d93a3" stroke-width="9"/><circle cx="170" cy="80" r="15" fill="none" stroke="#d5d9e2" stroke-width="6"/><path d="M158 72 a15 15 0 0 1 11 -8" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
 <path d="M-15 14 C-18 56 -50 76 -45 101 C-38 118 -18 108 0 114 C18 108 38 118 45 101 C50 76 18 56 15 14Z" fill="#b87d54"/><path d="M-28 105 q9 -8 18 1 M28 105 q-9 -8 -18 1" stroke="#6e4028" stroke-width="6" fill="none" stroke-linecap="round"/>
 <g transform="translate(0 172)"><path d="M-68 -2 C-44 -20 -20 -27 0 -19 C20 -27 44 -20 68 -4 C56 ${17+mo*.9} 28 ${29+mo} 0 ${29+mo} C-28 ${29+mo} -56 ${17+mo*.9} -68 -2Z" fill="#b4635b"/><path d="M-68 -2 C-44 -20 -20 -27 0 -19 C20 -27 44 -20 68 -4 C40 2 -40 4 -68 -2Z" fill="#98504a"/>
 <path d="M-54 -1 Q0 4 54 -3 Q44 ${10+mo} 0 ${12+mo} Q-44 ${10+mo} -54 -1Z" fill="#421118"/>${mo>9?`<path d="M-42 1 Q0 5 42 0 L36 12 Q0 16 -36 12Z" fill="#fff6e6"/><ellipse cy="${7+mo*.84}" rx="23" ry="${mo*.22}" fill="#ee787d"/>`:''}</g>
 <path d="M-8 139 C-26 134 -50 141 -72 158 C-52 154 -28 151 -9 150Z M8 139 C26 134 50 141 72 156 C52 153 28 151 9 150Z" fill="#33231c" opacity=".5"/>${Array.from({length:22},(_,i)=>{const q=(i%11+1)/12,sg=i<11?-1:1,x=sg*(8+q*66),y=138+q*q*17;return `<path d="M${x} ${y} l${sg*(4+q*5)} 11" stroke="#2a1c16" stroke-width="2.6" opacity=".62" stroke-linecap="round"/>`}).join('')}
 ${eye(-73,0)}${eye(73,1)}
 <path d="M-122 ${-52-who*28-conf*3} q42 ${-20+conf*8} 88 ${-1+conf*6} M34 ${-54-who*28-conf*26} q46 ${-18-conf*6} 88 3" stroke="#211815" stroke-width="17" fill="none" stroke-linecap="round"/>
 <g><path fill-rule="evenodd" d="M-166 -46 C-120 -58 -60 -52 -22 -38 Q0 -32 22 -38 C60 -52 120 -58 166 -46 L163 -16 Q150 -10 147 10 C143 52 126 66 84 66 C44 66 28 52 16 8 Q0 -8 -16 8 C-28 52 -44 66 -84 66 C-126 66 -143 52 -147 10 Q-150 -10 -163 -16Z M-134 -20 C-134 30 -124 50 -84 50 C-48 50 -38 38 -28 -8 C-30 -28 -60 -36 -92 -36 C-124 -36 -134 -32 -134 -20Z M134 -20 C134 30 124 50 84 50 C48 50 38 38 28 -8 C30 -28 60 -36 92 -36 C124 -36 134 -32 134 -20Z" fill="#15161c"/>
 <path d="M-122 -14 l26 -14 M-122 6 l54 -30 M50 -8 l28 -18" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".22"/><path d="M-150 -38 q50 -10 110 4 M40 -34 q60 -14 110 -4" stroke="#4a4d5c" stroke-width="4" fill="none" stroke-linecap="round"/></g>
 <g transform="translate(6 -190) rotate(-7)"><path d="M-128 -4 C-120 40 120 40 128 -4 L112 -52 H-112Z" fill="#23233f"/><path d="M0 -118 L232 -52 L0 12 L-232 -52Z" fill="#32325c"/><circle cy="-54" r="9" fill="#ffe14d"/><path d="M0 -54 L176 -36 q${10+Math.sin(t*1.7)*14} 50 ${Math.sin(t*1.7)*16} 104" stroke="#ffe14d" stroke-width="8" fill="none"/><path d="M${170+Math.sin(t*1.7)*16} 66 l24 0 l8 52 h-40Z" fill="#ffe14d"/></g>
 </g>${EP.pal?EP.pal(t):shoulderRex(t)}</g>`}
