const WARP=[[0,0],[9,9]];
const DUR=9,CRF=21,EYE=[300,985],ER=58,ROSE=[540,330],RR=290;
const HOP=[[700,880],[640,935],[580,890],[520,945],[460,900],[402,960]],HT=[.35,.85,1.35,1.85,2.35,2.85],TAP=[3.45,3.8];

// Curves and panes
const bz=(p,u)=>{const v=1-u,k=[v*v*v,3*v*v*u,3*v*u*u,u*u*u];return[0,1].map(i=>p.reduce((s,q,j)=>s+q[i]*k[j],0))};
const curve=(...segs)=>u=>{const n=segs.length,i=Math.min(n-1,Math.floor(clamp(u)*n));return bz(segs[i],clamp(u)*n-i)};
const between=(A,B)=>(u,v)=>{const a=A(u),b=B(u);return[lerp(a[0],b[0],v),lerp(a[1],b[1],v)]};
const patch=(P,u0,u1,v0,v1,n=8)=>{const o=[];for(let i=0;i<n;i++)o.push(P(lerp(u0,u1,i/n),v0));for(let i=0;i<n;i++)o.push(P(u1,lerp(v0,v1,i/n)));for(let i=0;i<n;i++)o.push(P(lerp(u1,u0,i/n),v1));for(let i=0;i<n;i++)o.push(P(u0,lerp(v1,v0,i/n)));return o};
let PID=0;
const pane=(pts,col,o={})=>{const n=PID++;return{pts,col,n,r:hash(n,3),c:[0,1].map(i=>pts.reduce((s,p)=>s+p[i],0)/pts.length),...o}};
const bricks=(P,nu,nv,pal,jit=.3,seed=1)=>{const o=[];for(let j=0;j<nv;j++){const off=j%2*.5,cut=i=>clamp((i+off+(hash(i+j*17,seed)-.5)*jit)/nu);for(let i=-1;i<nu;i++){const a=i<0?0:cut(i),b=i>=nu-1?1:cut(i+1);if(b-a>.004)o.push(pane(patch(P,i<=0&&!off?0:a,b,j/nv,(j+1)/nv),pal[Math.floor(hash(i*3+j*11,seed+4)*pal.length)]))}}return o};

const BODY=[[[90,1040],[110,800],[330,690],[560,725]],[[560,725],[740,752],[835,870],[890,800]],[[890,800],[925,752],[900,700],[850,650]],[[850,650],[930,640],[980,690],[985,745]],[[985,745],[1000,695],[1035,668],[1068,665]],[[1068,665],[1068,790],[1010,900],[930,1000]],[[930,1000],[850,1140],[700,1285],[430,1292]],[[430,1292],[220,1295],[80,1200],[90,1040]]];
const outline=segs=>segs.flatMap(s=>Array.from({length:16},(_,i)=>bz(s,i/16)));
const rev=s=>[...s].reverse(),TOP=curve(BODY[0],BODY[1]),BOT=curve(rev(BODY[7]),rev(BODY[6])),MID=curve([[90,1040],[230,1190],[610,1210],[912,900]]);
const TEAL=['#0f8f8c','#17a99a','#0b6f7d','#3fc7b2','#128a9c','#0c7f78'],CREAM=['#f6d79a','#f2bf72','#fbe9c4','#eec98c'],CORAL=['#e2563f','#ee7b52','#c93f3a','#f09a63'];
const WHALE={sil:outline(BODY),edge:12,w:5.5,panes:[
  ...bricks(between(TOP,MID),9,5,TEAL,.35,2),...bricks(between(MID,BOT),4,5,CREAM,.3,6),
  ...bricks(between(curve(BODY[2]),curve(rev(BODY[5]).reverse().slice().map((_,i,a)=>[[930,1000],[1010,900],[1068,790],[1068,665]][i]))),5,3,TEAL,.2,9)]};
const FINS=[[[505,1085],[470,1230],[520,1370],[640,1430]],[[640,1075],[690,1190],[700,1330],[640,1430]]];
const FIN={sil:[...Array.from({length:17},(_,i)=>bz(FINS[0],i/16)),...Array.from({length:17},(_,i)=>bz(FINS[1],1-i/16))],edge:10,w:5.5,panes:bricks(between(curve(FINS[0]),curve(FINS[1])),2,4,CORAL,.3,5)};

const AX=570,SPR=520,AR=644,SILL=1920;
const archEdge=d=>{const o=[],L=540-AX+d,R=540+AX-d,ri=AR-d,cl=540-AX+AR,cr=540+AX-AR,a0=Math.acos((cl-540)/ri);for(let i=0;i<=14;i++)o.push([L,lerp(SILL-d,SPR,i/14)]);for(let i=1;i<=22;i++){const a=Math.PI+a0*0+(Math.PI/2-Math.asin((cl-540)/ri))*i/22;o.push([cl+ri*Math.cos(a),SPR+ri*Math.sin(a)])}const m=o.slice(0,-1).reverse().map(([X,Y])=>[1080-X,Y]);return[...o,...m]};
const OPEN=archEdge(0);
const BORDER=(()=>{const a=archEdge(0),b=archEdge(44),o=[];for(let i=0;i<a.length-1;i++)o.push(pane([a[i],a[i+1],b[i+1],b[i]],['#a81f35','#e8a83a','#2242a6','#e8a83a'][i%4]));const n=14;for(let i=0;i<n;i++){const p=(X,Y)=>[lerp(a[0][0],a.at(-1)[0],X),Y];o.push(pane([p(i/n,SILL-44),p((i+1)/n,SILL-44),p((i+1)/n,SILL),p(i/n,SILL)],['#a81f35','#e8a83a','#2242a6','#e8a83a'][i%4]))}return{panes:o,w:7,edge:0}})();

const polar=(r,a)=>[ROSE[0]+r*Math.cos(a),ROSE[1]+r*Math.sin(a)];
const SKYP=(a,r)=>polar(r,a+.17*Math.sin((r-RR)/150)+.05*Math.sin(r/61+a*3));
const NIGHT=['#1b2f9c','#2747b8','#15227a','#3a63cf','#2b3aa6','#4a3fae','#1d57b0'],DAWN=['#7a4fb8','#b45aa8','#5a55c4','#3f6fd6'];
const SKY=(()=>{const o=[],R=[RR,350,430,530,650,800,980,1190,1430,1720];for(let j=0;j<R.length-1;j++){const n=j<2?24:j<5?36:60;for(let i=0;i<n;i++){const a0=(i+j%2*.5+(hash(i,j)-.5)*.3)/n*TAU,a1=(i+1+j%2*.5+(hash((i+1)%n,j)-.5)*.3)/n*TAU,p=pane(patch(SKYP,a0,a1,R[j],R[j+1],7),'');if(p.c[1]>1560||p.c[0]<-260||p.c[0]>1340||p.c[1]<-200)continue;
  const s=hash(i*7,j+31);p.col=s>.91?'#ffcf5a':(j<2&&s>.4?DAWN:NIGHT)[Math.floor(hash(i,j+60)*(j<2&&s>.4?4:7))];o.push(p)}}return{panes:o,w:5.5,edge:0}})();
const ROSEP=(()=>{const o=[],P=(a,r)=>[r*Math.cos(a),r*Math.sin(a)],petal=(a,h,r0,r1)=>{const q=[];for(let i=0;i<=10;i++){const u=i/10;q.push(P(a-h*Math.sin(Math.PI*u**.75)*(1-.25*u),lerp(r0,r1,u)))}for(let i=9;i>0;i--){const u=i/10;q.push(P(a+h*Math.sin(Math.PI*u**.75)*(1-.25*u),lerp(r0,r1,u)))}return q},ring=(X,Y,r,n=18)=>Array.from({length:n},(_,i)=>[X+r*Math.cos(i/n*TAU),Y+r*Math.sin(i/n*TAU)]);
  for(let i=0;i<24;i++)o.push(pane(patch(P,i/24*TAU,(i+1)/24*TAU,244,RR,5),['#b3203a','#2340a8'][i%2]));
  for(let i=0;i<12;i++)o.push(pane(patch(P,(i-.5)/12*TAU,(i+.5)/12*TAU,60,244,6),i%2?'#3b2f9e':'#234fb5'));
  for(let i=0;i<12;i++){const a=(i+.5)/12*TAU;o.push(pane(ring(...P(a,208),25),i%2?'#f4b23c':'#e86a4a'))}
  for(let i=0;i<12;i++){const a=i/12*TAU;o.push(pane(petal(a,.235,58,232),i%2?'#e08a2e':'#cf3350'));o.push(pane(petal(a,.12,92,196),i%2?'#ffe09a':'#f7a6a0'))}
  for(let i=0;i<8;i++)o.push(pane(patch(P,i/8*TAU,(i+1)/8*TAU,24,60,5),i%2?'#ffd35c':'#f39a3a'));o.push(pane(ring(0,0,24),'#fff1c4'));return o})();

const crest=(y,a,l,p)=>u=>[lerp(-60,1140,u),y+a*Math.sin(u*l+p)+a*.45*Math.sin(u*l*2.1+p*2)];
const SEA=(()=>{const Y=[[1405,26,9,.4],[1450,22,9.6,.9],[1492,18,10.4,1.5],[1530,12,11,2.2],[1580,0,1,0]],o=[];for(let j=0;j<4;j++)o.push(...bricks(between(crest(...Y[j]),crest(...Y[j+1])),j?8:9,1,[['#bfe9e2','#7fd0d2','#e4f3e4'],['#1f86b0','#2a9fb8','#1a6fa0'],['#155c96','#1b78a8','#134b86'],['#103f7c','#17588f','#0f3570']][j],.5,20+j));const s=Array.from({length:41},(_,i)=>crest(...Y[0])(i/40));return{panes:o,w:5.5,edge:9,sil:[...s,[1140,1590],[-60,1590]]}})();

const leaf=(X,Y,a,L,w,bend=0)=>{const P=(u,s)=>{const q=a+bend*u,ox=Math.cos(a+bend*u*.5)*L*u,oy=Math.sin(a+bend*u*.5)*L*u,h=w*Math.sin(Math.PI*u**.8)*s;return[X+ox-Math.sin(q)*h,Y+oy+Math.cos(q)*h]};return[1,-1].map(s=>[...Array.from({length:11},(_,i)=>P(i/10,0)),...Array.from({length:9},(_,i)=>P(1-(i+1)/10,s))])};
const LILY=(()=>{const o=[],G=['#4f9a4a','#2f7d52','#86b84c','#3b8f63'];
  for(const [X,Y,s,m] of[[92,1500,1,1],[985,1505,.94,-1]]){
    [[-1.62,300,24,.34],[-1.95,235,22,-.4],[-1.2,225,22,.55],[-2.5,150,20,-.35],[-.62,150,20,.35]].forEach(([a,L,w,b],i)=>leaf(X,Y,m>0?a:Math.PI-a-TAU,L*s,w*s,b*m).forEach((q,k)=>o.push(pane(q,G[(i+k*2)%4]))));
    [[-2.75,.9],[-.39,.9],[-2.35,1],[-.79,1],[-1.97,1.08],[-1.17,1.08],[-1.57,1.12]].forEach(([a,k],i)=>leaf(X,Y+12,a,104*s*k,25*s,0).forEach((q,j)=>o.push(pane(q,[['#f6b9cf','#fbdfe6'],['#ee93b6','#f9cbd9']][i%2][j]))));
    o.push(pane(Array.from({length:14},(_,i)=>[X+21*s*Math.cos(i/14*TAU),Y+6+17*s*Math.sin(i/14*TAU)]),'#ffcf4a'))}
  return{panes:o,w:5,edge:0,over:1}})();
const TX=115,TY=1590,TW=170,TH=139,NAME=(()=>{const o=[];for(let j=0;j<2;j++){for(let i=0;i<5;i++)o.push(pane([[TX+i*TW,TY+j*TH],[TX+(i+1)*TW,TY+j*TH],[TX+(i+1)*TW,TY+(j+1)*TH],[TX+i*TW,TY+(j+1)*TH]],['#ffc93f','#f0664a','#3fbfae','#f8e6bd','#ef8fb4'][(i+j*2)%5],{letter:i+j*5}));for(const s of[0,1]){const a=s?965:14,b=s?1066:115,m=(a+b)/2,y=TY+j*TH;[[[a,y],[b,y],[m,y+TH/2]],[[b,y],[b,y+TH],[m,y+TH/2]],[[b,y+TH],[a,y+TH],[m,y+TH/2]],[[a,y+TH],[a,y],[m,y+TH/2]]].forEach((q,k)=>o.push(pane(q,['#c22f3f','#2b50b8','#f0b23e','#1f8f8c'][(k+j)%4])))}}
  return{panes:o,w:8,edge:12,sil:[[14,TY-10],[1066,TY-10],[1066,1880],[14,1880]]}})();

// Glass surface: waves, reams and seed bubbles
const TN=1024,TM=TN-1,NX=new Float32Array(TN*TN),NY=new Float32Array(TN*TN),SN=512,ST=new Float32Array(SN*SN),LOW=new Float32Array(SN*SN);
(()=>{const vn=(n,s)=>{const g=Float32Array.from({length:n*n},(_,i)=>hash(i,s));return(u,v)=>{u=(u%1+1)%1*n;v=(v%1+1)%1*n;const i=u|0,j=v|0,a=smooth(u-i),b=smooth(v-j),i1=(i+1)%n,j1=(j+1)%n;return lerp(lerp(g[j*n+i],g[j*n+i1],a),lerp(g[j1*n+i],g[j1*n+i1],a),b)-.5}};
  const a=vn(9,1),b=vn(22,2),c=vn(60,3),d=vn(170,4),h=new Float32Array(TN*TN);
  for(let j=0;j<TN;j++)for(let i=0;i<TN;i++){const u=i/TN,v=j/TN,w=a(u,v)*.12;h[j*TN+i]=26*a(u,v)+13*b(u+w,v*1)+5.5*c(u,v+w)+1.5*d(u,v)}
  for(let k=0;k<620;k++){const X=hash(k,40)*TN,Y=hash(k,41)*TN,r=2+hash(k,42)**3*10,e=1+hash(k,43)*1.1,R=Math.ceil(r*e)+2;for(let j=-R;j<=R;j++)for(let i=-R;i<=R;i++){const q=Math.hypot(i,j/e)/r;if(q<1)h[((Y+j|0)&TM)*TN+((X+i|0)&TM)]+=Math.sqrt(1-q*q)*r*.85}}
  for(let j=0;j<TN;j++)for(let i=0;i<TN;i++){NX[j*TN+i]=(h[j*TN+((i+1)&TM)]-h[j*TN+((i-1)&TM)])*.5;NY[j*TN+i]=(h[((j+1)&TM)*TN+i]-h[((j-1)&TM)*TN+i])*.5}
  const p=vn(5,7),q=vn(12,8),s=vn(34,9),l=vn(4,11),m=vn(9,12);
  for(let j=0;j<SN;j++)for(let i=0;i<SN;i++){const u=i/SN,v=j/SN,w=p(u,v)*.5,k=q(u+w,v+w*.6);ST[j*SN+i]=clamp((k*1.5+s(u*1+w*2,v+w)*.7+p(v,u)*.6)*1.5,-1,1);LOW[j*SN+i]=l(u,v)*1.2+m(u,v)*.6}})();
const LIN=Float32Array.from({length:256},(_,i)=>(i/255)**2.2),OUT=Uint8ClampedArray.from({length:4097},(_,i)=>Math.round(255*(i/4096)**(1/2.2)));

const wave=t=>t<4.35?0:pr(t,4.35,6.3,p=>lerp(p,smooth(p),.6))*1950;
function light(X,Y,t){
  let l=0;HT.forEach((h,i)=>{if(t>h+.14){const r=lerp(20,104,pr(t,h+.14,h+.44,outC)),d=Math.hypot(X-HOP[i][0],Y-HOP[i][1]-22);l=Math.max(l,clamp((r-d)/22)*(1+.55*Math.exp(-(t-h-.14)*4)))}});
  const d=Math.hypot(X-EYE[0],Y-EYE[1]),w=wave(t);if(w>d)l=Math.max(l,smooth(clamp((w-d)/480))*(1+.16*Math.exp(-(((w-d-420)/160)**2))));
  return l;
}
const cC=small(W,H),cP=small(W,H),cL=small(W,H),BUF=new Float32Array(W*H*3),FLAG=new Uint8Array(W*H);
const trace=(g,p)=>{p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath()};
const LV=7;
function lead(paths,w,lines){cL.lineJoin='round';cL.lineCap='round';for(let k=0;k<LV;k++){cL.strokeStyle=`rgb(${[0,0,0].fill(Math.round((k+1)/LV*255))})`;cL.lineWidth=w*Math.sqrt(1-(k/LV)**2);cL.beginPath();for(const p of paths)trace(cL,p);if(lines)lines(cL);cL.stroke()}}
const prm=(l,tex,r)=>`rgb(${Math.round(clamp(l/2)*255)},${Math.round(tex*200)},${Math.round(r*255)})`;
function fillPane(p,l,tex=1){cC.fillStyle=p.col;cC.beginPath();trace(cC,p.pts);cC.fill();cP.fillStyle=prm(l,tex,p.r);cP.beginPath();trace(cP,p.pts);cP.fill()}
function layer(L,t,lv){
  for(const g of[cC,cP,cL]){g.save();if(L.sil){g.beginPath();trace(g,L.sil);g.clip()}}
  cL.fillStyle='#000';cL.beginPath();if(L.sil)trace(cL,L.sil);else for(const p of L.panes)trace(cL,p.pts);cL.fill();
  for(const p of L.panes)fillPane(p,lv?lv(p):light(...p.c,t)*(1+.05*Math.sin(t*2.2+p.n*1.7)));
  if(L.over)for(const p of L.panes){cL.fillStyle='#000';cL.beginPath();trace(cL,p.pts);cL.fill();lead([p.pts],L.w)}else lead(L.panes.map(p=>p.pts),L.w);
  for(const g of[cC,cP,cL])g.restore();
  if(L.edge)lead([L.sil],L.edge);
}
function keeper(X,Y,t,sq,joy){
  const G=[cC,cP,cL];for(const g of G){g.save();g.translate(X,Y);g.scale(1+sq*.18,1-sq*.18)}
  const C=segs=>segs.flatMap(s=>Array.from({length:10},(_,i)=>bz(s,i/10))),hood=C([[[15,-90],[-6,-74],[-27,-46],[-27,-18]],[[-27,-18],[-27,0],[-14,3],[0,3]],[[0,3],[14,3],[27,0],[27,-18]],[[27,-18],[27,-46],[17,-66],[15,-90]]]);
  const face=Array.from({length:20},(_,i)=>[-4+15.5*Math.cos(i/20*TAU),-34+15*Math.sin(i/20*TAU)]),put=(pts,col,l,w,tx=.4)=>{fillPane({pts,col,r:.4},l,tx);cL.fillStyle='#000';cL.beginPath();trace(cL,pts);cL.fill();lead([pts],w)};
  const sw=Math.sin(t*7)*.12-(joy?.5:0);
  put(hood,'#c42a6c',.95,4.2,1);
  for(const s of[-1,1]){cC.fillStyle=s<0?'#b3205f':'#e35a94';cC.beginPath();cC.moveTo(0,-18);cC.quadraticCurveTo(s*14,-10,s*22,1);cC.lineTo(0,2);cC.fill()}
  lead([],3,g=>{g.moveTo(0,-19);g.lineTo(0,2);g.moveTo(10,-46);g.quadraticCurveTo(14,-66,15,-86)});
  put(face,'#f7cf9c',.95,3.6);
  cC.strokeStyle='#2a1420';cC.lineCap='round';cC.lineWidth=2;for(const e of[-10,2]){cC.beginPath();if(joy)cC.arc(e,-33,3.6,Math.PI*1.1,TAU*.95);else cC.ellipse(e,-35,1.1,2.1,0,0,TAU);cC.stroke()}
  cC.lineWidth=1.4;cC.beginPath();cC.arc(-4,-31,4,.5,Math.PI-.5);cC.stroke();
  for(const g of G){g.translate(-16,-26);g.rotate(sw)}
  lead([],3,g=>{g.moveTo(2,0);g.lineTo(-24,-26)});
  const D=[[-24,-26],[-11,-10],[-24,11],[-37,-10]];[[0,1],[1,2],[2,3],[3,0]].forEach(([a,b],i)=>{cL.fillStyle='#000';put([D[a],D[b],[-24,-9]],['#ffe9a8','#ffc84a','#ffb02e','#fff4d0'][i],1.9,2)});lead([D],3.4);
  for(const g of G)g.restore();
  const s=Math.sin(sw),c=Math.cos(sw);return[X-16-24*c+9*s,Y-26-24*s-9*c];
}
function eye(t){
  const lv=Math.max(light(...EYE,t),t>4.28?1+.8*Math.exp(-(t-4.28)*2.5):0,TAP.some(h=>t>h&&t<h+.14)?.22:0),op=t<6?0:t<6.9?pr(t,6,6.35,back):t<7.02?0:1,[X,Y]=EYE;
  const ring=(r,q=r,n=40)=>Array.from({length:n},(_,i)=>[X+r*Math.cos(i/n*TAU),Y+q*Math.sin(i/n*TAU)]),put=(pts,col,l,w)=>{fillPane({pts,col,r:.62},l,.55);if(w)lead([pts],w)};
  cL.fillStyle='#000';cL.beginPath();trace(cL,ring(ER));cL.fill();put(ring(ER),'#2fb3a6',lv,0);
  for(let i=0;i<5;i++){const r=ER*(1-i/5);cC.strokeStyle=i%2?'rgba(190,255,240,.35)':'rgba(4,60,70,.4)';cC.lineWidth=4;cC.beginPath();cC.arc(X+2,Y-3,r-5,0,TAU);cC.stroke()}
  if(op>.05){
    const o=Math.min(1.04,op),lx=kf(t,[[6.35,-3],[6.6,5]]),up=Array.from({length:17},(_,i)=>{const u=i/16;return[lerp(X-47,X+45,u),Y+3-(36*o)*Math.sin(Math.PI*u**.9)**.8]}),dn=Array.from({length:15},(_,i)=>{const u=1-(i+1)/16;return[lerp(X-47,X+45,u),Y+3+(25*o)*Math.sin(Math.PI*u)**.8]}),lid=[...up,...dn],ix=X+lx,iy=Y-4;
    for(const g of[cC,cP,cL]){g.save();g.beginPath();trace(g,lid);g.clip()}
    put(ring(ER+4),'#3a2114',.8,0);cP.fillStyle=prm(1.05,.35,.62);cP.beginPath();cP.arc(ix,iy,37,0,TAU);cP.fill();
    const G=cC.createRadialGradient(ix,iy+7,8,ix,iy,37);[['#d99a55',0],['#a9642c',.4],['#6b3414',.76],['#1f0c06',1]].forEach(([c,k])=>G.addColorStop(k,c));cC.fillStyle=G;cC.beginPath();cC.arc(ix,iy,37,0,TAU);cC.fill();
    for(let i=0;i<64;i++){const a=i/64*TAU+hash(i,61)*.06,r0=17+hash(i,62)*4,r1=25+hash(i,63)*9;cC.strokeStyle=i%3?'rgba(40,14,4,.45)':'rgba(236,178,110,.38)';cC.lineWidth=.8+hash(i,64)*.7;cC.beginPath();cC.moveTo(ix+r0*Math.cos(a),iy+r0*Math.sin(a));cC.lineTo(ix+r1*Math.cos(a),iy+r1*Math.sin(a));cC.stroke()}
    for(const g of[cC,cP]){g.fillStyle=g==cC?'#040207':prm(.2,.1,.5);g.beginPath();g.ellipse(ix,iy,18,16.5,0,0,TAU);g.fill()}
    const V=cC.createLinearGradient(0,Y-30,0,Y+2);V.addColorStop(0,'rgba(8,3,4,.85)');V.addColorStop(1,'rgba(8,3,4,0)');cC.fillStyle=V;cC.fillRect(X-60,Y-60,120,64);
    cC.fillStyle='#fff3d8';cP.fillStyle=prm(1.5,.1,.5);for(const g of[cC,cP]){g.beginPath();g.ellipse(ix-9,iy-8,6.4,5.2,-.5,0,TAU);g.ellipse(ix+9,iy+8,2.4,2,0,0,TAU);g.fill()}
    for(const g of[cC,cP,cL])g.restore();
    lead([lid],6);lead([],3.6,g=>{g.moveTo(X-46,Y-17);g.quadraticCurveTo(X-6,Y-22-40*o,X+45,Y-14);g.moveTo(X-36,Y+27);g.quadraticCurveTo(X+2,Y+30+17*o,X+38,Y+23)})}
  else lead([],7,g=>{g.moveTo(X-32,Y);g.quadraticCurveTo(X,Y+38,X+32,Y)});
  lead([ring(ER)],11);
}
const GW=W/4,GH=H/4,g1=new Float32Array(GW*GH*3),g2=new Float32Array(GW*GH*3),RW=GW/2,RH=GH/2,gr=new Float32Array(RW*RH*3),TMP=new Float32Array(GW*GH*3);
function blur(a,w,h,r){for(const [n,m,s,q] of[[h,w,3,w*3],[w,h,w*3,3]]){for(let j=0;j<n;j++)for(let c=0;c<3;c++){const o=j*q+c;let v=0;for(let i=-r;i<=r;i++)v+=a[o+Math.min(m-1,Math.max(0,i))*s];for(let i=0;i<m;i++){TMP[o+i*s]=v/(2*r+1);v+=a[o+Math.min(m-1,i+r+1)*s]-a[o+Math.max(0,i-r)*s]}}a.set(TMP.subarray(0,w*h*3))}}

function shade(t,fx,fy,z,lamp,day,sun){
  const C=cC.getImageData(0,0,W,H).data,P=cP.getImageData(0,0,W,H).data,L=cL.getImageData(0,0,W,H).data,iz=1/z,moon=.05,relief=lerp(.5,1,clamp((z-.85)/1.6)),tw=t*.9;
  for(let sy=0,i=0,o=0;sy<H;sy++){const wy=(sy-H/2)*iz+fy,up=sy?W*4:0,dn=sy<H-1?W*4:0;for(let sx=0;sx<W;sx++,i+=4,o+=3){
    const wx=(sx-W/2)*iz+fx,ro=P[i+2],flag=P[i+1],stone=flag>227;let R,G,B;
    let u=(wx+ro*3.1+4096)*2,v=(wy+ro*1.7+4096)*2;const ui=u|0,vi=v|0,a=u-ui,b=v-vi,x0=ui&TM,x1=(ui+1)&TM,y0=(vi&TM)*TN,y1=((vi+1)&TM)*TN,w00=(1-a)*(1-b),w10=a*(1-b),w01=(1-a)*b,w11=a*b;
    const nx=NX[y0+x0]*w00+NX[y0+x1]*w10+NX[y1+x0]*w01+NX[y1+x1]*w11,ny=NY[y0+x0]*w00+NY[y0+x1]*w10+NY[y1+x0]*w01+NY[y1+x1]*w11;
    const dx=lamp[0]-wx,dy=lamp[1]-wy,ld=dx*dx+dy*dy,la=lamp[2]/(1+ld/2600);
    const r=LIN[C[i]],g=LIN[C[i+1]],bl=LIN[C[i+2]];
    if(stone){const q0=((wy*1.9|0)&511)*SN,q1=((wy*1.9+4|0)&511)*SN,e0=(wx*1.9|0)&511,k=.74+.2*LOW[((wy*.7|0)&511)*SN+((wx*.7|0)&511)]+(LOW[q0+e0]-LOW[q1+((e0+4)&511)])*1.1+(hash(wx*1.3|0,wy*1.3|0)-.5)*.2;R=r*k;G=g*k;B=bl*k;FLAG[o/3]=1}
    else{
      FLAG[o/3]=0;const tex=flag/200,lv=P[i]/127.5;
      u=wx*.62+ro*2.3+2048;v=wy*.62+ro*4.1+2048;const s0=(v&511)*SN,s1=((v+1)&511)*SN,p0=u&511,p1=(u+1)&511,fu=u-Math.floor(u),fv=v-Math.floor(v),st=((ST[s0+p0]*(1-fu)+ST[s0+p1]*fu)*(1-fv)+(ST[s1+p0]*(1-fu)+ST[s1+p1]*fu)*fv)*tex;
      const qx=wx+nx*46,qy=wy+ny*46,lo=LOW[((qy*.5+tw*9|0)&511)*SN+((qx*.5+tw*14|0)&511)],ex=sun[0]-qx,ey=sun[1]-qy,sd=Math.exp(-(ex*ex+ey*ey)/(2*sun[2]*sun[2]));
      const en=1/(Math.abs(ex)+Math.abs(ey)+1),gl=(nx*ex+ny*ey)*en*tex*relief,sg=sd*day,back=(.60-.2*day+.42*lo+1.25*sg)*(1+.12*st);
      const ink=Math.min(1,(r+g+bl)*5),milk=st>0?st*.24*ink:0,deep=st<0?-st*.42:0,e=lv>0?lv*back:0,m=moon*(1-Math.min(1,lv))*(1+.5*lo);
      const cr=r+(Math.sqrt(r)*.75+.12-r)*milk,cg=g+(Math.sqrt(g)*.75+.12-g)*milk,cb=bl+(Math.sqrt(bl)*.75+.12-bl)*milk;
      const kr=1-deep*(1-r),kg=1-deep*(1-g),kb=1-deep*(1-bl),ir=.02*(1+Math.sin(st*9+wx*.021+t*.7)),ig=.02*(1+Math.sin(st*9+wx*.021+t*.7+2.1)),ib=.02*(1+Math.sin(st*9+wx*.021+t*.7+4.2));
      const er=e*Math.max(.12,1+gl*1.25),eg=e*Math.max(.12,1+gl*.95),eb=e*Math.max(.12,1+gl*.62),gp=gl>.42?(gl-.42)*1.5*e*(.25+.75*ink):0;
      R=cr*kr*er*(1.55+.3*sg)+gp*(.5+r)+ir*e*ink+m*(cr*.75+.012);G=cg*kg*eg*1.55+gp*(.46+g)+ig*e*ink+m*(cg*.9+.018);B=cb*kb*eb*(1.55-.35*sg)+gp*(.36+bl)+ib*e*ink+m*(cb*1.3+.045);
      if(la>.004){const n=la*(.10+.5*Math.max(0,(nx*dx+ny*dy)/Math.sqrt(ld+400))**2)*tex;R+=n*(1*r+.10);G+=n*(.72*g+.06);B+=n*(.36*bl+.02)}
    }
    const hh=L[i];
    if(hh>6){const c=Math.min(1,(hh-6)/46),gx=(L[i+(sx<W-1?4:0)]-L[i-(sx?4:0)]),gy=L[i+dn]-L[i-up],il=1/Math.sqrt(gx*gx+gy*gy+5200),mx=-gx*il,my=-gy*il,mz=72*il,gr_=.86+.5*(nx+ny)*.3;
      const f=Math.max(0,-.45*mx-.62*my+.64*mz),sp=f**14,li=1/Math.sqrt(ld+900),lf=Math.max(0,(dx*mx+dy*my)*li*.9+30*li*mz+.12*mz),ls=lf**8,am=.012+.03*f+.10*sp*(1+day);
      const mr=(am*.92+la*(.10*lf+.55*ls))*gr_,mg=(am*.96+la*(.068*lf+.38*ls))*gr_,mb=(am*1.1+la*(.03*lf+.17*ls))*gr_;R+=(mr-R)*c;G+=(mg-G)*c;B+=(mb-B)*c;
    }
    BUF[o]=R;BUF[o+1]=G;BUF[o+2]=B}}
  for(let j=0;j<GH;j++)for(let q=0;q<GW;q++)for(let c=0;c<3;c++){let s=0;for(let a=0;a<4;a++)for(let b=0;b<4;b++){const k=(j*4+a)*W+q*4+b;s+=FLAG[k]?0:Math.min(3,BUF[k*3+c])}g1[(j*GW+q)*3+c]=s/16}
  for(let j=0;j<RH;j++)for(let q=0;q<RW;q++)for(let c=0;c<3;c++){const k=(j*2*GW+q*2)*3+c;TMP[(j*RW+q)*3+c]=(g1[k]+g1[k+3]+g1[k+GW*3]+g1[k+GW*3+3])/4}
  const SX=((sun[0]-fx)*z+W/2)/8,SY=((sun[1]-520-fy)*z+H/2)/8;gr.fill(0);
  if(day>.02)for(let j=0;j<RH;j++)for(let q=0;q<RW;q++){let a=0,b=0,c=0,ws=0;const jt=hash(q,j)*.8;for(let n=0;n<26;n++){const k=(n+jt)/26*.62,X=q+(SX-q)*k,Y=j+(SY-j)*k;if(X<0||Y<0||X>=RW||Y>=RH)break;const m=((Y|0)*RW+(X|0))*3,wt=1-k*.9;ws+=wt;a+=TMP[m]*wt;b+=TMP[m+1]*wt;c+=TMP[m+2]*wt}const m=(j*RW+q)*3,an=Math.atan2(q-SX,j-SY),bm=.5+.5*Math.sin(an*17+t*.22)*Math.sin(an*29-t*.16+1)+.28*Math.sin(an*47+t*.3),f=day/26*(.18+1.5*Math.max(0,bm)**1.7);gr[m]=a*f;gr[m+1]=b*f;gr[m+2]=c*f}
  blur(gr,RW,RH,2);g2.set(g1);blur(g1,GW,GH,2);blur(g1,GW,GH,2);blur(g2,GW,GH,16);blur(g2,GW,GH,18);
  const im=x.createImageData(W,H),D=im.data;
  for(let sy=0,o=0,p=0;sy<H;sy++){const v=Math.min(GH-1.001,Math.max(0,(sy-1.5)/4)),j=v|0,b=v-j,V=Math.min(RH-1.001,Math.max(0,(sy-3.5)/8)),J=V|0,Bv=V-J,dy=sy/H-.5;for(let sx=0;sx<W;sx++,o+=3,p+=4){
    const u=Math.min(GW-1.001,Math.max(0,(sx-1.5)/4)),i=u|0,a=u-i,k=(j*GW+i)*3,k2=k+GW*3,U=Math.min(RW-1.001,Math.max(0,(sx-3.5)/8)),I=U|0,A=U-I,m=(J*RW+I)*3,m2=m+RW*3,dx=sx/W-.5,vg=1-.55*(dx*dx+dy*dy),st=FLAG[o/3],dust=1+.5*LOW[((sy*.45-t*13|0)&511)*SN+((sx*.45+t*9|0)&511)];
    for(let c=0;c<3;c++){const s=(g1[k+c]*(1-a)+g1[k+3+c]*a)*(1-b)+(g1[k2+c]*(1-a)+g1[k2+3+c]*a)*b,w=(g2[k+c]*(1-a)+g2[k+3+c]*a)*(1-b)+(g2[k2+c]*(1-a)+g2[k2+3+c]*a)*b,r=((gr[m+c]*(1-A)+gr[m+3+c]*A)*(1-Bv)+(gr[m2+c]*(1-A)+gr[m2+3+c]*A)*Bv)*dust;
      let q=BUF[o+c];q=st?q*(.13+w*3.4+s*1.6+r*1.6)+r*.12*[1.3,.95,.55][c]:q*.97+s*.10+w*.045+r*.2*[1.3,.95,.55][c];q*=vg*1.12;q=q*(2.51*q+.03)/(q*(2.43*q+.59)+.14);D[p+c]=OUT[Math.min(4096,Math.max(0,q)*4096|0)]}D[p+3]=255}}
  x.putImageData(im,0,0);
}
const MOLD=[[150,'#8d8172'],[118,'#5f574e'],[104,'#a89a87'],[70,'#6c6258'],[56,'#b7a994'],[24,'#574f47']];
function frameStone(){
  cC.fillStyle='#8f8373';cC.fillRect(-300,-400,1700,2800);cP.fillStyle='rgb(0,255,60)';cP.fillRect(-300,-400,1700,2800);cL.fillStyle='#000';cL.fillRect(-300,-400,1700,2800);
  cC.strokeStyle='#5a5148';cC.lineWidth=4;for(let j=0;j<16;j++){const y=-300+j*170;cC.beginPath();cC.moveTo(-300,y);cC.lineTo(1400,y);for(const X of[-88-(j%2)*60,1168+(j%2)*60]){cC.moveTo(X,y);cC.lineTo(X,y+170)}cC.stroke()}
  cC.lineJoin='round';for(const [w,c] of MOLD){cC.strokeStyle=c;cC.lineWidth=w;cC.beginPath();trace(cC,OPEN);cC.stroke()}
  rr(cC,-120,SILL+18,1320,64,10,'#b9ab96');rr(cC,-120,SILL+82,1320,20,0,'#4c453e');
}
function draw(t){
  let i=0;HT.forEach((h,k)=>{if(t>=h-.24)i=k});
  const a=HOP[Math.max(0,i-1)],b=HOP[i],p=i?pr(t,HT[i]-.24,HT[i]+.12,lin):1,air=Math.sin(p*Math.PI),since=t-HT[i]-.12;
  let kx=lerp(a[0],b[0],p),ky=lerp(a[1],b[1],p)-air*62,sq=since>0&&since<.16?Math.sin(since/.16*Math.PI):0;
  if(i==0)ky=lerp(740,b[1],pr(t,0,.35,inQ));
  TAP.forEach(h=>{if(t>h-.14&&t<h+.14)kx-=22*Math.sin((t-h+.14)/.28*Math.PI)});
  const joy=t>6.9;if(joy)ky-=34*Math.abs(Math.sin((t-6.9)*7));
  const z=kf(t,[[0,2.75],[3,2.9],[4.35,3.1],[5.85,.835],[9,.885,outQ]]),fx=kf(t,[[0,680],[.4,680],[2.9,402],[3.3,350],[4.35,345],[5.85,540]]),fy=kf(t,[[0,900],[3,930],[4.35,950],[5.85,958],[9,950]]);
  for(const g of[cC,cP,cL]){g.reset();g.translate(W/2,H/2);g.scale(z,z);g.translate(-fx,-fy)}
  frameStone();for(const g of[cC,cP,cL]){g.save();g.beginPath();trace(g,OPEN);g.clip()}
  layer(SKY,t);layer(BORDER,t);
  const ro=-.1+t*.045;for(const g of[cC,cP,cL]){g.save();g.translate(...ROSE);g.rotate(ro)}
  layer({panes:ROSEP,w:7,edge:0,over:1},t,q=>light(ROSE[0]+q.c[0],ROSE[1]+q.c[1],t)*(1+.1*Math.sin(t*2.4-Math.hypot(...q.c)*.02)));lead([Array.from({length:60},(_,k)=>[RR*Math.cos(k/60*TAU),RR*Math.sin(k/60*TAU)])],15);for(const g of[cC,cP,cL])g.restore();
  layer(SEA,t);layer(LILY,t);
  const at=n=>7.2+n*.045;layer(NAME,t,q=>{const l=light(...q.c,t);if(q.letter==null)return l;const s=t-at(q.letter);return s<0?l*.3:1+.95*Math.exp(-s*6)});
  cC.font='bold 122px "Futura","Avenir Next",sans-serif';cC.textAlign='center';cC.textBaseline='middle';cC.fillStyle='#0a0608';[...'NIGHTLIGHT'].forEach((c,n)=>{if(t>=at(n))cC.fillText(c,TX+(n%5+.5)*TW,TY+(Math.floor(n/5)+.5)*TH+5)});
  layer(WHALE,t);layer(FIN,t);
  lead([],10,g=>{g.moveTo(98,1100);g.quadraticCurveTo(190,1156,262,1116)});
  for(const g of[cC,cP,cL])g.restore();lead([OPEN],20);
  eye(t);const lp=keeper(kx,ky+22,t,sq,joy);
  const day=pr(t,4.6,7.6);
  shade(t,fx,fy,z,[...lp,1.15*(1-.6*day)*(1+.06*Math.sin(t*13)+.04*Math.sin(t*29))],day,[lerp(180,830,pr(t,4.6,9,lin)),lerp(560,300,pr(t,4.6,9,lin)),520]);
  x.globalCompositeOperation='lighter';
  for(let n=0;n<90;n++){const d=.4+hash(n,80)*1.3,X=((hash(n,81)*1300+t*(9+hash(n,82)*22)*(hash(n,83)>.4?1:-1)+Math.sin(t*.8+n)*16)%1300+1300)%1300-110,Y=((hash(n,84)*2100-t*(6+hash(n,85)*20)+Math.cos(t*.7+n*2)*14)%2100+2100)%2100-90,q=Math.min(GH/2-1,Math.max(0,Y>>3))*RW+Math.min(RW-1,Math.max(0,X>>3)),lx=(lp[0]-fx)*z+W/2,ly=(lp[1]-fy)*z+H/2,near=Math.exp(-((X-lx)**2+(Y-ly)**2)/(2*230**2))*(1-day),k=clamp((gr[q*3]+gr[q*3+1]+gr[q*3+2])*.5)*.5+near*.4;if(k<.02)continue;
    const r=d*5.5,f=x.createRadialGradient(X,Y,0,X,Y,r),A=k*(.55+.45*Math.sin(t*(1.5+d)+n));f.addColorStop(0,`rgba(255,232,190,${Math.max(0,A)})`);f.addColorStop(.35,`rgba(255,214,160,${Math.max(0,A*.35)})`);f.addColorStop(1,'rgba(255,200,140,0)');x.fillStyle=f;x.fillRect(X-r,Y-r,r*2,r*2)}
  x.globalCompositeOperation='source-over';
}
