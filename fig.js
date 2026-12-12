/* ---------- Übungs-Illustrationen (eigene Zeichnungen, einheitlicher Stil) ---------- */
const FIG=(()=>{
const L={T:34,N:3,R:7.5,UA:19,FA:18,TH:27,SH:26,FT:10};
const G=128;
const rad=d=>d*Math.PI/180;
const V=(a,l)=>[Math.sin(rad(a))*l,Math.cos(rad(a))*l];
const ad=(p,v)=>[p[0]+v[0],p[1]+v[1]];
const f1=v=>Math.round(v*10)/10;
const P2=p=>f1(p[0])+','+f1(p[1]);
function ik(S,P,l1,l2,bend){let dx=P[0]-S[0],dy=P[1]-S[1];let d=Math.hypot(dx,dy)||.01;const m=l1+l2-.05;if(d>m){dx=dx/d*m;dy=dy/d*m;d=m}
  const mn=Math.abs(l1-l2)+.5;if(d<mn){dx=dx/d*mn;dy=dy/d*mn;d=mn}
  const a=Math.acos(Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d))));const b=Math.atan2(dy,dx)+bend*a;
  const E=[S[0]+Math.cos(b)*l1,S[1]+Math.sin(b)*l1];const T=[S[0]+dx,S[1]+dy];return[E,T]}
function limb(R,lim,l1,l2,def){if(!lim)return null;if(lim.p){const[E,T]=ik(R,lim.p,l1,l2,lim.b??def);return[E,T]}
  const E=ad(R,V(lim.u,l1));return[E,ad(E,V(lim.f,l2))]}
/* Seitenansicht: Figur schaut nach rechts */
function joints(p){const t=p.t||0,su=p.su||0;const P=p.h;const S=ad(ad(P,V(180-t,L.T)),[0,-su]);
  const hd=ad(S,V(180-t-(p.hd||0),L.N+L.R));
  const A=limb(S,p.A,L.UA,L.FA,1),A2=limb(S,p.A2||p.A,L.UA,L.FA,1);
  const Gg=limb(P,p.G,L.TH,L.SH,-1),G2=limb(P,p.G2||p.G,L.TH,L.SH,-1);
  const toe=(K,F,fd)=>{const phi=Math.atan2(F[1]-K[1],F[0]-K[0])*180/Math.PI;const a=fd!=null?fd:phi-90;return[F[0]+Math.cos(rad(a))*L.FT,F[1]+Math.sin(rad(a))*L.FT]};
  const J={P,S,Hd:hd,t,cv:p.cv||0};
  if(A){J.E=A[0];J.H=A[1]}if(A2){J.E2=A2[0];J.H2=A2[1]}
  if(Gg){J.K=Gg[0];J.F=Gg[1];J.Tt=toe(J.K,J.F,p.fd)}if(G2){J.K2=G2[0];J.F2=G2[1];J.Tt2=toe(J.K2,J.F2,p.fd2??p.fd)}
  return J}
const ln=(a,b,w,c,o)=>`<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${o!=null?` stroke-opacity="${o}"`:''}/>`;
const pl=(pts,w,c,o)=>`<polyline points="${pts.map(P2).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o!=null?` stroke-opacity="${o}"`:''}/>`;
const INK='var(--ink)',MU='var(--mute)',AC='var(--acc)',CARD='var(--figbg,var(--card))';
const C_={skin:'var(--skin,#e0ad8c)',skin2:'var(--skin2,#c38a69)',shirt:'var(--shirt,#2f3640)',shirt2:'var(--shirt2,#4a525d)',shorts:'var(--shorts,#56606c)',shorts2:'var(--shorts2,#6d7782)',hair:'var(--hair,#3a2b24)',shoe:'var(--shoe,#1f2328)',sole:'var(--sole,#c9ced4)'};
const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
function capsule(a,b,ra,rb,fill,ol){const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||.01,nx=-dy/l,ny=dx/l;const e=ol?1.4:0;ra+=e;rb+=e;const col=ol?CARD:fill;
  const pts=[[a[0]+nx*ra,a[1]+ny*ra],[b[0]+nx*rb,b[1]+ny*rb],[b[0]-nx*rb,b[1]-ny*rb],[a[0]-nx*ra,a[1]-ny*ra]];
  return`<path d="M${P2(pts[0])}L${P2(pts[1])}L${P2(pts[2])}L${P2(pts[3])}Z" fill="${col}"/><circle cx="${f1(a[0])}" cy="${f1(a[1])}" r="${f1(ra)}" fill="${col}"/><circle cx="${f1(b[0])}" cy="${f1(b[1])}" r="${f1(rb)}" fill="${col}"/>`}
function calf(K,F,fr,col,ol){/* Unterschenkel mit Wadenwölbung nach hinten */const dx=F[0]-K[0],dy=F[1]-K[1],l=Math.hypot(dx,dy)||.01,ux=dx/l,uy=dy/l,nx=-uy*fr,ny=ux*fr;const e=ol?1.4:0;
  const A=(t,w)=>[K[0]+dx*t+nx*w,K[1]+dy*t+ny*w];const pts=[A(0,4.1+e),A(.32,4.9+e),A(1,2.5+e),A(1,-2.5-e),A(.3,-3.6-e),A(0,-4.1-e)];
  return`<path d="M${P2(pts[0])}Q${P2(A(.15,5.2+e))} ${P2(pts[1])}L${P2(pts[2])}L${P2(pts[3])}L${P2(pts[4])}Q${P2(A(.1,-4.2-e))} ${P2(pts[5])}Z" fill="${ol?CARD:col}"/><circle cx="${f1(K[0])}" cy="${f1(K[1])}" r="${f1(4.1+e)}" fill="${ol?CARD:col}"/>`}
function limbSet(J,which,far){const o=[];const sk=far?C_.skin2:C_.skin,sh=far?C_.shirt2:C_.shirt,so=far?C_.shorts2:C_.shorts;
  const S=J.S,P=J.P;const E=which?J.E2:J.E,H=which?J.H2:J.H,K=which?J.K2:J.K,F=which?J.F2:J.F,T=which?J.Tt2:J.Tt;
  const leg=ol=>{if(!K)return'';const m=lerp(P,K,.55);let r='';
    r+=capsule(P,m,6.6,5.6,so,ol)+capsule(m,K,5.3,4.1,sk,ol)+calf(K,F,J.face||1,sk,ol);
    /* Schuh */const dx=T[0]-F[0],dy=T[1]-F[1],l=Math.hypot(dx,dy)||.01,ux=dx/l,uy=dy/l;const heel=[F[0]-ux*3,F[1]-uy*3+0.5],toe=[T[0]+ux*1.5,T[1]+uy*1.5];
    r+=capsule(heel,toe,3.4,2.7,C_.shoe,ol);if(!ol)r+=ln([heel[0]-uy*2.7,heel[1]+ux*2.7],[toe[0]-uy*2.2,toe[1]+ux*2.2],1.5,C_.sole);return r};
  const arm=ol=>{if(!E)return'';const m=lerp(S,E,.42);return capsule(S,m,4.6,4.2,sh,ol)+capsule(m,E,3.9,3.1,sk,ol)+capsule(E,H,3.1,2.4,sk,ol)+`<circle cx="${f1(H[0])}" cy="${f1(H[1])}" r="${ol?4.3:2.9}" fill="${ol?CARD:sk}"/>`};
  return{leg:leg(true)+leg(false),arm:arm(true)+arm(false)}}
function torsoPath(J,ol){const P=J.P,S=J.S,dx=S[0]-P[0],dy=S[1]-P[1],l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,fx=-uy,fy=ux;const e=ol?1.4:0;
  const cn=[-dy/l*J.cv,dx/l*J.cv];const A=(t,w,c=0)=>[P[0]+dx*t+fx*w+cn[0]*c,P[1]+dy*t+fy*w+cn[1]*c];
  /* vorne: Bauch, Brust; hinten: Rücken */
  const pts={hb:A(0,-7-e),wb:A(.4,-6-e,1),cb:A(.75,-6.6-e,.6),sb:A(.98,-5.6-e),sf:A(.98,5.2+e),cf:A(.78,7.6+e,.6),wf:A(.42,5.8+e,1),hf:A(0,6.6+e)};
  return`M${P2(pts.hb)}Q${P2(A(.2,-7.4-e,.6))} ${P2(pts.wb)}Q${P2(A(.6,-6.4-e,1))} ${P2(pts.cb)}Q${P2(A(.92,-6.6-e,.3))} ${P2(pts.sb)}Q${P2(A(1.08,0))} ${P2(pts.sf)}Q${P2(A(.9,8-e*0+e,.3))} ${P2(pts.cf)}Q${P2(A(.6,6.6+e,1))} ${P2(pts.wf)}Q${P2(A(.2,6+e,.6))} ${P2(pts.hf)}Q${P2(A(-.08,0))} ${P2(pts.hb)}Z`}
function headH(J,ol){const S=J.S,Hd=J.Hd;const e=ol?1.4:0;const dx=Hd[0]-S[0],dy=Hd[1]-S[1],l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,fx=-uy,fy=ux;
  if(ol)return capsule(S,lerp(S,Hd,.55),3.6,3.4,C_.skin,true)+`<circle cx="${f1(Hd[0])}" cy="${f1(Hd[1])}" r="${L.R+e}" fill="${CARD}"/>`;
  const nose=[Hd[0]+fx*7.6+ux*.5,Hd[1]+fy*7.6+uy*.5];
  return capsule(S,lerp(S,Hd,.55),3.6,3.4,C_.skin,false)+`<ellipse cx="${f1(Hd[0]+fx*.4)}" cy="${f1(Hd[1]+fy*.4)}" rx="${L.R}" ry="${L.R+.6}" transform="rotate(${f1(Math.atan2(dy,dx)*180/Math.PI+90)} ${P2(Hd)})" fill="${C_.skin}"/><circle cx="${f1(nose[0])}" cy="${f1(nose[1])}" r="1.5" fill="${C_.skin}"/>`+
    `<path d="M${P2([Hd[0]-fx*7.4+ux*1,Hd[1]-fy*7.4+uy*1])}A7.6 7.6 0 0 1 ${P2([Hd[0]+fx*5.6+ux*4.6,Hd[1]+fy*5.6+uy*4.6])}Q${P2([Hd[0]+ux*2.2,Hd[1]+uy*2.2])} ${P2([Hd[0]-fx*5.6-ux*2,Hd[1]-fy*5.6-uy*2])}Z" fill="${C_.hair}"/>`+
    `<circle cx="${f1(Hd[0]-fx*1.2)}" cy="${f1(Hd[1]-fy*1.2)}" r="1.7" fill="${C_.skin2}"/>`}
function body(J,ghost){const o=[];const far=limbSet(J,1,true),near=limbSet(J,0,false);
  o.push(far.arm,far.leg);
  o.push(`<path d="${torsoPath(J,true)}" fill="${CARD}"/>`,headH(J,true));
  o.push(headH(J,false),`<path d="${torsoPath(J,false)}" fill="${C_.shirt}"/>`);
  /* Hosenbund */{const P=J.P,S=J.S,dx=S[0]-P[0],dy=S[1]-P[1],l=Math.hypot(dx,dy)||1,fx=-dy/l,fy=dx/l;o.push(capsule([P[0]-fx*4.5,P[1]-fy*4.5],[P[0]+fx*4.5,P[1]+fy*4.5],3.6,3.6,C_.shorts,false))}
  o.push(near.leg,near.arm);
  return `<g${ghost?' opacity=".2"':''}>${o.join('')}</g>`}
/* Frontansicht */
function fjoints(p){const cx=p.cx||100,hy=p.hy,sw=10.5,hw=6.5,th=p.th||31;const sy=hy-th;const tilt=p.ht||0;
  const J={front:1,cx,hy,sy,Hd:[cx+Math.sin(rad(tilt))*12,sy-12+Math.abs(Math.sin(rad(tilt)))*2]};
  const Sr=[cx+sw,sy+3],Sl=[cx-sw,sy+3];J.Sr=Sr;J.Sl=Sl;
  const mir=q=>q&&{...q,p:q.p&&[2*cx-q.p[0],q.p[1]],b:q.b!=null?-q.b:undefined};
  const r=limb(Sr,p.R,L.UA,L.FA,-1),l=limb(Sl,p.Lh||mir(p.R),L.UA,L.FA,1);if(r){J.Er=r[0];J.Hr=r[1]}if(l){J.El=l[0];J.Hl=l[1]}
  const Hr=[cx+hw,hy],Hl=[cx-hw,hy];J.Pr=Hr;J.Pl=Hl;
  if(p.sit){const k=p.k||[cx+12,hy+2],kl=p.kl||[2*cx-k[0],k[1]],fr=p.f||[k[0]+1,G-4],fl=p.fl||[2*cx-fr[0],fr[1]];J.Kr=k;J.Kl=kl;J.Fr=fr;J.Fl=fl}
  else{const fr=p.f||[cx+9,G-4];const rr=limb(Hr,{p:fr,b:p.kb??-1},L.TH,L.SH,-1),rl=limb(Hl,{p:p.fl||[2*cx-fr[0],fr[1]],b:-(p.kb??-1)},L.TH,L.SH,1);J.Kr=rr[0];J.Fr=rr[1];J.Kl=rl[0];J.Fl=rl[1]}
  return J}
function fbody(J,ghost){const o=[];const sk=C_.skin;
  const leg=(H,K,F,s,ol)=>{const m=lerp(H,K,.55);let r=capsule(H,m,7,5.8,C_.shorts,ol)+capsule(m,K,5.6,4.4,sk,ol)+capsule(K,F,4.4,2.7,sk,ol);r+=capsule([F[0]-s*1,F[1]+1],[F[0]+s*5.5,F[1]+2],3.2,2.8,C_.shoe,ol);return r};
  const arm=(S,E,H,ol)=>{if(!E)return'';const m=lerp(S,E,.42);return capsule(S,m,4.8,4.3,C_.shirt,ol)+capsule(m,E,4,3.2,sk,ol)+capsule(E,H,3.2,2.5,sk,ol)+`<circle cx="${f1(H[0])}" cy="${f1(H[1])}" r="${ol?4.4:3}" fill="${ol?CARD:sk}"/>`};
  for(const ol of[true,false]){o.push(leg(J.Pr,J.Kr,J.Fr,1,ol),leg(J.Pl,J.Kl,J.Fl,-1,ol))}
  const cx=J.cx,hy=J.hy,sy=J.sy;
  o.push(`<path d="M${P2([cx-9,hy+3])}L${P2([cx-8.5,hy-4])}L${P2([cx+8.5,hy-4])}L${P2([cx+9,hy+3])}Z" fill="${C_.shorts}"/>`);
  o.push(capsule([cx,sy-2],[cx,sy-8],3.8,3.6,sk,true),capsule([cx,sy-2],[cx,sy-8],3.8,3.6,sk,false));
  o.push(`<circle cx="${f1(J.Hd[0])}" cy="${f1(J.Hd[1])}" r="${L.R+1.4}" fill="${CARD}"/><ellipse cx="${f1(J.Hd[0])}" cy="${f1(J.Hd[1])}" rx="${L.R}" ry="${L.R+.8}" fill="${sk}"/><path d="M${P2([J.Hd[0]-7.4,J.Hd[1]-1])}A7.6 7.8 0 0 1 ${P2([J.Hd[0]+7.4,J.Hd[1]-1])}Q${P2([J.Hd[0],J.Hd[1]-4])} ${P2([J.Hd[0]-7.4,J.Hd[1]-1])}Z" fill="${C_.hair}"/>`);
  o.push(`<path d="M${P2([cx-8,hy-3])}Q${P2([cx-9.5,(hy+sy)/2])} ${P2([cx-12.5,sy+2])}Q${P2([cx,sy-3])} ${P2([cx+12.5,sy+2])}Q${P2([cx+9.5,(hy+sy)/2])} ${P2([cx+8,hy-3])}Z" fill="${CARD}" stroke="${CARD}" stroke-width="2.8"/><path d="M${P2([cx-8,hy-3])}Q${P2([cx-9.5,(hy+sy)/2])} ${P2([cx-12.5,sy+2])}Q${P2([cx,sy-3])} ${P2([cx+12.5,sy+2])}Q${P2([cx+9.5,(hy+sy)/2])} ${P2([cx+8,hy-3])}Z" fill="${C_.shirt}"/>`);
  for(const ol of[true,false]){o.push(arm(J.Sr,J.Er,J.Hr,ol),arm(J.Sl,J.El,J.Hl,ol))}
  return `<g${ghost?' opacity=".2"':''}>${o.join('')}</g>`}
/* Gerät */
const EQ='var(--mute)';
const D={
  fr:(pts,w=3.5)=>pl(pts,w,EQ,.75),
  thin:(a,b)=>ln(a,b,1.6,EQ,.9),
  cab:(a,b)=>ln(a,b,1.4,AC,.9),
  pad:(c,len,th,ang=0,col)=>`<rect x="${f1(c[0]-len/2)}" y="${f1(c[1]-th/2)}" width="${len}" height="${th}" rx="${th/2}" transform="rotate(${f1(ang)} ${P2(c)})" fill="${col||EQ}" fill-opacity="${col?1:.5}"/>`,
  disc:(c,r=11)=>`<circle cx="${f1(c[0])}" cy="${f1(c[1])}" r="${r}" fill="${CARD}" stroke="${EQ}" stroke-width="3"/><circle cx="${f1(c[0])}" cy="${f1(c[1])}" r="${Math.max(1.6,r/5)}" fill="${EQ}"/>`,
  db:c=>`<circle cx="${f1(c[0])}" cy="${f1(c[1])}" r="5.2" fill="${CARD}" stroke="${AC}" stroke-width="3"/>`,
  grip:c=>`<circle cx="${f1(c[0])}" cy="${f1(c[1])}" r="3.6" fill="${AC}"/>`,
  roll:c=>`<circle cx="${f1(c[0])}" cy="${f1(c[1])}" r="5" fill="${AC}"/>`,
  pul:c=>`<circle cx="${f1(c[0])}" cy="${f1(c[1])}" r="4" fill="${CARD}" stroke="${EQ}" stroke-width="2.4"/>`,
  stack:(x,y,w=13,h=40)=>{let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${EQ}" fill-opacity=".35"/>`;for(let i=y+5;i<y+h;i+=5)s+=ln([x+1.5,i],[x+w-1.5,i],1,CARD);return s},
  ground:(a=8,b=192)=>ln([a,G],[b,G],1.5,EQ,.5),
  mat:(a,b)=>`<rect x="${a}" y="${G-3}" width="${b-a}" height="4" rx="2" fill="${EQ}" fill-opacity=".35"/>`,
  arrow:(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);if(l<6)return'';const ux=dx/l,uy=dy/l,s=[a[0]+ux*3,a[1]+uy*3],e=[b[0]-ux*3,b[1]-uy*3];
    const h1=[e[0]-ux*6-uy*4,e[1]-uy*6+ux*4],h2=[e[0]-ux*6+uy*4,e[1]-uy*6-ux*4];return ln(s,e,2.2,AC)+`<path d="M${P2(h1)} L${P2(e)} L${P2(h2)}" fill="none" stroke="${AC}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`},
  lever:(pv,end,plate)=>{let s=ln(pv,end,4,EQ,.75)+`<circle cx="${f1(pv[0])}" cy="${f1(pv[1])}" r="3" fill="${EQ}"/>`;if(plate){const q=typeof plate==='number'?plate:.45;s+=D.disc([pv[0]+(end[0]-pv[0])*q,pv[1]+(end[1]-pv[1])*q],10)}return s},
  bench:(x1,x2,y=100,leg=true)=>D.pad([(x1+x2)/2,y+3],x2-x1,7)+(leg?D.fr([[x1+6,y+6],[x1+6,G]])+D.fr([[x2-6,y+6],[x2-6,G]]):''),
  seat:(x,y=98,len=26)=>D.pad([x,y+3.5],len,7)+D.fr([[x,y+7],[x,G-2],[x-12,G-2],[x+12,G-2]]),
  back:(J,off=9,len=34)=>{const dx=J.S[0]-J.P[0],dy=J.S[1]-J.P[1],l=Math.hypot(dx,dy);const nx=dy/l,ny=-dx/l;const m=[(J.P[0]+J.S[0])/2-nx*off+dx/l*3,(J.P[1]+J.S[1])/2-ny*off+dy/l*3];
    return D.pad(m,len,7,Math.atan2(dy,dx)*180/Math.PI)},
  bar:c=>`<rect x="${f1(c[0]-14)}" y="${f1(c[1]-1.6)}" width="28" height="3.2" rx="1.6" fill="${AC}"/>`,
};
/* ---------- Bausteine ---------- */
const stand=(x=96,t=0,o={})=>({h:[x,71+(o.dy||0)],t,G:{p:[x+(o.fx??4),G-4]},...o.p});
const seated=(x,o={})=>({h:[x,o.y??94],t:o.t??-8,G:{p:o.f||[x+30,G-4]},...o.p});
/* Maschinen sitzend drücken */
function press(o){const x=78,a=seated(x,{t:-12,f:[110,G-4]}),b={...a};
  const H={h:[[100,62],[125,60]],inc:[[98,57],[116,34]],dec:[[100,68],[124,78]]}[o.dir||'h'];a.A={p:H[0]};b.A={p:H[1]};
  const pv={h:[96,12],inc:[78,18],dec:[104,10]}[o.dir||'h'];
  return{st:J=>D.seat(x,98)+D.back(J)+(o.kind==='sel'?D.stack(30,60,13,62)+D.fr([[44,60],[44,14],[pv[0],14]]):D.fr([[pv[0]-14,G-2],[pv[0]-10,pv[1]-4],[pv[0],pv[1]-4]])),
    a,b,mv:J=>(o.kind==='pl'?D.lever(pv,J.H,.55):D.lever(pv,J.H))+D.grip(J.H)}}
function shoulderPress(o){const x=82,a=seated(x,{t:-5,f:[112,G-4]}),b={...a};a.A={p:[94,54]};b.A={p:[90,22]};
  if(o.db)return{st:J=>D.seat(x,98)+D.back(J),a,b,mv:J=>D.db(J.H)};
  if(o.bar)return stood('ohp');
  const pv=[52,34];return{st:J=>D.seat(x,98)+D.back(J)+(o.kind==='sel'?D.stack(26,64,13,58):''),a,b,mv:J=>D.lever(pv,J.H,o.kind==='pl'?.4:0)+D.grip(J.H)}}
function pulldown(o){const x=88,a={h:[x,96],t:-12,G:{p:[118,G-4]}},b={...a};a.A={p:[102,8]};b.A={p:[96,58]};const pu=[104,4];
  return{st:J=>D.seat(x,100)+D.pad([116,86],14,7)+D.fr([[150,G-2],[150,2],[pu[0],2]])+(o.pl?'':D.stack(141,70,13,52)),a,b,
    mv:J=>o.pl?D.lever([60,24],J.H,.35)+D.grip(J.H):D.pul(pu)+D.cab(pu,J.H)+(o.v?D.grip(J.H):D.bar(J.H))}}
function row(o){const x=74,a={h:[x,96],t:8,G:{p:[106,G-4]}},b={...a};
  const H={m:[[128,66],[90,68]],hi:[[126,32],[92,58]],lo:[[128,86],[90,80]]}[o.h||'m'];a.A={p:H[0]};b.A={p:H[1]};
  return{st:J=>D.seat(x,100)+D.pad([97,68],26,7,-82),a,b,mv:J=>(o.pl?D.lever([150,o.h==='hi'?10:116],J.H,.5):D.cab([150,J.H[1]],J.H)+D.pul([150,J.H[1]]))+D.grip(J.H)}}
function cableRow(){const a={h:[66,106],t:24,G:{p:[108,112]}},b={h:[66,106],t:-6,G:{p:[108,112]}};a.A={p:[120,104]};b.A={p:[82,90]};const pu=[134,106];
  return{st:J=>D.bench(40,90,104,false)+D.fr([[40,110],[40,G],[90,G],[90,110]])+D.pad([114,112],16,5,-75)+D.fr([[134,G],[134,96]])+D.pul(pu),a,b,mv:J=>D.cab(pu,J.H)+D.grip(J.H)}}
/* Frontansicht-Varianten */
function fly(o){const sit=o.sit!==false;const hy=sit?96:71;
  const H={fly:[[146,60],[112,62]],rev:[[112,62],[148,60]],lat:[[118,94],[146,58]],cab:[[150,46],[110,72]],cross:[[148,38],[108,90]],low:[[146,98],[108,50]],latdb:[[116,98],[146,62]]}[o.k];
  const base={cx:100,hy,sit,k:sit?[114,hy+3]:undefined,f:sit?[115,G-4]:[110,G-4]};
  const a={...base,R:{p:H[0],b:-1}},b={...base,R:{p:H[1],b:-1}};
  const pulY={cab:46,cross:12,low:118}[o.k];
  return{front:1,st:J=>(sit?D.pad([100,hy+6],34,7)+D.fr([[100,hy+9],[100,G-2]]):'')+(sit&&o.k!=='lat'?D.fr([[56,G-2],[56,14],[144,14],[144,G-2]]):'')+(pulY?D.fr([[184,G-2],[184,4]])+D.fr([[16,G-2],[16,4]])+D.pul([180,pulY])+D.pul([20,pulY]):''),
    a,b,mv:J=>(pulY?D.cab([180,pulY],J.Hr)+D.cab([20,pulY],J.Hl):'')+(o.k==='lat'?D.pad(J.Er,9,6,0,AC)+D.pad(J.El,9,6,0,AC):o.k==='latdb'?D.db(J.Hr)+D.db(J.Hl):D.grip(J.Hr)+D.grip(J.Hl)),arr:'Hr'}}
function legsFront(o){const hy=96;const kA=o.k==='add'?[134,99]:[110,99],kB=o.k==='add'?[109,99]:[134,99];
  const R={p:[112,92],b:-1};const a={cx:100,hy,sit:1,R,k:kA,f:[kA[0]-2,G-4]},b={...a,k:kB,f:[kB[0]-2,G-4]};
  return{front:1,st:J=>D.pad([100,hy+6],34,7)+D.fr([[100,hy+9],[100,G-2]])+D.back({P:[100,96],S:[100,62]},0,30),a,b,mv:J=>D.pad([J.Kr[0]+(o.k==='add'?-6:6),J.Kr[1]],6,14,0,AC)+D.pad([J.Kl[0]+(o.k==='add'?6:-6),J.Kl[1]],6,14,0,AC),arr:'Kr'}}
/* Arme */
const armPad=J=>{const dx=J.E[0]-J.S[0],dy=J.E[1]-J.S[1],l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l;const m=[J.E[0]-uy*-1*0-uy*9+ux*1,J.E[1]+ux*9+uy*1];return D.pad(m,26,8,Math.atan2(dy,dx)*180/Math.PI,"var(--mute)")};
function preacher(o){const x=78,a={h:[x,98],t:8,G:{p:[110,G-4]}},b={...a};a.A={u:68,f:72};b.A={u:68,f:174};
  return{st:J=>D.seat(x,102)+D.fr([[104,90],[110,G-2]]),a,b,mv:J=>armPad(J)+(o.db?D.db(J.H):o.pl?D.lever([116,92],J.H,.6)+D.grip(J.H):D.lever([116,90],J.H)+D.grip(J.H))}}
function curlStand(o){const a=stand(94,0),b=stand(94,0);a.A={u:4,f:12};b.A={u:8,f:158};const pu=[130,G-6];
  return{st:J=>o.cab?D.fr([[136,G],[136,60]])+D.pul(pu):'',a,b,mv:J=>o.cab?D.cab(pu,J.H)+(o.rope?D.grip(J.H):D.bar(J.H)):o.bar?D.disc(J.H,9):D.db(J.H)}}
function pushdown(o){const a=stand(90,10),b=stand(90,10);a.A={u:6,f:115};b.A={u:6,f:8};const pu=[114,6];
  return{st:J=>D.fr([[132,G],[132,2],[pu[0],2]])+D.pul(pu),a,b,mv:J=>D.cab(pu,J.H)+(o.bar?D.bar(J.H):D.grip(J.H))}}
function machTri(){const x=78,a={h:[x,98],t:-4,G:{p:[110,G-4]}},b={...a};a.A={u:66,f:165};b.A={u:66,f:72};
  return{st:J=>D.seat(x,102)+D.back(J)+D.fr([[104,88],[110,G-2]]),a,b,mv:J=>armPad(J)+D.lever([104,66],J.H)+D.grip(J.H)}}
function dipMach(o){const x=80,a={h:[x,96],t:-6,G:{p:[112,G-4]}},b={...a};a.A={p:[92,70],b:1};b.A={p:[90,104],b:1};
  return{st:J=>D.seat(x,100)+D.back(J),a,b,mv:J=>D.lever([134,o.pl?72:80],J.H,o.pl?.5:0)+D.grip(J.H)}}
/* Beine */
function legPress(o){const a={h:[74,100],t:-62,G:{p:[106,70],b:-1}},b={h:[74,100],t:-62,G:{p:[128,50],b:-1}};a.A={p:[92,94]};b.A={p:[92,94]};
  return{st:J=>D.pad([66,102],26,7,0)+D.back(J,9,36)+D.fr([[50,G-2],[60,106]])+D.fr([[96,G-2],[176,42]],3),a,b,
    mv:J=>{const f=J.F,c=[f[0]+3,f[1]-3];return D.pad(c,32,6,-45,AC)+D.disc([c[0]+16,c[1]+8],10)},arr:'F'}}
function legPressSeat(o){const x=70,a={h:[x,94],t:-18,G:{p:[106,86],b:-1}},b={...a,G:{p:[132,86],b:-1}};a.A={p:[84,96]};b.A={p:[84,96]};
  return{st:J=>D.seat(x,98)+D.back(J)+D.fr([[150,G-2],[150,70]]),a,b,mv:J=>D.pad([J.F[0]+4,J.F[1]-4],5,30,0,AC)+(o.calf?'':''),arr:'F'}}
function legExt(o){const x=78,a={h:[x,96],t:-10,G:{u:90,f:6}},b={h:[x,96],t:-10,G:{u:90,f:80}};a.A={p:[86,102]};b.A={p:[86,102]};
  return{st:J=>D.seat(x,100)+D.back(J),a,b,mv:J=>D.lever(J.K,[J.F[0]+3,J.F[1]+2])+D.roll([J.F[0]+3,J.F[1]+2]),arr:'F'}}
function legCurlSeat(){const x=78,a={h:[x,96],t:-12,G:{u:90,f:84}},b={h:[x,96],t:-12,G:{u:90,f:-12}};a.A={p:[86,104]};b.A={p:[86,104]};
  return{st:J=>D.seat(x,100)+D.back(J)+D.pad([102,86],22,7),a,b,mv:J=>D.lever(J.K,[J.F[0]+1,J.F[1]+5])+D.roll([J.F[0]+1,J.F[1]+5]),arr:'F'}}
function legCurlProne(){const a={h:[90,93],t:96,hd:-10,G:{u:-92,f:-92}},b={...a,G:{u:-92,f:-200}};a.A={p:[132,104]};b.A={p:[132,104]};
  return{st:J=>D.bench(48,150,98)+D.grip([134,104]),a,b,mv:J=>D.roll([J.F[0],J.F[1]-5]),arr:'F'}}
function kneelCurl(){const a={h:[86,82],t:62,G:{u:-30,f:-110},G2:{p:[92,110]}},b={...a,G:{u:-30,f:150}};a.A={p:[124,98]};b.A={p:[124,98]};
  return{st:J=>D.pad([118,82],22,7,-28)+D.pad([96,114],20,7)+D.fr([[96,118],[96,G-2]])+D.fr([[122,90],[122,G-2]]),a,b,mv:J=>D.roll([J.F[0],J.F[1]-5]),arr:'F'}}
function hipThrust(o){const S=[64,92];const a={h:[92,110],t:-60,G:{p:[118,G-4]}},b={h:[98,90],t:-90,G:{p:[118,G-4]}};a.A={p:[90,104]};b.A={p:[96,84]};
  return{st:J=>D.bench(28,66,96)+(o.bar?'':D.fr([[130,G-2],[130,70],[J.P[0]+10,70]])),a,b,mv:J=>o.bar?D.disc([J.P[0]+2,J.P[1]-12],11):D.pad([J.P[0]+2,J.P[1]-9],22,6,0,AC),arr:'P'}}
function gluteMach(){const a={h:[86,72],t:34,G:{p:[90,G-4]},G2:{p:[90,G-4]}},b={...a,G:{u:-58,f:-40}};a.A={p:[118,72]};b.A={p:[118,72]};
  return{st:J=>D.pad([108,56],20,7,-56)+D.grip([118,72])+D.fr([[128,G-2],[128,50],[112,40]]),a,b,mv:J=>D.pad([J.K[0]-2,J.K[1]+3],6,14,30,AC),arr:'K'}}
function cableKick(){const a={h:[90,72],t:22,G:{p:[96,G-4]},G2:{p:[96,G-4]}},b={...a,G:{u:-40,f:-30}};a.A={p:[124,64]};b.A={p:[124,64]};const pu=[150,G-6];
  return{st:J=>D.fr([[154,G],[154,40]])+D.pul(pu)+D.grip([126,64])+D.fr([[126,64],[154,64]]),a,b,mv:J=>D.cab(pu,J.F),arr:'F'}}
function calfSeat(o){const x=72,a={h:[x,94],t:-4,G:{u:90,f:2},fd:-22},b={h:[x,90],t:-4,G:{u:90,f:2},fd:32};a.A={p:[96,88]};b.A={p:[96,84]};
  return{st:J=>D.seat(x,98)+D.pad([106,G-6],20,6,0),a,b,mv:J=>D.pad([J.K[0]-4,J.K[1]-7],20,6,0,AC)+D.lever([140,J.K[1]-7],[J.K[0]+6,J.K[1]-7],o.pl?.4:0),arr:'K'}}
function calfLeg(){const a={h:[70,94],t:-24,G:{p:[118,90],b:-1},fd:-70},b={...a,fd:-100};a.A={p:[86,96]};b.A={p:[86,96]};
  return{st:J=>D.seat(70,98)+D.back(J)+D.pad([131,86],5,30,0)+D.fr([[134,86],[150,86],[150,G-2]]),a,b,mv:J=>'',arr:'Tt'}}
function squatMach(o){const F=[o.hack?124:110,G-4];const a={h:[o.hack?96:94,98],t:o.hack?-28:20,G:{p:F,b:-1}},b={h:[o.hack?86:94,72],t:o.hack?-22:8,G:{p:F,b:-1}};
  a.A={p:[a.h[0]+(o.hack?-4:12),a.h[1]-30]};b.A={p:[b.h[0]+(o.hack?-4:12),b.h[1]-30]};
  if(o.belt){a.A={p:[110,88]};b.A={p:[110,72]};return{st:J=>D.pad([98,G-3],46,5)+D.grip([110,80]),a,b,main:'a',mv:J=>D.cab([J.P[0],J.P[1]+2],[94,G-6])+D.lever([60,G-10],[94,G-6],.4),arr:'P'}}
  return{st:J=>D.pad([116,G-3],28,5,o.hack?-12:0)+D.fr([[40,G-2],[70,10]],3),a,b,main:'a',mv:J=>D.back(J,9,30)+D.pad([J.S[0]+2,J.S[1]-4],10,6,0,AC)+(o.pl?D.disc([J.S[0]-14,J.S[1]+6],10):''),arr:'P'}}
/* Bauch, Rücken */
function cableCrunch(){const a={h:[90,96],t:22,G:{u:2,f:-90},cv:0},b={h:[90,96],t:76,G:{u:2,f:-90},cv:-5,hd:20};
  a.A={p:[a.h[0]+10,64]};b.A={p:[118,86]};const pu=[118,4];return{st:J=>D.mat(56,120)+D.fr([[138,G],[138,0],[pu[0],0]])+D.pul(pu),a,b,mv:J=>D.cab(pu,J.H)+D.grip(J.H)}}
function machCrunch(){const x=78,a={h:[x,96],t:-8,G:{p:[110,G-4]}},b={h:[x,96],t:38,G:{p:[110,G-4]},cv:-5,hd:15};a.A={p:[a.h[0]+2,60]};b.A={p:[106,72]};
  return{st:J=>D.seat(x,100),a,b,mv:J=>D.back(J,9,30)+D.grip(J.H)}}
function backExt(){const x=82,a={h:[x,96],t:40,G:{p:[112,G-4]}},b={h:[x,96],t:-14,G:{p:[112,G-4]}};a.A={p:[a.h[0]+18,82]};b.A={p:[x+10,74]};
  return{st:J=>D.seat(x,100),a,b,mv:J=>D.back(J,9,24)}}
/* Freihantel, Körpergewicht */
function stood(k){const S={
  squat:{a:{h:[86,98],t:36,G:{p:[104,G-4],b:-1}},b:{h:[96,71],t:6,G:{p:[100,G-4]}},bar:'back'},
  front:{a:{h:[88,98],t:18,G:{p:[104,G-4],b:-1}},b:{h:[96,71],t:2,G:{p:[100,G-4]}},bar:'front'},
  dl:{a:{h:[84,92],t:58,G:{p:[100,G-4],b:-1},A:{p:[108,115]}},b:{h:[94,71],t:0,G:{p:[98,G-4]},A:{p:[100,100]}},bar:'hand'},
  rdl:{a:{h:[86,76],t:76,G:{p:[96,G-4],b:-1},A:{p:[116,110]}},b:{h:[94,71],t:0,G:{p:[98,G-4]},A:{p:[100,100]}},bar:'hand'},
  row:{a:{h:[86,80],t:72,G:{p:[98,G-4],b:-1},A:{p:[112,112]}},b:{h:[86,80],t:72,G:{p:[98,G-4],b:-1},A:{p:[100,92],b:1}},bar:'hand'},
  ohp:{a:{h:[96,71],t:-3,G:{p:[100,G-4]},A:{p:[104,42],b:1}},b:{h:[96,71],t:-3,G:{p:[100,G-4]},A:{p:[96,4]}},bar:'hand'},
  gob:{a:{h:[86,98],t:24,G:{p:[104,G-4],b:-1},A:{p:[100,74],b:1}},b:{h:[96,71],t:3,G:{p:[100,G-4]},A:{p:[108,50],b:1}},bar:'db'},
}[k];return S}
function freeStand(k,eq){const s=stood(k);const a={...s.a},b={...s.b};
  if(s.bar==='back'||s.bar==='front'){const bp=J=>s.bar==='back'?[J.S[0]-6,J.S[1]+1]:[J.S[0]+9,J.S[1]-1];
    a.A={p:[a.h[0]+(s.bar==='front'?20:2),a.h[1]-28]};b.A={p:[b.h[0]+(s.bar==='front'?14:0),b.h[1]-28]};
    return{st:J=>eq==='smith'?D.fr([[J.S[0]-2,2],[J.S[0]-2,G]],2.5):'',a,b,main:'a',mv:J=>{const p=bp(J);return D.disc(p,11)},arr:'P'}}
  return{st:J=>'',a,b,main:['dl','rdl','gob'].includes(k)?'a':'b',mv:J=>eq==='db'||s.bar==='db'?D.db(J.H):D.disc(J.H,k==='ohp'?10:11)}}
function benchPress(o){const inc=o.inc,x=inc?100:100;const a={h:[x,inc?96:96],t:inc?-58:-90,hd:inc?0:-6,G:{p:[124,G-4]}};const b={...a};
  const J0=joints(a);const S=J0.S;a.A={p:o.fly?[S[0]+2,S[1]+6]:[S[0]+(inc?10:6),S[1]-12],b:o.fly?-1:-1};b.A={p:inc?[S[0]+8,S[1]-34]:[S[0]+1,S[1]-35]};
  if(o.fly)a.A={p:[S[0]-4,S[1]+10],b:-1};
  if(o.skull){a.A={p:[S[0]-12,S[1]-12],b:1};b.A={p:[S[0]+1,S[1]-35]}}
  return{st:J=>(inc?D.pad([x-2,102],26,7)+D.back(J,9,38)+D.fr([[x-2,106],[x-2,G-2]]):D.bench(46,108,100))+(o.smith?D.fr([[S[0]+2,0],[S[0]+2,G]],2.5):''),a,b,mv:J=>o.db?D.db(J.H):D.disc(J.H,o.skull?9:11)}}
function pullup(o){const a={h:[96,98],t:2,A:{p:[100,12]},G:{u:-10,f:-40}},b={h:[96,74],t:2,hd:-10,A:{p:[100,12],b:1},G:{u:-10,f:-40}};
  if(o.leg){a.h=[96,70];b.h=[96,70];a.A=b.A={p:[100,12]};a.G={u:4,f:2};b.G={u:92,f:88}}
  return{st:J=>D.fr([[60,G],[60,10],[140,10],[140,G]])+D.bar([100,10]),a,b,mv:J=>o.assist?D.pad([J.K[0]+2,J.K[1]+5],18,6,0,AC)+D.fr([[J.K[0]+2,J.K[1]+8],[J.K[0]+2,G-2]]):'',arr:o.leg?'F':'P'}}
function dips(){const a={h:[96,84],t:8,A:{p:[100,64],b:-1},G:{u:-20,f:-60}},b={h:[96,63],t:3,A:{p:[100,64]},G:{u:-20,f:-60}};
  return{st:J=>D.fr([[100,66],[132,66]])+D.fr([[128,66],[128,G]]),a,b,mv:J=>'',arr:'P'}}
function pushup(){const F=[26,G-4],Hn=[110,G-3];const a={h:[76,110],t:96,G:{p:F},A:{p:Hn,b:-1}},b={h:[76,98],t:78,G:{p:F},A:{p:Hn}};return{st:J=>D.mat(30,130),a,b,mv:J=>'',arr:'P'}}
function dbRow(){const a={h:[74,74],t:88,hd:-8,G:{p:[78,G-4]},G2:{u:90,f:0},A:{p:[100,110]},A2:{p:[104,92]}},b={...a,A:{p:[84,86],b:1}};
  a.G2={p:[100,96]};b.G2={p:[100,96]};
  return{st:J=>D.bench(78,124,98),a,b,mv:J=>D.db(J.H)}}
function lunge(o){const a={h:[86,96],t:6,G:{p:[118,G-4],b:-1},G2:{p:[56,G-4],b:-1},A:{p:[88,112]}},b={h:[90,72],t:2,G:{p:[102,G-4]},G2:{p:[70,G-4]},A:{p:[92,104]}};
  if(o.bss){a.G2={p:[50,96],b:-1};b.G2={p:[50,96],b:-1};a.fd2=180;b.fd2=180}
  return{st:J=>o.bss?D.bench(30,64,94):'',a,b,main:'a',mv:J=>D.db(J.H),arr:'P'}}
function hinge(o){const a={h:[88,74],t:72,G:{p:[96,G-4],b:-1},A:{p:[106,112]}},b={h:[94,71],t:4,G:{p:[98,G-4]},A:{p:[100,100]}};
  if(o.pt){const pu=[24,G-6];a.A={p:[80,114],b:-1};b.A={p:[98,96]};return{st:J=>D.fr([[20,G],[20,60]])+D.pul(pu),a,b,main:'a',mv:J=>D.cab(pu,J.H)+D.grip(J.H),arr:'P'}}
  return{st:J=>'',a,b,main:'a',mv:J=>D.db(J.H)}}
function shrug(o){const a=stand(94,0),b={...stand(94,0),su:6};a.A={p:[98,108]};b.A={p:[98,102]};
  return{st:J=>o.mach?D.fr([[70,G],[70,30]]):'',a,b,mv:J=>o.mach?D.grip(J.H)+D.lever([66,104],J.H,.6):D.db(J.H),arr:'S'}}
function calfStand(){const a={...stand(94,0),fd:-12},b={...stand(94,0,{dy:-5}),G:{p:[98,G-9]},fd:40};a.G={p:[98,G-6]};a.A=b.A={p:[100,104]};
  return{st:J=>D.pad([104,G-1],30,6),a,b,mv:J=>D.db(J.H),arr:'P'}}
function concCurl(){const a={h:[84,96],t:34,G:{p:[118,G-4]},A:{p:[114,118],b:-1}},b={...a,A:{p:[104,68],b:1}};return{st:J=>D.bench(56,100,100),a,b,mv:J=>D.db(J.H)}}
function inclCurl(){const a={h:[98,96],t:-40,G:{p:[124,G-4]},A:{p:[78,104]}},b={...a,A:{p:[98,62],b:1}};
  return{st:J=>D.pad([88,102],26,7)+D.back(J,9,40)+D.fr([[86,106],[86,G-2]]),a,b,mv:J=>D.db(J.H)}}
function ohTri(){const a={h:[82,94],t:-4,G:{p:[112,G-4]},A:{p:[70,40],b:1}},b={...a,A:{p:[84,8]}};return{st:J=>D.seat(82,98)+D.back(J),a,b,mv:J=>D.db(J.H)}}
function kick(){const a={h:[74,76],t:80,hd:-8,G:{p:[74,G-4]},G2:{p:[100,96]},A:{p:[94,98],b:1},A2:{p:[112,98]}},b={...a,A:{p:[66,74]}};
  return{st:J=>D.bench(80,126,98),a,b,mv:J=>D.db(J.H)}}
function cableTriOH(){const a={h:[94,74],t:28,G:{p:[118,G-4],b:-1},G2:{p:[70,G-4]},A:{p:[88,30],b:1}},b={...a,A:{p:[138,22]}};const pu=[30,30];
  return{st:J=>D.fr([[26,G],[26,24]])+D.pul(pu),a,b,mv:J=>D.cab(pu,J.H)+D.grip(J.H)}}
function pullover(o){if(o.mach){const x=80,a={h:[x,96],t:-6,G:{p:[110,G-4]},A:{p:[70,14],b:1}},b={...a,A:{p:[120,84],b:-1}};
    return{st:J=>D.seat(x,100)+D.back(J),a,b,mv:J=>D.lever([J.S[0],J.S[1]],J.E,.0)+D.pad(J.E,10,6,0,AC)}}
  const a={h:[90,72],t:34,G:{p:[100,G-4],b:-1},A:{p:[136,24]}},b={...a,A:{p:[108,96]}};const pu=[150,4];
  return{st:J=>D.fr([[156,G],[156,0]])+D.pul(pu),a,b,mv:J=>D.cab(pu,J.H)+D.bar(J.H)}}
function facePull(){const a={...stand(92,-4),A:{p:[136,36]}},b={...stand(92,-4),A:{p:[104,30],b:-1}};const pu=[164,34];
  return{st:J=>D.fr([[168,G],[168,10]])+D.pul(pu),a,b,mv:J=>D.cab(pu,J.H)+D.grip(J.H)}}
function chop(o){const base={cx:100,hy:71,f:[112,G-4]};const a={...base,R:{p:[146,34],b:-1},Lh:{p:[140,40],b:1}},b={...base,R:{p:[70,104],b:-1},Lh:{p:[76,100],b:1}};const pu=[182,18];
  if(o.rot){const bb={cx:100,hy:96,sit:1,k:[114,99],f:[115,G-4]};return{front:1,st:J=>D.pad([100,102],34,7)+D.fr([[100,105],[100,G-2]]),a:{...bb,R:{p:[104,66],b:1},Lh:{p:[82,64],b:-1},ht:-8},b:{...bb,R:{p:[120,64],b:1},Lh:{p:[98,66],b:-1},ht:8},mv:J=>D.grip(J.Hr),arr:'Hr'}}
  if(o.twist){const bb={cx:100,hy:110,sit:1,k:[118,98],kl:[82,98],f:[122,112],fl:[78,112],th:29};return{front:1,st:J=>D.mat(50,150),a:{...bb,R:{p:[84,96],b:1},Lh:{p:[78,98],b:1},ht:-8},b:{...bb,R:{p:[122,98],b:-1},Lh:{p:[116,96],b:-1},ht:8},mv:J=>D.db([(J.Hr[0]+J.Hl[0])/2,(J.Hr[1]+J.Hl[1])/2]),arr:'Hr'}}
  return{front:1,st:J=>D.fr([[186,G],[186,6]])+D.pul(pu),a,b,mv:J=>D.cab(pu,J.Hr)+D.grip(J.Hr),arr:'Hr'}}
function deadBug(){const a={h:[110,114],t:-92,hd:-8,G:{u:178,f:90},A:{u:180,f:180}},b={...a,G:{u:120,f:108},A:{u:-96,f:-94}};
  return{st:J=>D.mat(46,160),a,b,mv:J=>'',arr:'F'}}
function plank(){const a={h:[86,108],t:96,hd:-4,G:{p:[36,G-4]},A:{u:0,f:90}};return{st:J=>D.mat(26,134),a,b:null,mv:J=>''}}
function hyper(){const a={h:[96,84],t:166,hd:20,G:{u:-46,f:-46}},b={h:[96,84],t:46,G:{u:-46,f:-46}};a.A={u:178,f:178};b.A={p:[118,58],b:1};
  return{st:J=>D.pad([104,92],26,7,-44)+D.pad([62,116],12,6,-44)+D.fr([[98,98],[110,G-2]])+D.fr([[62,120],[56,G-2]])+D.fr([[66,G-2],[120,G-2]]),a,b,mv:J=>'',arr:'Hd'}}
/* Dehnungen (statisch) */
function stretch(k){const S={
  chest:{st:J=>D.fr([[62,G],[62,10]],5),a:{...stand(92,0),A:{p:[64,40],b:-1},A2:{p:[96,104]}}},
  lat:{st:J=>D.bench(120,170,82),a:{h:[84,70],t:92,hd:-6,G:{p:[88,G-4]},A:{p:[130,76]}}},
  hipf:{st:J=>D.mat(40,150),a:{h:[90,92],t:-6,G:{p:[124,G-4],b:-1},G2:{p:[54,G-4],b:-1},fd2:180,A:{p:[110,92]}}},
  ham:{st:J=>D.mat(40,160),a:{h:[70,118],t:62,hd:-10,G:{u:90,f:92},fd:-80,A:{p:[124,114]}}},
  quad:{st:J=>D.fr([[130,G],[130,30]]),a:{...stand(96,0),G:{u:-18,f:168},fd:180,G2:{p:[100,G-4]},A:{p:[88,98],b:-1},A2:{p:[128,60]}}},
  calf:{st:J=>D.fr([[150,G],[150,10]],5),a:{h:[92,76],t:28,G:{p:[118,G-4],b:-1},G2:{p:[54,G-4]},A:{p:[148,40]}}},
  pig:{st:J=>D.mat(30,170),a:{h:[96,106],t:6,G:{u:120,f:-90},G2:{u:-80,f:-92},fd2:200,A:{p:[110,G-3]}}},
  add:{front:1,st:J=>D.mat(46,154),a:{cx:100,hy:116,sit:1,th:29,k:[132,112],kl:[68,112],f:[106,122],fl:[94,122],R:{p:[106,118],b:-1}}},
  shx:{front:1,st:J=>'',a:{cx:100,hy:71,f:[110,G-4],R:{p:[78,48],b:1},Lh:{p:[110,52],b:1}}},
  tri:{front:1,st:J=>'',a:{cx:100,hy:71,f:[110,G-4],R:{p:[100,30],b:1},Lh:{p:[110,18],b:-1}}},
  neck:{front:1,st:J=>'',a:{cx:100,hy:71,f:[110,G-4],ht:-40,R:{p:[114,104]},Lh:{p:[96,30],b:1}}},
  catcow:{st:J=>D.mat(30,160),a:{h:[78,98],t:90,hd:-10,cv:7,G:{u:0,f:-90},A:{p:[112,G-3]}},b:{h:[78,98],t:90,hd:14,cv:-6,G:{u:0,f:-90},A:{p:[112,G-3]}}},
  child:{st:J=>D.mat(30,170),a:{h:[70,112],t:76,hd:-14,G:{u:68,f:-90},A:{p:[150,G-4]}}},
  tspine:{st:J=>D.mat(30,160),a:{h:[78,98],t:90,hd:-6,G:{u:0,f:-90},A:{p:[100,G-3]},A2:{p:[112,G-3]}},b:{h:[78,98],t:90,hd:-30,G:{u:0,f:-90},A:{u:178,f:178},A2:{p:[112,G-3]}}},
  wgs:{st:J=>D.mat(30,170),a:{h:[82,98],t:56,G:{p:[128,G-4],b:-1},G2:{p:[40,G-4]},fd2:180,A:{p:[126,G-3]},A2:{p:[118,30]}}},
}[k];return{st:S.st,a:S.a,b:S.b||null,mv:J=>'',front:S.front,still:!S.b}}
/* ---------- Zuordnung ---------- */
const M={
  sbd:()=>benchPress({inc:1,db:1}),brp:()=>press({kind:'sel'}),bfly:()=>fly({k:'fly'}),rud_b:()=>row({pl:1}),rud_e:()=>row({}),rbfly:()=>fly({k:'rev'}),
  seit:()=>fly({k:'lat'}),seit_g:()=>fly({k:'lat'}),schu:()=>shoulderPress({kind:'sel'}),hamc:()=>curlStand({cab:1,rope:1}),pc:()=>preacher({}),
  tri_s:()=>pushdown({}),tri_o:()=>cableTriOH(),tri_m:()=>machTri(),bp:()=>legPress({}),bb:()=>legCurlSeat(),bs:()=>legExt({}),add:()=>legsFront({k:'add'}),
  hip:()=>hipThrust({}),wade:()=>calfSeat({}),cr_k:()=>cableCrunch(),cr_m:()=>machCrunch(),dbug:()=>deadBug(),
  lf_chest:()=>press({kind:'sel'}),lf_incl:()=>press({kind:'sel',dir:'inc'}),lf_fly:()=>fly({k:'fly'}),lf_rdelt:()=>fly({k:'rev'}),lf_shp:()=>shoulderPress({kind:'sel'}),
  lf_lat:()=>pulldown({}),lf_row:()=>row({}),lf_curl:()=>preacher({}),lf_tri:()=>machTri(),lf_dip:()=>dipMach({}),lf_lp:()=>legPressSeat({}),lf_ext:()=>legExt({}),
  lf_scurl:()=>legCurlSeat(),lf_pcurl:()=>legCurlProne(),lf_abd:()=>legsFront({k:'abd'}),lf_add:()=>legsFront({k:'add'}),lf_glute:()=>gluteMach(),lf_calf:()=>calfLeg(),
  lf_ab:()=>machCrunch(),lf_back:()=>backExt(),lf_assist:()=>pullup({assist:1}),lf_cross:()=>fly({k:'cross',sit:false}),lf_rot:()=>chop({rot:1}),
  hs_bench:()=>press({kind:'pl'}),hs_incl:()=>press({kind:'pl',dir:'inc'}),hs_decl:()=>press({kind:'pl',dir:'dec'}),hs_wide:()=>press({kind:'pl'}),hs_shp:()=>shoulderPress({kind:'pl'}),
  hs_flat:()=>pulldown({pl:1}),hs_wpd:()=>pulldown({pl:1}),hs_row:()=>row({pl:1}),hs_hrow:()=>row({pl:1,h:'hi'}),hs_lrow:()=>row({pl:1,h:'lo'}),hs_dyrow:()=>row({pl:1,h:'lo'}),
  hs_pull:()=>pullover({mach:1}),hs_shrug:()=>shrug({mach:1}),hs_lp:()=>legPress({}),hs_ilp:()=>legPress({}),hs_hack:()=>squatMach({hack:1,pl:1}),hs_vsq:()=>squatMach({pl:1}),
  hs_belt:()=>squatMach({belt:1}),hs_ext:()=>legExt({}),hs_kcurl:()=>kneelCurl(),hs_scalf:()=>calfSeat({pl:1}),hs_gbsq:()=>squatMach({pl:1}),hs_curl:()=>preacher({pl:1}),
  hs_dip:()=>dipMach({pl:1}),hs_sel_chest:()=>press({kind:'sel'}),hs_sel_row:()=>row({}),hs_sel_lat:()=>pulldown({}),hs_sel_shp:()=>shoulderPress({kind:'sel'}),
  hs_sel_ext:()=>legExt({}),hs_sel_curl:()=>legCurlSeat(),
  lh_bench:()=>benchPress({}),lh_incl:()=>benchPress({inc:1}),lh_squat:()=>freeStand('squat'),lh_front:()=>freeStand('front'),lh_dl:()=>freeStand('dl'),lh_rdl:()=>freeStand('rdl'),smith_rdl:()=>freeStand('rdl'),
  lh_row:()=>freeStand('row'),lh_ohp:()=>freeStand('ohp'),lh_hip:()=>hipThrust({bar:1}),lh_curl:()=>curlStand({bar:1}),lh_skull:()=>benchPress({skull:1}),
  smith_sq:()=>freeStand('squat','smith'),smith_bench:()=>benchPress({smith:1}),smith_incl:()=>benchPress({inc:1,smith:1}),
  kh_bench:()=>benchPress({db:1}),kh_fly:()=>benchPress({db:1,fly:1}),kh_row:()=>dbRow(),kh_shp:()=>shoulderPress({db:1}),kh_lat:()=>fly({k:'latdb',sit:false}),
  kh_rear:()=>{const base={cx:100,hy:72,th:16,f:[112,G-4]};return{front:1,st:J=>'',a:{...base,R:{p:[106,104],b:-1}},b:{...base,R:{p:[148,62],b:-1}},mv:J=>D.db(J.Hr)+D.db(J.Hl),arr:'Hr'}},kh_curl:()=>curlStand({}),kh_ham:()=>curlStand({}),kh_conc:()=>concCurl(),kh_inc_curl:()=>inclCurl(),kh_ohtri:()=>ohTri(),
  kh_kick:()=>kick(),kh_lunge:()=>lunge({}),kh_bss:()=>lunge({bss:1}),kh_gob:()=>freeStand('gob','db'),kh_rdl:()=>hinge({}),kh_shrug:()=>shrug({}),kh_calf:()=>calfStand(),
  kb_fly:()=>fly({k:'cab',sit:false}),kb_lowfly:()=>fly({k:'low',sit:false}),kb_latc:()=>pulldown({v:1}),kb_row:()=>cableRow(),kb_row_b:()=>cableRow(),kb_pullo:()=>pullover({}),kb_face:()=>facePull(),
  kb_lat:()=>fly({k:'cab',sit:false}),kb_curl:()=>curlStand({cab:1}),kb_tri_bar:()=>pushdown({bar:1}),kb_chop:()=>chop({}),kb_pt:()=>hinge({pt:1}),kb_kick:()=>cableKick(),
  kg_pull:()=>pullup({}),kg_dip:()=>dips(),kg_push:()=>pushup(),kg_legr:()=>pullup({leg:1}),kg_plank:()=>plank(),kg_ext:()=>hyper(),kg_rtw:()=>chop({twist:1}),
  st_chest:()=>stretch('chest'),st_lat:()=>stretch('lat'),st_hipf:()=>stretch('hipf'),st_ham:()=>stretch('ham'),st_quad:()=>stretch('quad'),st_calf:()=>stretch('calf'),
  st_pig:()=>stretch('pig'),st_add:()=>stretch('add'),st_shx:()=>stretch('shx'),st_tri:()=>stretch('tri'),st_neck:()=>stretch('neck'),st_catcow:()=>stretch('catcow'),
  st_child:()=>stretch('child'),st_tspine:()=>stretch('tspine'),st_wgs:()=>stretch('wgs'),
};
/* Kabel-Seitheben einarmig: nur rechter Arm */
M.kb_lat=()=>{const base={cx:100,hy:71,f:[110,G-4]};const pu=[24,G-6];return{front:1,st:J=>D.fr([[20,G],[20,60]])+D.pul(pu),a:{...base,R:{p:[114,104],b:-1},Lh:{p:[86,104],b:1}},b:{...base,R:{p:[148,58],b:-1},Lh:{p:[86,104],b:1}},mv:J=>D.cab(pu,J.Hr)+D.grip(J.Hr),arr:'Hr'}};
const cache={};
function svg(id){if(cache[id])return cache[id];const f=M[id];if(!f)return '';let s;try{s=f()}catch(e){console.log('fig',id,e);return ''}
  const fr=s.front,jf=fr?fjoints:joints,bf=fr?fbody:body;
  const Ja=s.a&&jf(s.a),Jb=s.b&&jf(s.b);const main=s.main==='a'?Ja:(Jb||Ja),gh=main===Ja?Jb:Ja;
  let out=D.ground()+s.st(main);
  if(Jb&&Ja){out+=s.mv(gh).replace(/<(line|circle|rect|polyline|path)/g,'<$1 opacity=".25"')+bf(gh,true)}
  out+=bf(main,false)+s.mv(main);
  if(Ja&&Jb){const k=s.arr||'H';const pa=Ja[k],pb=Jb[k];if(pa&&pb){const mid=[(pa[0]+pb[0])/2,(pa[1]+pb[1])/2],dx=pb[0]-pa[0],dy=pb[1]-pa[1],l=Math.hypot(dx,dy)||1,off=fr?0:9;
    const sh=[-dy/l*off,dx/l*off];out+=D.arrow([pa[0]+sh[0]+dx*.18,pa[1]+sh[1]+dy*.18],[pb[0]+sh[0]-dx*.18,pb[1]+sh[1]-dy*.18])}}
  return cache[id]=`<svg viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">${out}</svg>`}
return{svg,has:id=>!!M[id],ids:()=>Object.keys(M)};
})();
