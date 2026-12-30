const SY=[['#ffb347',46],['#6fc3ff',26],['#ff7a5c',22]];
const stars=(t,sp=0)=>`<rect width="1080" height="1920" fill="#120c33"/><circle cx="200" cy="300" r="420" fill="#5a2a86" opacity=".35"/><circle cx="920" cy="980" r="460" fill="#1f5a9c" opacity=".35"/>`+Array.from({length:70},(_,i)=>{const x=(((i*157.3)%1140-t*sp*(1+i%3*.5))%1140+1140)%1140-30,y=128+(i*211.7)%1060;return sp>150?`<path d="M${x} ${y}h${sp*.12*(1+i%3*.5)}" stroke="#fff" stroke-width="${3+i%3}" opacity="${.35+.2*(i%3)}" stroke-linecap="round"/>`:`<circle cx="${x}" cy="${y}" r="${2+i%3*1.4}" fill="#fff" opacity="${.45+.45*Math.sin(t*3+i)}"/>`}).join('');
let GAL='';for(let a=0;a<4;a++)for(let i=0;i<95;i++){const u=i/95,r=40+u*330,th=a*Math.PI/2+u*4.4,j=k=>((Math.sin(i*k+a*7)*43758.5)%1)*(16+u*34);
 GAL+=`<circle cx="${(Math.cos(th)*r+j(12.9)).toFixed(1)}" cy="${(Math.sin(th)*r+j(78.2)).toFixed(1)}" r="${(20-u*11).toFixed(1)}" fill="${['#ffd9f4','#c79bff','#8fb4ff','#ff9ed2'][(i+a)%4]}" opacity="${(.8-u*.35).toFixed(2)}"/>`}
const galaxy=(t,x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="385" fill="#7b4fd6" opacity=".22"/><g transform="rotate(${t*9})">${GAL}</g><circle r="92" fill="#ffe9a8" opacity=".45"/><circle r="62" fill="#fff4cf"/></g>`;
const GX=540,GY=800,GR=265,ang=f=>Math.PI/2-f*2*Math.PI,at=(f,r=GR)=>[GX+Math.cos(ang(f))*r,GY+Math.sin(ang(f))*r];
const arc=(f0,f1,c,w=20)=>{const n=40;let d='';for(let i=0;i<=n;i++){const q=at(lerp(f0,f1,i/n));d+=(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)}return `<path d="${d}" stroke="#1a0f24" stroke-width="${w+12}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`};
const earth=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="60" fill="#3fa7f2" stroke="#fff" stroke-width="7"/><clipPath id="ec"><circle r="56"/></clipPath><g clip-path="url(#ec)" fill="#5fcf72"><path d="M-60 -30 q30 -30 54 -8 q10 24 -16 34 q-30 6 -38 -26Z"/><path d="M6 6 q36 -18 50 12 q-6 40 -34 36 q-26 -16 -16 -48Z"/><path d="M10 -58 q24 0 30 18 q-20 10 -30 -18Z"/></g></g>`;
const orbit=`<circle cx="${GX}" cy="${GY}" r="${GR}" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="4 24" stroke-linecap="round" opacity=".8"/>`;
// Pip: feet at 0, about 330 tall
function pip(t,o={}){const m=o.m||0,b=o.blink??(t%3.1>2.95),R=o.raise||0,body='#45b6e6',dk='#2584b4',fr='#ff8f66',fd='#e0643c',lk=o.look||0;
 const hand=(x,y)=>`<circle cx="${x}" cy="${y}" r="19" fill="${body}"/>`;
 const arm=(sx,sy,ex,ey)=>`<path d="M${sx} ${sy} Q${(sx+ex)/2+(sx>0?18:-18)} ${(sy+ey)/2+14} ${ex} ${ey}" stroke="${dk}" stroke-width="27" fill="none" stroke-linecap="round"/>${hand(ex,ey)}`;
 const rx=lerp(-86,-176,R),ry=lerp(-66,-262+Math.sin(t*13)*10*R,R);
 return `<g><ellipse cy="2" rx="86" ry="12" fill="#0003"/>${R>.05?arm(-52,-96,rx,ry):''}
 <ellipse cy="-84" rx="66" ry="72" fill="${body}"/><ellipse cy="-92" rx="40" ry="52" fill="#d6f3ff"/>
 <path d="M-80 -78 l20 -22 20 24 20 -26 20 26 20 -26 20 24 20 -20 C88 -28 58 4 0 4 C-58 4 -88 -28 -80 -78Z" fill="#fff7e6" stroke="#dccfae" stroke-width="5" stroke-linejoin="round"/><circle cx="-34" cy="-38" r="8" fill="#e9d9b0"/><circle cx="26" cy="-26" r="10" fill="#e9d9b0"/><circle cx="46" cy="-54" r="6" fill="#e9d9b0"/>
 <g transform="translate(0 ${-205-m*7}) rotate(${(o.tilt||0)+Math.sin(t*1.7)*3})">
 ${Array.from({length:9},(_,i)=>{const a=Math.PI*(1.12-i*.155*1);return `<circle cx="${Math.cos(a)*122}" cy="${-14-Math.sin(a)*112}" r="25" fill="${fd}"/>`}).join('')}
 <ellipse cy="-18" rx="124" ry="112" fill="${fr}"/>${[-72,-38,0,38,72].map((x,i)=>`<circle cx="${x}" cy="${[-66,-96,-106,-96,-66][i]}" r="11" fill="${fd}"/>`).join('')}
 <path d="M-62 -52 L-72 -138 L-30 -66Z M62 -52 L72 -138 L30 -66Z" fill="#fff3d6" stroke="#dcc79a" stroke-width="4" stroke-linejoin="round"/>
 <path d="M-34 62 Q0 ${78+m*44} 34 62 L30 40 H-30Z" fill="${dk}"/><path d="M-26 60 Q0 ${68+m*38} 26 60 L22 46 H-22Z" fill="#7a1f35"/>
 <path d="M-94 2 C-96 -72 96 -72 94 2 C92 38 48 44 30 60 Q0 74 -30 60 C-48 44 -92 38 -94 2Z" fill="${body}"/>
 <path d="M-30 58 Q0 74 30 58 Q20 36 0 34 Q-20 36 -30 58Z" fill="#ffd257"/><path d="M-14 32 L0 -8 L14 32Z" fill="#fff3d6" stroke="#dcc79a" stroke-width="4" stroke-linejoin="round"/>
 <circle cx="-74" cy="28" r="12" fill="#ff9ec0" opacity=".8"/><circle cx="74" cy="28" r="12" fill="#ff9ec0" opacity=".8"/>
 ${[-44,44].map(x=>`<circle cx="${x}" cy="-10" r="37" fill="#fff" stroke="#2a1838" stroke-width="10"/>`+(b?`<path d="M${x-22} -8 q22 14 44 0" stroke="#2a1838" stroke-width="8" fill="none" stroke-linecap="round"/>`:`<circle cx="${x+lk}" cy="-8" r="19" fill="#2a1838"/><circle cx="${x+lk+7}" cy="-16" r="7" fill="#fff"/>`)).join('')}
 <path d="M-8 -14 q8 -8 16 0" stroke="#2a1838" stroke-width="9" fill="none"/></g>
 ${R>.05?'':arm(-54,-96,-84,-70)}${o.hold||arm(54,-96,o.point?142:84,o.point?-150:-70)}</g>`}
const wheel=t=>`<path d="M-54 -96 L-62 -104 M54 -96 L62 -104" stroke="#2584b4" stroke-width="27" stroke-linecap="round"/><g transform="translate(0 -92) rotate(${Math.sin(t*5)*38})"><circle r="68" fill="none" stroke="#1c1626" stroke-width="22"/><circle r="68" fill="none" stroke="#5b4b75" stroke-width="7"/><path d="M-62 0H62M0 0V62" stroke="#1c1626" stroke-width="17"/><circle r="22" fill="#e3132c"/><circle cx="-66" r="20" fill="#45b6e6"/><circle cx="66" r="20" fill="#45b6e6"/></g>`;
const face=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-16" cy="-6" r="6"/><circle cx="16" cy="-6" r="6"/><path d="M-16 10q16 16 32 0" stroke="#000" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
function car(t,x,y,s){const b=Math.sin(t*16)*5,wh=q=>`<g transform="translate(${q} 0) rotate(${t*620})"><circle r="66" fill="#1c1626"/><circle r="34" fill="#d9deea"/><path d="M-30 0H30M0 -30V30" stroke="#7d8599" stroke-width="9"/></g>`;
 return `<g transform="translate(${x} ${y}) scale(${s})">${[0,1,2].map(i=>{const u=(t*2.2+i/3)%1;return `<circle cx="${-370-u*150}" cy="${-30-u*30}" r="${18+u*34}" fill="#fff" opacity="${.5*(1-u)}"/>`}).join('')}<g transform="translate(0 ${b})">
 <g transform="translate(110 -262)">${Array.from({length:12},(_,i)=>`<path transform="rotate(${i*30+t*50})" d="M-15 -92 L0 -132 L15 -92Z" fill="#ffb300"/>`).join('')}<circle r="96" fill="#ffd23e"/><path d="M-62 -26 h54 q0 40 -28 40 q-26 0 -26 -40Z M8 -26 h54 q0 40 -28 40 q-26 0 -26 -40Z M-12 -22h24" fill="#1c1626" stroke="#1c1626" stroke-width="6"/><path d="M-30 38q30 28 60 0" stroke="#8a4b00" stroke-width="10" fill="none" stroke-linecap="round"/></g>
 ${earth(-88,-206,1.05)}${face(-88,-200,1)}<g transform="translate(-246 -196)"><circle r="54" fill="#ff7a5c"/><circle cx="-22" cy="-26" r="10" fill="#d85a40"/><circle cx="26" cy="-24" r="7" fill="#d85a40"/></g>${face(-246,-190,.9)}
 <path d="M-350 -30 C-356 -140 -330 -160 -290 -160 L190 -160 C260 -156 350 -130 356 -60 L352 -20 H-350Z" fill="#e3364f"/><path d="M-350 -62 H354 L352 -20 H-350Z" fill="#b51f3b"/><path d="M196 -160 L236 -262" stroke="#cfe9ff" stroke-width="15" stroke-linecap="round"/><circle cx="330" cy="-88" r="21" fill="#fff3a8"/><path d="M170 -170 L206 -214" stroke="#1c1626" stroke-width="15" stroke-linecap="round"/>
 </g>${wh(-215)}${wh(215)}</g>`}
const tag=(t,a,x,y,s,txt,c)=>pop(t,a,x,y,T(0,0,s,txt,c));
function board(t){let r='';
 if(t<3.65){const e=out(p(t,-.4,1)),rot=Math.sin(t*1.5)*5;r=stars(t,40)+galaxy(t*2,lerp(760,700,e),620,.95);
  const ex=lerp(-260,520,e),ey=1190+Math.sin(t*2)*10;
  r+=`<g transform="translate(${ex} ${ey}) rotate(${rot}) scale(4.6)">${earth(0,0,1).replace(/ec/g,'e2')}</g>`+`<g transform="translate(${ex} ${ey}) rotate(${rot})">${g(-125,-262,.78,steg(t*5),false,-12)}${g(165,-256,.86,rex(t*6,{mouth:.45+.35*Math.sin(t*9)}),false,16)}</g>`;
  r+=t<1.45?tag(t,-.3,540,330,190,'DINOSAURS','#ffe14d')+tag(t,.9,540,470,120,'LIVED ON THE'):tag(t,1.45,540,340,205,'OTHER SIDE','#ffe14d')+tag(t,2.45,540,480,130,'OF THE GALAXY')}
 else if(t<6.8){const a=at(0),b=at(.5);r=stars(t)+galaxy(t,GX,GY,1)+orbit+pop(t,3.8,a[0],a[1],earth(0,0,.75))+pop(t,4.5,b[0],b[1],earth(0,0,.75).replace(/ec/g,'e3')+g(0,-36,.42,steg(t*4)));
  r+=tag(t,3.8,a[0]+165,a[1]+30,100,'US','#8ff0a4')+tag(t,4.5,b[0]+230,b[1]-20,100,'DINOS','#ff9a4d')+tag(t,3.75,540,320,150,'SAME PLANET')+(t>5.1?`<path d="M${GX-150} ${GY+190} C${GX-235} ${GY+60} ${GX-235} ${GY-60} ${GX-150} ${GY-180}" stroke="#ffe14d" stroke-width="16" fill="none" stroke-dasharray="34 24" stroke-dashoffset="${-t*90}" stroke-linecap="round"/>`:'')}
 else if(t<11){r=stars(t,900)+`<path d="M0 1080 H1080 V1200 H0Z" fill="#2b2050"/><path d="M0 1080H1080" stroke="#ff7ad1" stroke-width="10"/><path d="M-200 1136H1300" stroke="#ffe14d" stroke-width="14" stroke-dasharray="110 80" stroke-dashoffset="${t*1400}"/>`+car(t,lerp(-500,540,out(p(t,6.75,.9))),1040,1.12);
  r+=t<8.95?tag(t,7.2,540,285,115,'OUR WHOLE')+tag(t,7.4,540,470,165,'SOLAR SYSTEM','#ffe14d'):tag(t,8.98,540,330,190,'DOING LAPS','#ffe14d')+tag(t,9.9,540,470,120,'AROUND THE GALAXY')}
 else if(t<14.9){const f=p(t,11.2,3.1),q=at(1-f);r=stars(t)+galaxy(t,GX,GY,1)+orbit+arc(1,1-f,'#ffe14d')+`<g transform="translate(${at(0)[0]} ${at(0)[1]})">${[0,1,2,3,4,5].map(i=>`<rect x="${i%2*22-22}" y="${-66+i*22}" width="22" height="22" fill="#fff"/><rect x="${(i+1)%2*22-22}" y="${-66+i*22}" width="22" height="22" fill="#1c1626"/>`).join('')}</g>`+earth(q[0],q[1],.8);
  r+=t<12.45?tag(t,11.15,540,400,260,'1 LAP','#ffe14d'):pop(t,12.5,540,350,T(0,0,220,Math.round(lerp(0,230,out(p(t,12.5,.9)))),'#ffe14d'))+tag(t,13.4,540,470,110,'MILLION YEARS')}
 else if(t<17.45){r=world('j',t,{sp:90})+g(lerp(300,600,p(t,14.9,2.6)),1150,1.45,steg(t*5))+front('j',t,1150,90)+tag(t,15.55,540,360,165,'STEGOSAURUS','#ffe14d')+tag(t,16.4,540,480,92,'150 MILLION YEARS AGO')}
 else if(t<19.5){const n=at(0),f=.65*out(p(t,17.6,1.1)),q=at(f);r=stars(t)+galaxy(t,GX,GY,1)+orbit+arc(0,f,'#ff9a4d')+earth(n[0],n[1],.55)+earth(q[0],q[1],.85).replace(/ec/g,'e4')+(t>18.2?g(q[0],q[1]-42,.4,steg(t*5)):'');
  r+=tag(t,17.5,n[0]+165,n[1]+35,86,'NOW','#8ff0a4')+tag(t,18.2,540,340,180,'WAAAY OVER','#ffe14d')+tag(t,18.85,540,460,120,'THERE')}
 else if(t<26.1){const sp=ENV[Math.round(t*30)]||0;r=plain('#4b7f6b','#1f4438');
  if(t<21.5)r+=rays(t,'#fff')+g(540,1160,lerp(1.2,1.95,back(p(t,19.5,.35))),pip(t,{m:sp,raise:1,blink:false}))+tag(t,20.0,540,330,190,'ACTUALLY...','#ffe14d');
  else{const X=690,s=.92,f=.28*out(p(t,22.6,1)),q=at(f),n=at(0);r+=`<g transform="translate(${X-GX*s} ${800-GY*s}) scale(${s})">${galaxy(t,GX,GY,.95)}${orbit}<path d="M${GX} ${GY} L${n[0]} ${n[1]} ${Array.from({length:21},(_,i)=>{const z=at(f*i/20);return `L${z[0]} ${z[1]}`}).join(' ')}Z" fill="#ffe14d" opacity=".5"/>${arc(0,f,'#ffe14d')}${earth(n[0],n[1],.6)}${earth(q[0],q[1],.75).replace(/ec/g,'e5')}${g(q[0],q[1]-38,.42,rex(t*4,{mouth:.4}))}</g>`+g(205,1160,1.25,pip(t,{m:sp,point:1,blink:false,look:6}));
   r+=t<23.25?tag(t,21.6,540,340,190,'T. REX','#ff9a4d'):tag(t,23.25,540,340,180,'1/4 LAP AGO','#ffe14d')}}
 else if(t<28.4){r=plain('#ffcf5a','#d9771f')+rays(t,'#fff')+g(540,1160,1.5,pip(t,{raise:1,blink:true}))+tag(t,26.2,540,275,120,'PIP IS')+tag(t,26.7,540,470,175,'ALWAYS RIGHT','#ffe14d');
  r+=[['PIP','1','#45b6e6',185],['PROF','0','#8a6a45',895]].map(([a,b,c,x],i)=>pop(t,26.9+i*.15,x,800,`<rect x="-135" y="-165" width="270" height="330" rx="26" fill="${c}" stroke="#fff" stroke-width="12"/>${T(0,-70,82,a)}${T(0,120,190,b,'#ffe14d')}`)).join('')}
 else if(t<33.2){const h=t>31.9,k=h?Math.sin(t*80)*14*(1-p(t,31.9,.5)):0,gx=lerp(-150,470,out(p(t,28.4,1.4)));
  r=`<g transform="translate(${k} ${k*.6})">`+world('k',t<31.9?t:31.9,{sp:t<31.9?260:0});
  r+=`<path d="M850 1150V560M1010 1150V560" stroke="#f4f4f4" stroke-width="16"/>${Array.from({length:24},(_,i)=>`<rect x="${842+(i%8)*22}" y="${560+(i/8|0)*22}" width="22" height="22" fill="${(i+(i/8|0))%2?'#fff':'#1c1626'}"/>`).join('')}${T(930,700,74,'FINISH','#fff')}`;
  r+=g(gx,1160,1.2,rex(h?0:t*10,{mouth:h?.9:.35+.3*Math.sin(t*9),look:h?4:0,lookY:h?-7:0,angry:h?0:1}));
  const u=p(t,30.9,1);if(t>30.9&&!h)r+=`<g transform="translate(${lerp(1150,770,u)} ${lerp(80,1060,u)})"><path d="M-52 -20 L60 -330 L150 -290 L52 20Z" fill="#ffb03b" opacity=".85"/><path d="M-26 -20 L70 -230 L110 -200 L30 10Z" fill="#fff3a8"/><circle r="66" fill="#6d4a3a"/><circle cx="-20" cy="-14" r="15" fill="#50342a"/><circle cx="22" cy="20" r="11" fill="#50342a"/></g>`;
  if(h){const e=out(p(t,31.9,.5));r+=`<circle cx="770" cy="1060" r="${e*230}" fill="#ff8a2f"/><circle cx="770" cy="1060" r="${e*160}" fill="#ffd23e"/><circle cx="770" cy="1060" r="${e*85}" fill="#fff"/><rect width="1080" height="1920" fill="#fff" opacity="${.8*(1-p(t,31.9,.3))}"/>`}
  r+='</g>'+(t<30.4?tag(t,28.9,540,340,160,'BIG DINOSAURS'):tag(t,30.45,540,295,165,"DIDN'T FINISH",'#ffe14d')+tag(t,31.65,540,485,165,'ONE LAP'))}
 else if(t<36.5)r=stars(t,900)+`<path d="M0 1080 H1080 V1200 H0Z" fill="#2b2050"/>`+car(t,540+Math.sin(t*5)*60,1040,1.12)+tag(t,33.3,540,360,170,'WAIT...','#ffe14d');
 else r=dismissed(t,36.6,'SHOULD PIP TEACH NEXT?');
 return r}
const plain=(c1,c2)=>`<defs><radialGradient id="pg"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient></defs><rect width="1080" height="1920" fill="url(#pg)"/>`;
const rays=(t,c)=>[...Array(12)].map((_,i)=>`<path transform="translate(540 760) rotate(${i*30+t*12})" d="M0 0 L-110 -1100 L110 -1100Z" fill="${c}" opacity=".13"/>`).join('');
const inPip=t=>t>19.5&&t<24.75,_h=window.host;
window.host=t=>{if(!inPip(t))return _h(t);const e=ENV;ENV=[];const r=_h(t);ENV=e;return r};
EP={dur:38.7,cuts:[3.65,6.8,11,14.9,17.45,19.5,21.5,26.15,28.4],zooms:[{type:'whoa',in:24.9,out:26.15},{type:'confused',in:33.85,out:36.45}],board,
 pal:t=>{const w=t>33.6&&t<36.6;return g(w||(t>24.7&&t<26.2)?212:262,w?345:372,w?.82:.72,pip(t,w?{hold:wheel(t),look:Math.sin(t*3)*7,m:.25}:{m:inPip(t)?ENV[Math.round(t*30)]||0:0,raise:p(t,18.3,.25)-p(t,24.6,.3)}))}};
