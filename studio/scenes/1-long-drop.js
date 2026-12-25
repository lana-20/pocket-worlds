const WARP=[[0,0.5],[0.25,0.75],[2,2.5],[3.6,4.5],[5,6],[5.9,7],[7.2,8.4],[9,9.6]];
const DUR=9,CRF=29,FLOOR=7700,INK='#2b2245',C={cream:'#f3e6cf',rust:'#c25a41',ochre:'#dba54e',sage:'#7d9a80',blue:'#7f97ab',blush:'#e6b3a0',leaf:'#4f7a62'};
const cy=t=>kf(t,[[0,0],[1,0],[2.5,2600,inQ],[4.5,3700,lin],[6,7000,inQ],[7,FLOOR-141,outQ]]);
const NS=512,NOISE=(()=>{let s=9;const r=()=>(s=(s*16807)%2147483647)/2147483647,a=Float32Array.from({length:NS*NS},r),b=a.map((v,i)=>{const X=i%NS,Y=i/NS|0,q=(X+1)%NS,z=((Y+1)%NS)*NS;return v+a[Y*NS+q]*.8+a[z+X]*.8+a[z+q]*.5}),o=Uint32Array.from(b.keys()).sort((p,q)=>b[p]-b[q]),u=new Float32Array(NS*NS);o.forEach((p,i)=>u[p]=i/(NS*NS));return u})();
const lum=v=>{const k=Math.round(128+127*clamp(v,-1,1));return `rgb(${k},${k},${k})`};
const ramp=(g,s)=>{const q=s.length==6?g.createLinearGradient(...s.slice(0,4)):g.createRadialGradient(s[0],s[1],s[2]*.1,s[0],s[1],s[2]);q.addColorStop(0,lum(s.at(-2)));q.addColorStop(1,lum(s.at(-1)));return q};
function bake(x0,y0,w,h,k,paint,alpha){
  const a=small(Math.ceil(w*k),Math.ceil(h*k)),b=small(a.canvas.width,a.canvas.height);for(const g of[a,b]){g.scale(k,k);g.translate(-x0,-y0);g.lineCap=g.lineJoin='round'}
  b.fillStyle=lum(0);b.fillRect(x0,y0,w,h);
  const p={a,b,
    fill(path,col,s){a.fillStyle=col;a.beginPath();path(a);a.fill();b.fillStyle=s?ramp(b,s):lum(0);b.beginPath();path(b);b.fill()},
    line(path,col,lw,s){a.strokeStyle=col;a.lineWidth=lw;a.beginPath();path(a);a.stroke();b.strokeStyle=s?ramp(b,s):lum(0);b.lineWidth=lw;b.beginPath();path(b);b.stroke()}};
  paint(p);
  const W0=a.canvas.width,H0=a.canvas.height,A=a.getImageData(0,0,W0,H0),d=A.data,e=b.getImageData(0,0,W0,H0).data;
  for(let j=0,i=0;j<H0;j++)for(let q=0;q<W0;q++,i+=4){if(!d[i+3])continue;
    const n=NOISE[(j%NS)*NS+q%NS],s=(e[i]-128)/127,m=clamp((Math.abs(s)-n)*4),g=(n-.5)*12;
    if(alpha){d[i+3]*=clamp((s*1.35-n)*3);for(let c=0;c<3;c++)d[i+c]+=g;continue}
    if(s<0){d[i]+=(d[i]*.42+18-d[i])*m*.8+g;d[i+1]+=(d[i+1]*.36+12-d[i+1])*m*.8+g;d[i+2]+=(d[i+2]*.5+28-d[i+2])*m*.8+g}
    else{d[i]+=(250-d[i])*m*.42+g;d[i+1]+=(226-d[i+1])*m*.42+g;d[i+2]+=(196-d[i+2])*m*.42+g}}
  a.putImageData(A,0,0);return{c:a.canvas,x0,y0,w:a.canvas.width/k,h:a.canvas.height/k};
}
const stamp=(s,X=0,Y=0)=>x.drawImage(s.c,X+s.x0,Y+s.y0,s.w,s.h);
const P=(...pts)=>g=>{pts.forEach((p,i)=>i?p.length==2?g.lineTo(...p):p.length==4?g.quadraticCurveTo(...p):g.bezierCurveTo(...p):g.moveTo(...p));g.closePath()};
const open=(...pts)=>g=>pts.forEach((p,i)=>i?p.length==2?g.lineTo(...p):p.length==4?g.quadraticCurveTo(...p):g.bezierCurveTo(...p):g.moveTo(...p));
const oval=(X,Y,r,q=r,a=0)=>g=>{g.moveTo(X+r*Math.cos(a),Y+r*Math.sin(a));g.ellipse(X,Y,r,q,a,0,TAU)};
const box=(X,Y,w,h,r=0)=>g=>g.roundRect(X,Y,w,h,r);
const arch=(X,Y,w,h)=>g=>{g.moveTo(X,Y+h);g.lineTo(X,Y+w/2);g.arc(X+w/2,Y+w/2,w/2,Math.PI,0);g.lineTo(X+w,Y+h);g.closePath()};

const SKY=bake(-60,0,1200,4700,1.3,({a,b,fill})=>{
  const g=a.createLinearGradient(0,0,0,4700);[['#f5dfbd',0],['#f0c6a4',.2],['#dd9c8c',.36],['#a87890',.53],['#68598a',.7],['#403f70',.86],['#343462',1]].forEach(([c,p])=>g.addColorStop(p,c));a.fillStyle=g;a.fillRect(-60,0,1200,4700);
  for(let i=0;i<9;i++){b.fillStyle=ramp(b,[0,i*522,0,(i+1)*522,...(i%2?[.16,-.2]:[-.2,.16])]);b.fillRect(-60,i*522,1200,523)}
  fill(oval(565,640,225),'#e88f63',[480,520,420,.75,-.35]);
  [[330,860,1],[800,1040,1.25],[420,1330,.9],[720,1700,1.1]].forEach(([X,Y,s],i)=>fill(g=>{g.moveTo(X-190*s,Y);g.bezierCurveTo(X-190*s,Y-50*s,X-110*s,Y-62*s,X-84*s,Y-46*s);g.bezierCurveTo(X-60*s,Y-120*s,X+44*s,Y-124*s,X+62*s,Y-58*s);g.bezierCurveTo(X+130*s,Y-78*s,X+190*s,Y-40*s,X+190*s,Y);g.closePath()},['#f8e8cf','#f3d3b8','#e8b7a2','#c9929a'][i],[X,Y-110*s,X,Y,.5,-.45]));
});
const LAY=[{f:.35,ww:.3,top:'#e2ad98',bot:'#575487',m:.72},{f:.65,ww:.25,top:'#b27f8e',bot:'#45427a',m:.86},{f:1,ww:.2,top:'#6c4f78',bot:'#2c2a56',m:1}];
const BH=300,BLK=new Map();
function block(i,k,s){
  const key=k*1e4+i*2+s;if(BLK.has(key))return BLK.get(key);
  const L=LAY[k],h=n=>hash(i*3.7+n,k*7+s*3),w=W*(L.ww+(h(0)-.3)*.17),dep=clamp(i*BH/L.f/FLOOR),q=h(1),accent=k==2&&q>.8?['#b5563f','#96454a']:k==2&&q<.16?['#4b7278','#365a70']:k==1&&q>.88?['#d18a67','#7a4a68']:[L.top,L.bot],col=mix(...accent,dep),dark=mix(col,INK,.5),trim=mix(col,C.cream,.24),type=Math.floor(h(2)*5),gw=[],m=L.m;
  for(let c=0;c<5;c++)for(let r=0;r<3;r++){const X=w-(62+c*66)*m,Y=52+r*84;if(X>-30)gw.push([X,Y,hash(i*13+r,c+s*5+k*11)])}
  const spr=bake(-30,-130,w+70,BH+150,1.35,({fill,line})=>{
    const sh=[w*.2,BH,w*.9,-30,-.85,.38];
    if(type==0)fill(P([-30,BH+10],[-30,0],[w,0],[w,BH+10]),col,sh);
    if(type==1)fill(P([-30,BH+10],[-30,-88],[w-150,-88],[w,-88,w,40],[w,BH+10]),col,sh);
    if(type==2)fill(P([-30,BH+10],[-30,-20],[w-190,-20],[w-95,-104],[w,-20],[w,BH+10]),col,sh);
    if(type==3){fill(P([w-150,4],[w-150,-30],[w-150,-112,w-85,-112],[w-20,-112,w-20,-30],[w-20,4]),mix(col,C.ochre,.3),[w-150,-20,w-40,-110,-.7,.45]);fill(P([-30,BH+10],[-30,0],[w,0],[w,BH+10]),col,sh)}
    if(type==4){for(let j=0;j<3;j++){const X=w-38-j*46;fill(oval(X,-20,30,38+h(j)*18),mix(C.leaf,col,.35),[X-20,10,X+14,-50,-.6,.4])}fill(P([-30,BH+10],[-30,0],[w,0],[w,BH+10]),col,sh)}
    if(type!=1&&type!=2)fill(box(-30,-8,w+42,20,4),trim,[0,12,0,-8,-.2,.35]);
    for(const [X,Y,v] of gw){fill(arch(X-3*m,Y-4,36*m,58),trim,[X,Y+50,X,Y,-.4,.1]);fill(arch(X,Y,30*m,51),dark,[X,Y,X,Y+50,-.65,.05]);if(v>.86)fill(box(X-6*m,Y+38,42*m,18,4),mix(C.sage,col,.3),[X,Y+56,X+30,Y+34,-.6,.3])}
    fill(box(-30,BH-14,w+36,14,3),mix(col,INK,.28),[0,BH,0,BH-14,-.6,0]);
  });
  const o={spr,w,gw,m};BLK.set(key,o);return o;
}
const LAMP=bake(0,0,30,52,1.6,({fill})=>fill(arch(0,0,30,51),'#f0c97e',[4,52,22,0,-.32,.6]));
const LEDGE=bake(-60,-10,520,110,1.6,({fill})=>{for(const X of[60,300])fill(P([X,24],[X+80,24],[X+76,74,X,92]),'#7d3b45',[X,90,X+60,20,-.8,.1]);fill(box(-60,0,494,34,7),C.rust,[200,36,200,0,-.6,.4])});
const GROUND=bake(-60,-6,1200,900,1.25,({fill})=>{
  fill(box(-60,0,1200,900),'#2f2a55',[0,0,0,420,.22,-.75]);
  for(let i=0;i<46;i++){const X=-60+hash(i,71)*1200,Y=34+hash(i,72)*330,r=26+hash(i,73)*46;fill(oval(X,Y,r,r*.26),mix('#3a3566','#5a4a78',hash(i,74)),[X-r*.4,Y+10,X+r*.4,Y-12,-.6,.35])}
});
const BEAM=bake(180,0,740,1640,1.25,({fill})=>fill(box(180,0,740,1640),'#f6dfb2',[550,300,1500,1,.62]),true);
const POOL=bake(-420,-60,840,120,1.4,({fill})=>fill(oval(0,0,410,52),'#f6dfb2',[0,0,415,1.1,.1]),true);
const WASH=[C.cream,C.ochre,C.blue,C.blush,C.sage,C.rust];
const CLOTH=Array.from({length:18},(_,i)=>{const k=i%4,c=WASH[(i*5+(i>>2))%6],s=[-10,170,80,10,-.6,.4];return bake(-70,-10,140,210,1.5,({fill,line})=>{
  if(k==0)fill(P([-46,0],[0,8,46,0],[50,150],[20,160,0,150],[-24,142,-48,154]),c,s);
  if(k==1)fill(P([-24,0],[0,16,24,0],[62,34],[46,62],[30,50],[34,132],[0,140,-34,132],[-30,50],[-46,62],[-62,34]),c,s);
  if(k==2)fill(P([-20,0],[0,14,20,0],[22,56],[56,160],[0,176,-56,160],[-22,56]),c,s);
  if(k==3)fill(P([-30,0],[30,0],[38,150],[12,152],[0,46],[-12,152],[-38,150]),c,s);
  line(open([-14,60],[-18,100,-12,124]),mix(c,INK,.3),2.5);line(open([14,72],[20,104,14,120]),mix(c,INK,.24),2.5)})});

function pot({fill,line},X,Y,s){fill(P([X-31*s,Y],[X+31*s,Y],[X+22*s,Y+50*s],[X,Y+55*s,X-22*s,Y+50*s]),C.ochre,[X-30*s,Y+40*s,X+26*s,Y,-.75,.45]);fill(box(X-35*s,Y-9*s,70*s,15*s,5*s),mix(C.ochre,C.cream,.25),[X-34*s,Y,X+34*s,Y,-.5,.4])}
function plant(p,X,Y,g,s,sway){
  const {fill,line}=p,h=(38+g*330)*s,bx=X+44*g*s,tx=X+sway*g*s,at=q=>[(1-q)**2*X+2*q*(1-q)*bx+q*q*tx,Y-h*q];
  line(open([X,Y],[bx,Y-h/2,tx,Y-h]),C.leaf,(6+g*3)*s,[X-10,Y,X+30,Y-h,-.5,.3]);
  const n=3+Math.floor(g*8);
  for(let i=0;i<n;i++){const q=(i+1.1)/(n+.6),d=i%2?1:-1,[lx,ly]=at(q),r=(24+52*g*(1.1-q*.6))*s*clamp(g*n-i+2.4),a=-.62+q*.35;
    const e=[lx+d*r*1.25*Math.cos(a),ly+r*1.25*Math.sin(a)],nx=-(e[1]-ly)*.34,ny=(e[0]-lx)*.34,mx=(lx+e[0])/2,my=(ly+e[1])/2;
    fill(P([lx,ly],[mx+nx,my+ny,...e],[mx-nx,my-ny,lx,ly]),i%3?C.leaf:'#6d9276',[lx,ly,...e,-.75,.42]);if(g>.3)line(open([lx,ly],[mx,my-2*s,lerp(lx,e[0],.86),lerp(ly,e[1],.86)]),mix(C.leaf,C.cream,.35),1.6*s)}
  if(g>.45){const b=outC(clamp((g-.45)/.55)),F=(k,r,w,c,o,v)=>{for(let i=0;i<k;i++){const a=i/k*TAU+o,R=r*b*s,ux=Math.cos(a),uy=Math.sin(a),ww=w*b*s,cx=tx,cy=Y-h;fill(P([cx,cy],[cx+ux*R*.35-uy*ww,cy+uy*R*.35+ux*ww,cx+ux*R*1.02-uy*ww*.8,cy+uy*R*1.02+ux*ww*.8,cx+ux*R,cy+uy*R],[cx+ux*R*1.02+uy*ww*.8,cy+uy*R*1.02-ux*ww*.8,cx+ux*R*.35+uy*ww,cy+uy*R*.35-ux*ww,cx,cy]),c,[cx,cy,R*1.1,v,.42])}};
    F(9,86,30,'#c9604c',.2,-.95);F(8,64,24,'#dc8068',.55,-.85);F(6,42,17,'#ecab8e',.1,-.7);fill(oval(tx,Y-h,15*b*s),C.ochre,[tx-5,Y-h-6,20*s,.5,-.5])}
}
function courier(X,Y,op,tilt,has,v,t){
  const air=clamp(v/2600),fl=clamp(air*1.1+op*.22),wv=Math.sin(t*9)*.5+Math.sin(t*14)*.5;
  const spr=bake(-200,-300,440,410,2.3,p=>{const {fill,line}=p,UX=40;
    const tail=[];for(let i=0;i<7;i++){const q=i/6,up=air*1.15+op*.1;tail.push([-14-q*lerp(46,30,air)-Math.sin(t*8+q*4)*7*q,-42+q*lerp(46,-104,clamp(up))+Math.cos(t*7+q*5)*6*q])}
    line(open(...tail),C.cream,13,[-14,-42,-50,lerp(10,-140,air),-.55,.35]);
    for(const [s,c] of[[-1,'#241c3a'],[1,INK]]){const k=air*10+op*5,hx=s*11,fx=s*12-k*.9+(s>0?k*.5:-k*.3),fy=82-(s<0?k*1.1:0);line(open([hx,36],[hx+k*.6*s,58,fx,fy-6]),c,11);fill(box(fx-7,fy-8,21,12,5),'#5b3140',[fx,fy+4,fx,fy-8,-.6,.2])}
    line(open([UX,-34],[UX,-190]),INK,5.5);line(open([UX,-36],[UX,-22,UX+9,-24]),INK,5.5);
    const hm=50-fl*12,hw=33+fl*22;fill(P([-18,-45],[0,-52,18,-45],[24,-10,hw,hm+wv*3*fl],[hw*.3,hm+13-fl*8+wv*2,0,hm+6],[-hw*.4,hm+15-fl*8-wv*2,-hw,hm-wv*4*fl],[-25,-10,-18,-45]),C.rust,[-40,40,32,-34,-.9,.42]);
    line(open([3,-40],[8,0,5,hm+4]),'#8e3d38',2.4);for(const y of[-22,-4,14])fill(oval(-4,y,2.5),C.ochre);
    line(open([-15,-42],[24,6]),'#6b3a45',4);fill(box(13,2,27,24,6),'#8a5440',[14,26,40,0,-.6,.35]);fill(P([13,8],[13,2],[40,2],[40,8],[27,20,13,8]),'#a5694c',[14,20,40,0,-.3,.35]);
    line(open([14,-37],[42,-26,UX,-54]),C.rust,13,[20,-24,46,-54,-.5,.35]);fill(oval(UX,-60,6.5),'#d79a7a',[UX-4,-56,UX+5,-65,-.4,.3]);
    for(const g of[p.a,p.b]){g.save();g.translate(1,-47);g.scale(.78,.8);g.translate(-1,47)}
    fill(oval(-3,-72,26,27),'#33223c',[-26,-60,14,-96,-.6,.28]);fill(P([-28,-74],[-32,-46,-20,-44],[-6,-42,-6,-56],[-6,-74]),'#33223c',[-30,-44,-6,-80,-.6,.1]);
    fill(P([-8,-80],[-10,-56,6,-50],[22,-52,21,-74],[14,-86,-8,-80]),'#dca182',[-8,-54,20,-78,-.55,.4]);
    fill(P([-12,-72],[-10,-98,10,-97],[25,-94,23,-73],[14,-84,2,-82],[-6,-80,-12,-72]),'#33223c',[-10,-76,18,-98,-.2,.32]);
    line(open([3,-68],[6,-65.5,9,-68]),INK,1.8);line(open([15,-68],[17,-65.5,20,-68]),INK,1.8);fill(oval(4,-61,3.6,2.4),'#d07f68');
    p.a.restore();p.b.restore();
    line(open([-12,-45],[2,-38,15,-45]),C.cream,11,[-14,-40,16,-50,-.5,.3]);
    if(has){plant(p,-66,8,0,.8,0);pot(p,-66,8,.8)}
    if(has){line(open([-14,-36],[-42,-20,-40,12],[-46,26,-60,30]),C.rust,13,[-46,24,-18,-34,-.7,.35]);fill(oval(-66,31,7,6),'#d79a7a',[-70,36,-62,26,-.4,.3])}else{fill(oval(-31,21,5.5,7),'#d79a7a',[-34,26,-28,16,-.4,.3]);line(open([-14,-36],[-31,-20,-30,13]),C.rust,13,[-34,14,-16,-34,-.7,.35])}
    const w=lerp(11,146,op),h=lerp(128,104,op),ty=-190-h*.4,by=-190+h*.6,N=6;
    for(let i=0;i<N;i++){const a=UX-w+w*2*i/N,b=UX-w+w*2*(i+1)/N,B=q=>UX+(q-UX)*.86;fill(P([UX,ty],[B(a),lerp(ty,by,.16),a,by],[(a+b)/2,by-13*op,b,by],[B(b),lerp(ty,by,.16),UX,ty]),i%2?C.cream:C.ochre,[UX-w*.8,by,UX+w*.5,ty,-.8,.4])}
    line(open([UX,ty],[UX,ty-13]),INK,4.5);
  });
  x.save();x.translate(X,Y);x.scale(1.6,1.6);x.rotate(tilt);stamp(spr);x.restore();
}
const FLAG=[...'LONG DROP'].map((c,i)=>c==' '?null:bake(-60,-6,120,180,1.5,({a,fill})=>{const k=[C.cream,C.blush,C.ochre,C.cream][i%4];fill(P([-50,0],[0,7,50,0],[47,150],[18,158,0,151],[-20,144,-46,154]),k,[-30,170,40,0,-.55,.35]);a.fillStyle=INK;a.font='500 92px "Futura","Avenir Next",sans-serif';a.textAlign='center';a.textBaseline='middle';a.fillText(c,0,82)}));

function draw(t){
  const Y=cy(t),sy=kf(t,[[0,760],[1,760],[2.5,620],[3,980],[4.5,900],[6,700],[7,1460]]),lit=pr(t,7.7,8.6,lin),X=kf(t,[[0,300],[.75,300],[1.2,540],[2.5,540],[3.1,575],[3.9,440],[4.5,540],[7,440]]),z=kf(t,[[0,1.45],[1,1.45],[2,1.2],[2.5,1.2],[2.7,1.3],[4.4,1.3],[5,1.2],[7,1.25],[7.4,1.25],[8.3,1.7]]);
  shot(kf(t,[[0,372],[1,400],[1.4,540],[7.4,540],[8.3,600]]),kf(t,[[0,900],[1,900],[2,960],[7.4,1100],[8.3,1230]]),z);
  stamp(SKY,0,-300-Y*.3);
  LAY.forEach((L,k)=>{
    const base=Y*L.f,i0=Math.floor((base-sy)/BH)-1;
    for(const s of[0,1])for(let i=i0;i<i0+9;i++){
      if(k==2&&i<0&&s==1||i*BH<-900)continue;const o=block(i,k,s),yy=i*BH-base+sy;if(yy>H||yy<-BH-20)continue;
      x.save();if(s){x.translate(W,0);x.scale(-1,1)}stamp(o.spr,0,yy);for(const [wx,wy,hh] of o.gw)if(hh<.2||hh<lit)x.drawImage(LAMP.c,wx,yy+wy,30*o.m,51.5);x.restore();
    }});
  for(const by of[1500,2950,3420,4300,5300,6200]){
    const yy=by-Y+sy;if(yy<-300||yy>H+100)continue;const sag=u=>yy+46*4*u*(1-u);
    x.strokeStyle=INK;x.lineWidth=5;x.beginPath();for(let i=0;i<=24;i++)x.lineTo(-20+i/24*(W+40),sag(i/24));x.stroke();
    for(let i=0;i<7;i++){const u=(110+i*146+hash(i,by)*26)/(W+40);x.save();x.translate(-20+u*(W+40),sag(u)-2);x.rotate(Math.sin(t*3.2+i*1.3)*.07+(.5-u)*.1);stamp(CLOTH[(i*3+by/10|0)%18]);x.fillStyle=INK;x.fillRect(-24,-9,5,17);x.fillRect(19,-9,5,17);x.restore()}}
  const fy=FLOOR-Y+sy;if(fy<H+20)stamp(GROUND,0,fy);
  if(t>7.5){const b=pr(t,7.5,7.8,outC);x.save();x.beginPath();x.moveTo(430,0);x.lineTo(650,0);x.lineTo(lerp(650,900,b),fy*b);x.lineTo(lerp(430,200,b),fy*b);x.closePath();x.clip();x.globalAlpha=b;x.fillStyle='#4d4674';x.fillRect(180,0,740,fy);x.globalAlpha=1;stamp(BEAM);x.restore();if(b>.6){x.globalAlpha=(b-.6)/.4;stamp(POOL,550,fy+6);x.globalAlpha=1}}
  if(t<1.15)stamp(LEDGE,0,141-Y+sy);
  const v=(cy(t+.02)-cy(t-.02))/.04;
  if(v>1500)for(let i=0;i<14;i++){const X=250+hash(i,1)*580,yy=((hash(i,2)*2400-t*v*.7)%2400+2400)%2400-240,l=v*.075;poly(x,[[X,yy],[X+2.5,yy+l*.6],[X,yy+l],[X-2.5,yy+l*.6]],i%2?'rgba(243,230,207,.6)':'rgba(230,179,160,.6)')}
  const op=t<2.5?0:t<4.5?pr(t,2.5,2.66,back):t<6?1-pr(t,4.5,4.6):t<7.1?pr(t,6,6.16,back):1-pr(t,7.1,7.25);
  const hop=t<1.2?-90*Math.sin(clamp((t-.75)/.45)*Math.PI):t>8.45?-9*Math.abs(Math.sin((t-8.45)*4)):0,sq=t>7&&t<7.2?14*Math.sin((t-7)/.2*Math.PI):0;
  if(t>7.25){const g=pr(t,7.5,8.4,outC);stamp(bake(-220,-720,460,750,1.7,p=>{plant(p,0,-62,g,1.3,-14+Math.sin(t*2.4)*10);pot(p,0,-66,1.3)}),760,fy)}
  courier(X,sy+hop+sq,op,t>2.5&&t<4.5?Math.sin((t-2.5)*3.6)*.2:v>1500?Math.sin(t*20)*.03:0,t<=7.25,v,t);
  x.setTransform(1,0,0,1,0,0);
  if(t>7.95){const y=lerp(-260,262,pr(t,7.95,8.25,back)),sag=u=>y+30*4*u*(1-u);x.strokeStyle=INK;x.lineWidth=6;x.beginPath();for(let i=0;i<=24;i++)x.lineTo(i/24*W,sag(i/24));x.stroke();
    FLAG.forEach((f,i)=>{if(!f)return;const X=76+i*116;x.save();x.translate(X,sag(X/W)-2);x.rotate(Math.sin(t*3+i)*.035+(.5-X/W)*.08);stamp(f);x.fillStyle=INK;x.fillRect(-32,-10,6,20);x.fillRect(26,-10,6,20);x.restore()})}
}
