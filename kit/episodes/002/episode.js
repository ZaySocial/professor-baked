const leaf=(x,y,r,l,w,c)=>`<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0 C${w} ${l*.3} ${w*.8} ${l*.8} 0 ${l} C${-w*.8} ${l*.8} ${-w} ${l*.3} 0 0Z" fill="${c}"/><path transform="translate(${x} ${y}) rotate(${r})" d="M0 ${l*.08}V${l*.86}" stroke="#0003" stroke-width="3"/>`;
// Velociraptor facing right, feet at y=0. f = feathers 0..1
function raptor(w,o={}){const f=o.f??1,c=o.c||'#b5793f',d=o.d||'#7a4a26',b=o.b||'#f0d3a2',a1=o.a1||'#2f8f8a',a2=o.a2||'#e8b23a',m=o.mouth??.3;
 const s=Math.sin(w)*22,bob=w?Math.abs(Math.cos(w))*6:0,j=m*26;
 const leg=(col,a,x)=>`<g transform="translate(${x} 205) rotate(${a})"><path d="M-40 -30 C-50 30 -20 70 14 78 C20 92 -10 116 -20 136 L-6 164 L46 164 L44 152 L12 148 L4 138 C26 118 44 98 42 72 C52 40 46 0 30 -34Z" fill="${col}"/><path d="M4 150 C10 120 34 118 40 134 C28 130 20 138 18 152Z" fill="${o.claw||'#fff3dc'}"/><path d="M32 164l10-7M44 163l9-5" stroke="#fff3dc" stroke-width="6" stroke-linecap="round"/></g>`;
 const wing=[...Array(7)].map((_,i)=>leaf(352-i*13,206+i*3,(24+i*11),(128-i*7)*f,17,i%2?a1:a2)).join('');
 return `<g transform="translate(-270 -369)">${leg(d,-s,262)}<g transform="translate(0 ${-bob})">
 ${f>0?[-34,-18,-2,14,30].map((r,i)=>leaf(-50,168,90+r,112*f,20,i%2?a2:a1)).join(''):''}
 <g transform="rotate(${j} 432 128)"><path d="M424 126 L520 130 C520 142 490 148 456 148 C438 148 426 142 424 134Z" fill="${d}"/></g><path d="M436 126 L520 128 L510 ${132+j*1.25} L436 134Z" fill="#5a1220" opacity="${m>.1?1:0}"/><g transform="rotate(${j} 432 128)"><path d="M428 134 L520 134 C516 144 490 149 456 148 C438 148 426 142 424 134Z" fill="${d}"/></g>
 ${f>0?[0,1,2,3].map(i=>leaf(412-i*13,82+i*12,128-i*8,46*f,11,i%2?a2:a1)).join(''):''}
 <path d="M-76 166 C40 160 130 150 205 146 C262 140 322 146 350 122 C366 100 378 76 412 68 C448 62 500 82 530 108 C536 122 522 130 506 130 L434 132 C414 142 406 166 394 196 C374 242 322 258 270 252 C220 246 190 214 150 200 C80 186 0 180 -76 178Z" fill="${c}"/>
 <path d="M434 132 C414 142 406 166 394 196 C374 242 322 258 270 252 C318 240 352 212 370 178 C380 152 402 136 434 132Z" fill="${b}"/>
 ${f>0?[...Array(11)].map((_,i)=>leaf(120+i*21,152-i*.6,96,(24+i%3*5)*f,8,i%2?d:a1)).join(''):[...Array(8)].map((_,i)=>`<path d="M${130+i*26} 152 q10 22 2 40" stroke="${d}" stroke-width="9" fill="none" stroke-linecap="round"/>`).join('')}
 <path d="M446 131l5 11 6-11 6 12 6-12 6 11 6-11 6 11 6-11 6 9 5-9z" fill="#fff8e8"/><circle cx="446" cy="94" r="13" fill="${o.eye||'#ffe14d'}"/><circle cx="449" cy="95" r="${o.pupil||6}" fill="#1b1020"/><path d="M426 78 L464 90" stroke="${d}" stroke-width="8" stroke-linecap="round"/></g>
 ${leg(c,s,244)}<g transform="translate(0 ${-bob})"><path d="M362 196 q24 16 20 40 l22 6 M382 236 l10 18" stroke="${d}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${f>0?wing:''}</g></g>`}
// turkey facing left, feet at y=0
function turkey(t,o={}){const n=Math.sin(t*5)*5;return `<g>${[...Array(11)].map((_,i)=>leaf(50,-130,180+(-75+i*15),210,30,['#8a4a24','#c9772f','#6b3519'][i%3])).join('')}
 <path d="M-22 -60 l-8 56 m0 0 l-24 4 m24 -4 l14 5 M34 -60 l6 56 m0 0 l-24 4 m24 -4 l16 5" stroke="#e08a35" stroke-width="10" fill="none" stroke-linecap="round"/>
 <path d="M-90 -130 C-90 -210 30 -230 90 -160 C130 -100 70 -40 0 -44 C-60 -46 -90 -80 -90 -130Z" fill="#5a2f1a"/><path d="M0 -150 C50 -176 100 -140 92 -100 C60 -80 20 -90 0 -150Z" fill="#7d4524"/>
 <g transform="rotate(${n} -70 -160)"><path d="M-92 -120 C-110 -170 -112 -220 -100 -252 C-90 -276 -56 -272 -54 -244 C-54 -200 -44 -170 -34 -140Z" fill="#7fb7d6"/><circle cx="-84" cy="-250" r="31" fill="#7fb7d6"/><path d="M-110 -256 L-146 -240 L-110 -234Z" fill="#f4b23c"/><path d="M-116 -244 q-22 20 -10 58 q22 -14 18 -52z" fill="#e2323c"/><circle cx="-90" cy="-257" r="9" fill="#fff"/><circle cx="-92" cy="-256" r="5" fill="#111"/>${o.angry?'<path d="M-108 -274 L-78 -264" stroke="#234" stroke-width="7" stroke-linecap="round"/>':''}</g></g>`}
function pigeon(t){return `<g transform="translate(236 368) rotate(${Math.sin(t*9)*2})"><path d="M-14 -4v-34M18 -4v-34M-26 0h24M6 0h24" stroke="#e8667a" stroke-width="8" stroke-linecap="round"/><path d="M-62 -90 C-60 -150 20 -160 60 -110 L128 -76 L58 -52 C20 -24 -50 -34 -62 -90Z" fill="#8d97ab"/><path d="M-10 -100 C30 -120 70 -96 96 -78 C56 -56 10 -60 -10 -100Z" fill="#697287"/><path d="M-62 -90 C-70 -130 -72 -160 -56 -178 C-30 -200 0 -180 -4 -150 C-6 -130 6 -120 14 -112 C-10 -84 -40 -80 -62 -90Z" fill="#3f8f7d"/><circle cx="-36" cy="-172" r="33" fill="#7b86a0"/><path d="M-66 -174 L-96 -162 L-64 -156Z" fill="#3a3f4d"/><circle cx="-42" cy="-178" r="16" fill="#ff8a2b"/><circle cx="-45" cy="-177" r="8" fill="#111"/></g>`}
const plain=(c1,c2)=>`<defs><radialGradient id="pg"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient></defs><rect width="1080" height="1920" fill="url(#pg)"/>`;
const rays=(t,c)=>[...Array(12)].map((_,i)=>`<path transform="translate(540 760) rotate(${i*30+t*12})" d="M0 0 L-110 -1100 L110 -1100Z" fill="${c}" opacity=".16"/>`).join('');
function board(t){let r='';const k=PAL.k;
 if(t<6.95){const fl=[2.85,3.05,5.0].some(x=>t>x&&t<x+.09);const s=1.62+Math.max(0,t-2.8)*.05,e=out(p(t,-.25,.9));
  r=world('n',t,{sx:800})+`<rect width="1080" height="1920" fill="#12001c" opacity=".35"/>`+(fl?'<rect width="1080" height="1920" fill="#dfe6ff" opacity=".85"/>':'')+
  g(lerp(-520,500,e),1165,s,raptor(0,{f:0,c:'#5f7d4a',d:'#39502e',b:'#9fb37c',mouth:.5+.4*Math.sin(t*7),eye:'#ff4438',pupil:4}),false,Math.sin(t*2)*1.5)+
  (t<2.75?pop(t,-.1,540,330,T(0,0,140,'SCARIEST DINO?','#ffe14d')):'')+pop(t,2.8,540,330,T(0,0,170,'VELOCIRAPTOR','#ff5a4d'))+pop(t,4.5,540,455,T(0,0,88,'MOVIE MONSTER'))}
 else if(t<13.4){const sh=back(p(t,7.95,.5)),s=t<7.95?1.75:lerp(1.75,.74,clamp(sh,0,1.1)),f=back(p(t,11.9,.45)),z=out(p(t,11.3,.6));
  r=world('k',t,{sx:540})+(z<1?`<g opacity="${1-z}">${pop(t,8.6,790,1150,`<g transform="scale(1.25)">${turkey(t)}</g>`)}</g>`:'')+
  g(lerp(lerp(500,300,clamp(sh)),500,z),1155,lerp(s,1.4,z),raptor(z>0&&z<1?t*7:0,{f,c:t<11.9?'#5f7d4a':undefined,d:t<11.9?'#39502e':undefined,b:t<11.9?'#9fb37c':undefined,mouth:.25+.2*Math.sin(t*6)}))+front('k',t,1150,0);
  if(t<8.3)r+=t>=7?`<g transform="translate(540 560) rotate(-9) scale(${lerp(2.6,1,out(p(t,7,.12)))})"><rect x="-300" y="-135" width="600" height="250" rx="24" fill="#e3132c" stroke="#fff" stroke-width="14"/>${T(0,72,210,'NOPE','#fff',{sw:0})}</g>`:'';
  else if(t<11.3)r+=pop(t,9.3,540,330,T(0,0,130,'SIZE OF A'))+pop(t,10,540,540,T(0,0,220,'TURKEY','#ffe14d'));
  else r+=pop(t,11.95,540,400,T(0,0,230,'FEATHERS!','#6fe0d6'));}
 else if(t<18.75){r=plain('#3d5a80','#141c33');const B='#f1e2bd';
  r+=`<g transform="translate(540 800) rotate(-7)">`;
  const xs=[-260,-156,-52,52,156,260],q=i=>back(p(t,17.4+i*.13,.35));
  xs.forEach((x,i)=>{const v=q(i);if(v>0)r+=leaf(x,46,14-i*5+Math.sin(t*3+i)*2,300*v,44,i%2?'#2f8f8a':'#e8b23a')});
  r+=`<path d="M-400 -60 C-440 -100 -470 -40 -430 0 C-470 40 -430 90 -390 56 C-250 30 250 30 390 56 C430 90 474 40 432 0 C474 -44 430 -100 390 -62 C250 -24 -250 -24 -400 -60Z" fill="${B}"/><path d="M-380 34 C-250 14 250 14 380 34" stroke="#cdb685" stroke-width="12" fill="none"/>`;
  xs.forEach((x,i)=>{const v=back(p(t,14.7+i*.1,.3));if(v>0)r+=`<circle cx="${x}" cy="36" r="${22*v}" fill="#ff6a4d" stroke="#fff" stroke-width="6"/>`});r+='</g>';
  r+=t<17.3?pop(t,14.75,540,400,T(0,0,170,'LITTLE BUMPS','#ff8d73'))+pop(t,15.9,540,520,T(0,0,84,'ON A REAL ARM BONE')):pop(t,17.4,540,400,T(0,0,150,'FEATHERS'))+pop(t,17.9,540,545,T(0,0,150,'PLUGGED IN','#6fe0d6'));}
 else if(t<23.8){const kick=t>22.3?1:0,kz=out(p(t,22.3,.35));r=plain('#ff9a4d','#8c1f3f')+rays(t,'#fff');
  r+=g(lerp(500,420,kz)+Math.sin(t*40)*(t>20.6&&t<21.2?7:0),lerp(1150,1060,kz),lerp(1.45,2.0,kz),raptor(kick?0:t*9,{mouth:.6+.4*Math.sin(t*14),claw:kick?'#fff':undefined}),false,-6*kz);
  r+=t<22.3?pop(t,20.6,540,330,T(0,0,190,'ANGRY'))+pop(t,21.1,540,520,T(0,0,210,'TURKEY','#ffe14d')):pop(t,22.4,540,340,T(0,0,180,'FOOT KNIVES','#ffe14d'))+(()=>{const u=Math.sin(t*10)*8;return `<path d="M${880+u} 720 C${900+u} 850 820 960 ${640+u} ${1002}" stroke="#fff" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M${640+u} 1002 l54 -44 m-54 44 l66 20" stroke="#fff" stroke-width="22" stroke-linecap="round"/>`})();}
 else if(t<27.7){r=plain('#7ed0b2','#1d5d5a')+rays(t,'#fff');
  r+=pop(t,25.3,235,1040,g(0,0,1.15,turkey(t)))+pop(t,26.2,570,940,T(0,0,260,'=','#ffe14d'))+pop(t,26.7,850,1040,g(0,0,.66,rex(t*4,{mouth:.4}),true))+pop(t,25.35,540,340,T(0,0,190,'BIRDS ARE'))+pop(t,26.7,540,530,T(0,0,190,'DINOSAURS','#ffe14d'));}
 else if(t<35.1){const u=back(p(t,31.1,.45));r=plain('#ffd27a','#c2562c')+rays(t,'#fff');
  r+=`<ellipse cx="540" cy="1110" rx="430" ry="50" fill="#fff" opacity=".9"/><ellipse cx="540" cy="1100" rx="350" ry="32" fill="#e8e2ee"/>`;
  r+=`<path d="M210 1085 h660 v-60 h-660z" fill="#e0a45a"/><path d="M200 1030 h680 v-26 h-680z" fill="#f6dcae"/>`;
  r+=`<path d="M190 1006 q60 40 115 0 q60 40 115 0 q60 40 115 0 q60 40 115 0 q60 40 115 0 q60 40 125 0 v-36 h-700z" fill="#6cc04a"/><path d="M200 975 h680 q20 -34 -20 -44 h-640 q-40 10 -20 44z" fill="#f3c9a5"/><path d="M215 950 h640 M230 938 h600" stroke="#d99b72" stroke-width="6"/>`;
  if(u>0)r+=`<clipPath id="pp"><rect y="0" width="1080" height="935"/></clipPath><g clip-path="url(#pp)">${g(470,lerp(1420,1130,u),1.15,rex(0,{mouth:.5+.4*Math.sin(t*9)}))}</g>`;
  const lift=u*0;r+=`<g transform="translate(${u*250} ${-u*150}) rotate(${u*24} 540 860)" ${u>0?'opacity="1"':''}><path d="M190 932 C180 800 300 770 540 770 C780 770 900 800 890 932Z" fill="#e0a45a"/><path d="M190 932 h700 v-24 h-698z" fill="#f6dcae"/><path d="M300 830 l20 10 M420 805 l22 8 M560 815 l22 -6 M690 808 l20 10 M780 850 l18 10" stroke="#fbe7c2" stroke-width="12" stroke-linecap="round"/></g>`;
  r+=t<31.1?pop(t,28.6,540,370,T(0,0,210,'TURKEY','#fff'))+pop(t,29.2,540,570,T(0,0,170,'SANDWICH')):pop(t,31.1,540,340,T(0,0,210,'DINOSAUR','#ffe14d'))+pop(t,32.1,540,510,T(0,0,140,'SANDWICH'));}
 else if(t<43.4){const op=out(p(t,37.7,.5));r=plain('#46407a','#1a1535');
  r+=`<rect x="250" y="250" width="580" height="910" rx="36" fill="#cfd8e6"/><rect x="284" y="284" width="512" height="842" rx="18" fill="#fffbe0"/><circle cx="540" cy="560" r="430" fill="#fff6b0" opacity="${.3*op}"/><path d="M284 640h512M284 900h512" stroke="#b9c4d6" stroke-width="14"/>`;
  r+=`<rect x="320" y="520" width="76" height="116" rx="12" fill="#7fb7ff"/><rect x="414" y="560" width="110" height="76" rx="12" fill="#ff8a7a"/><circle cx="620" cy="602" r="34" fill="#7ccf5a"/><circle cx="694" cy="604" r="32" fill="#ffb03b"/><rect x="560" y="1010" width="180" height="104" rx="16" fill="#9ad8c2"/><rect x="330" y="990" width="130" height="124" rx="16" fill="#e8b7ff"/>`;
  r+=g(530,892,.62,raptor(0,{mouth:.2,pupil:8}));
  if(op<1)r+=`<g transform="translate(250 0) scale(${1-op*.92} 1) translate(-250 0)"><rect x="250" y="250" width="580" height="910" rx="36" fill="#e6ecf5"/><rect x="760" y="560" width="26" height="240" rx="13" fill="#8c99b0"/><rect x="330" y="380" width="120" height="140" fill="#ffe14d" transform="rotate(-5 390 450)"/></g>`;else r+=`<rect x="196" y="250" width="54" height="910" rx="18" fill="#e6ecf5"/>`;
  r+=pop(t,35.6,540,350,op>.3?'':T(0,0,170,'DINO HUNTER','#ffe14d'));}
 else r=dismissed(t,43.95,'WHICH DINO NEXT?');
 return r}
EP={dur:45.6,cuts:[6.95,13.4,18.75,23.8,27.7,35.1],zooms:[{type:'whoa',in:33.45,out:35.0},{type:'confused',in:39.45,out:43.2}],board,
 pal:t=>t>40.85&&t<43.35?`<g transform="translate(0 ${lerp(140,0,back(p(t,40.85,.35)))})">${pigeon(t)}</g>`:t>40.6&&t<40.85?'':shoulderRex(t)};
