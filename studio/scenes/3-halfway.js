const WARP=[[0,0.65],[0.15,0.8],[2.7,4.2],[2.9,4.5],[3.4,5],[3.6,5.2],[4.3,5.9],[4.9,6.5],[6.2,7.49],[6.22,7.5],[7.1,8],[9,9.6]];
const DUR=9,CRF=24,U=8,WH=6900,LH=400;
const NT=Float32Array.from({length:65536},(_,i)=>hash(i%256+.5,(i>>8)+11));
function vn(a,b){let i=Math.floor(a),j=Math.floor(b);let p=a-i,q=b-j;p=p*p*(3-2*p);q=q*q*(3-2*q);i&=255;j&=255;const k=(j<<8),l=((j+1)&255)<<8,m=(i+1)&255,A=NT[k+i],C=NT[l+i];return A+(NT[k+m]-A)*p+(C+(NT[l+m]-C)*p-A-(NT[k+m]-A)*p)*q}
const fbm=(a,b)=>vn(a,b)*.5+vn(a*2.1+7,b*2.1+3)*.27+vn(a*4.3+1,b*4.3+9)*.15+vn(a*8.7+5,b*8.7+2)*.08;
const lut=cs=>{const h=cs.map(hex),o=new Float32Array(768);for(let i=0;i<256;i++){const f=i/255*(h.length-1),k=Math.min(h.length-2,f|0);for(let c=0;c<3;c++)o[i*3+c]=lerp(h[k][c],h[k+1][c],f-k)}return o};
const MAL=lut(['#032a22','#064536','#0c6b4f','#178a64','#3fae83','#8fd8b3']),RHO=lut(['#7d1f39','#b53a57','#d9647b','#ee97a0','#f9cfca','#fff3ea']),ROSE=lut(['#a95f72','#cf8c9b','#e9b3ba','#f7d3d3','#fff0ec']),MAR=lut(['#6f7684','#a8acb6','#dcdbdc','#f1eeea','#fbf9f5']),JADE=lut(['#1f5a49','#3b8468','#6bb08c','#a4d6b4','#dff3dd']),AME=lut(['#160a2b','#2b1550','#4b2a82','#7a52b8','#b99be6']);
let R_=0,G_=0,B_=0,H_=0;
const pick=(L,t)=>{const k=(t<0?0:t>1?255:t*255|0)*3;R_=L[k];G_=L[k+1];B_=L[k+2]};
function ringDist(X,Y,s,st){const a=X/s,b=Y*st/s,i=Math.floor(a),j=Math.floor(b);let m=9;for(let p=-1;p<2;p++)for(let q=-1;q<2;q++){const u=i+p,v=j+q,dx=u+NT[((v&255)<<8)+(u&255)]-a,dy=v+NT[(((v+71)&255)<<8)+((u+37)&255)]-b,d=dx*dx+dy*dy;if(d<m)m=d}return Math.sqrt(m)*s}
const tone=f=>{const v=vn(f*.085,3.3)*.62+vn(f*.27,9.1)*.38;return smooth(clamp((v-.22)/.56))};
// Each stone returns its color in R_, G_, B_ and its surface height in H_
const STONE={
  mal(X,Y){const f=ringDist(X+60*fbm(X*.006,Y*.006),Y+90*fbm(Y*.007,X*.007),250,1.1)+26*vn(X*.03,Y*.03),t=tone(f);pick(MAL,t*.92+.10*(vn(X*.4,Y*.4)-.5));H_=t*.9},
  rho(X,Y){const f=ringDist(X+70*fbm(X*.005,Y*.006),Y+80*fbm(Y*.006,X*.004),380,2.1)+20*vn(X*.035,Y*.035)+Y*.25,t=tone(f*1.15);pick(RHO,t+.10*(vn(X*.35,Y*.35)-.5));H_=t*.7},
  rose(X,Y){const c=fbm(X*.006,Y*.008),d=fbm(X*.02+c*4,Y*.02),r=Math.abs(vn(X*.011+d*1.6,Y*.017)-.5),q=Math.abs(vn(X*.019+9,Y*.012+d*1.3)-.5);pick(ROSE,.12+c*.72+(d-.5)*.7+.42*Math.exp(-r*r*2600)+.24*Math.exp(-q*q*5200));H_=c*2+d},
  mar(X,Y){const w=fbm(X*.005,Y*.005)*5,r=Math.abs(fbm(X*.004+w*.45,Y*.007+w*.3)-.48),q=Math.abs(vn(X*.015+w,Y*.02-w)-.5);pick(MAR,.94-.62*Math.exp(-r*26)-.30*Math.exp(-q*42)+.12*(fbm(X*.03,Y*.03)-.5));const g=Math.exp(-r*r*50000);R_=lerp(R_,196,g*.65);G_=lerp(G_,142,g*.65);B_=lerp(B_,70,g*.65);H_=r},
  jade(X,Y){const c=fbm(X*.007,Y*.012+3),d=fbm(X*.03,Y*.05);pick(JADE,.02+c*.85+(d-.5)*.55);H_=c+d},
  ame(X,Y){const c=fbm(X*.01,Y*.012);pick(AME,c*.42);H_=c*3+fbm(X*.05,Y*.05)}
};
const ORDER=['jade','rose','mal','ame','mar','rho','bis','jade','rose','mal','mar','ame','rose','mal','rho','ame','mar','mal'];
const edgeY=(i,X)=>i*LH+(i?Math.sin(X*.0088+i*2)*34+Math.sin(X*.021+i*5)*9:Math.sin(X*.0062)*16)+(vn(X*.04,i*7.7)-.5)*14;
function paint(c,w,h,f){
  const im=c.createImageData(w,h),d=im.data,hh=new Float32Array(w*h);
  for(let y=0,k=0;y<h;y++)for(let X=0;X<w;X++,k++){const a=f(X,y),o=k*4;hh[k]=H_;d[o]=R_;d[o+1]=G_;d[o+2]=B_;d[o+3]=a}
  for(let y=1,k;y<h-1;y++)for(let X=1;X<w-1;X++){k=y*w+X;const o=k*4;if(!d[o+3])continue;const s=clamp(((hh[k-1]-hh[k+1])*.6+(hh[k-w]-hh[k+w])*.8)*1.1,-.35,.35),l=1+s,gl=s>.08?(s-.08)*170:0;d[o]=d[o]*l+gl;d[o+1]=d[o+1]*l+gl;d[o+2]=d[o+2]*l+gl}
  c.putImageData(im,0,0);
}
// A six-sided quartz point, growing from its base along an angle
function crystal(c,X,Y,L,w,a,[lo,mid,hi],k=1){
  c.save();c.translate(X,Y);c.rotate(a);c.globalAlpha=1;const tip=w*1.15,b=-L+tip,e=w*.18,face=(p,q,col0,col1,top)=>{const g=c.createLinearGradient(0,0,0,-L);g.addColorStop(0,col0);g.addColorStop(1,col1);poly(c,[[p,6],[q,6],[q*(top?1:1),b],[e,-L],[p,b]],g)};
  face(-w,w,mix(mid,'#000000',.35),mid);
  const m1=-w*.42,m2=w*.36,F=[[-w,m1,mix(mid,hi,.55),hi],[m1,m2,mix(lo,mid,.7),mix(mid,hi,.45)],[m2,w,lo,mix(lo,mid,.75)]];
  for(const [p,q,c0,c1] of F){const g=c.createLinearGradient(0,0,0,-L);g.addColorStop(0,mix(c0,'#efe6f6',.28));g.addColorStop(.3,c0);g.addColorStop(1,c1);poly(c,[[p,6],[q,6],[q,b+Math.abs(q)*.22],[e,-L],[p,b+Math.abs(p)*.22]],g)}
  c.lineJoin='round';c.strokeStyle='rgba(255,246,255,.62)';c.lineWidth=Math.max(1,w*.05);c.beginPath();c.moveTo(m1,2);c.lineTo(m1,b+w*.1);c.lineTo(e,-L);c.lineTo(m2,b+w*.08);c.stroke();
  c.strokeStyle='rgba(255,246,255,.30)';c.beginPath();c.moveTo(-w,0);c.lineTo(-w,b+w*.22);c.lineTo(e,-L);c.stroke();
  const g=c.createLinearGradient(-w,0,m1,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,`rgba(255,255,255,${.36*k})`);g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(-w*.92,b*.9,w*.42,-b*.62);
  for(let i=0;i<4;i++){c.strokeStyle='rgba(255,240,255,.16)';c.lineWidth=1;const y=b*(.2+.17*i);c.beginPath();c.moveTo(m1,y);c.lineTo(m2,y-w*.2);c.stroke()}c.restore()}
const AMS=[['#2a1056','#6d3fb0','#d9bcff'],['#3a1668','#8a55c8','#ecd6ff'],['#231049','#5a35a0','#b99bf0']],RQS=[['#8a3f58','#d98aa0','#ffe0e2'],['#9c4a5e','#e9a4b0','#fff0ec']];
function cave(c,i){
  const y0=i*LH,cy=X=>y0+LH*.5+Math.sin(X*.007+i)*18;c.save();c.beginPath();for(let X=-10;X<=W+10;X+=10)c.lineTo(X,cy(X)-104-26*vn(X*.013,i));for(let X=W+10;X>=-10;X-=10)c.lineTo(X,cy(X)+104+26*vn(X*.013,i+40));c.closePath();
  const g=c.createLinearGradient(0,y0+70,0,y0+LH-60);g.addColorStop(0,'#0a0416');g.addColorStop(.5,'#2a1258');g.addColorStop(1,'#0b0418');c.fillStyle=g;c.fill();c.restore();
  for(let L=0;L<3;L++)for(let k=0;k<30;k++){const X=(k+hash(k,L+i))*W/29-20,up=hash(k,L*3+i+1)>.5,s=.5+L*.28,len=(50+95*hash(k,i+L*5+2))*s,w=(11+15*hash(k,i+L+3))*s,Y=cy(X)+(up?-1:1)*(118-L*2),a=(up?Math.PI:0)+(hash(k,i+L+9)-.5)*.9;crystal(c,X,Y,len,w,a,L==0?['#12072a','#33185f','#5c3a98']:AMS[k%3])}
}
function bismuth(c,i){
  const y0=i*LH;const film=(t,l)=>{const v=[0,.33,.62].map(p=>Math.round(clamp(l*([.58,.50,.62][p*3|0]+.24*Math.cos(TAU*(t+p))))*235));return`rgb(${v})`};
  c.save();c.beginPath();for(let X=0;X<=W;X+=8)c.lineTo(X,edgeY(i,X)+6);for(let X=W;X>=0;X-=8)c.lineTo(X,edgeY(i+1,X)-6);c.clip();c.fillStyle='#1c1a2c';c.fillRect(0,y0-60,W,LH+120);
  for(let k=0;k<46;k++){const X=hash(k,51)*W,Y=y0+hash(k,52)*LH,s=60+110*hash(k,53)*(k<30?1:.7),n=7,ro=(hash(k,54)-.5)*.7,ph=hash(k,55);c.save();c.translate(X,Y);c.rotate(ro);c.transform(1,.12,-.18,.9,0,0);
    c.fillStyle='rgba(8,5,20,.55)';c.fillRect(-s+9,-s+13,s*2,s*2);
    for(let q=0;q<n;q++){const r=s*(1-q/n*.92),ox=q*s*.030,oy=q*s*.045,t=ph+q*.115;const g=c.createLinearGradient(-r,-r,r,r);g.addColorStop(0,film(t,1));g.addColorStop(.5,film(t+.16,.82));g.addColorStop(1,film(t+.34,.62));c.fillStyle=g;c.fillRect(ox-r,oy-r,2*r,2*r);
      const e=Math.max(2,s*.028);c.fillStyle='rgba(255,255,255,.55)';c.fillRect(ox-r,oy-r,2*r,e*.6);c.fillRect(ox-r,oy-r,e*.6,2*r);c.fillStyle='rgba(10,5,30,.5)';c.fillRect(ox-r,oy+r-e,2*r,e);c.fillRect(ox+r-e,oy-r,e,2*r)}c.restore()}
  c.restore();
}
function geode(size,z,inner,glowR){
  const s=small(size*2,size*2);
  paint(s,size*2,size*2,(X,Y)=>{const dx=X-size,dy=Y-size,r=Math.hypot(dx,dy)/size,an=Math.atan2(dy,dx),n=fbm(dx*.006+40,dy*.006+40)-.5,q=r+n*.10*Math.min(1,r*2)*(r>.93?0:1),out=.965+.03*vn(an*9+20,5)+.012*vn(an*40+90,8);
    if(r>out)return 0;const f=q*size*1.25;
    if(q>z[0]){const t=tone(f*1.3);pick(MAL,t);H_=t}else if(q>z[1])STONE.rose(X*1.3,Y*1.3);else if(q>z[2]){const t=tone(f*1.15+60);pick(RHO,t);H_=t*.8}else if(q>z[3]){const t=tone(f*1.9+20);pick(MAR,.35+.65*t);H_=t}else{STONE.ame(X*2,Y*2)}
    for(const e of z){const d=(q-e)*size;if(d>-3&&d<4){R_=lerp(R_,232,.7);G_=lerp(G_,186,.7);B_=lerp(B_,110,.7);H_+=.5}}
    const e=(out-r)*size;if(e<16){const k=.45+.55*e/16;R_*=k;G_*=k;B_*=k}return 255});
  let g=s.createRadialGradient(size,size,0,size,size,size*inner*1.06);g.addColorStop(0,'#ffe2a6');g.addColorStop(.3,'#f7a765');g.addColorStop(.75,'#8a3a78');g.addColorStop(1,'#1c0a38');disc(s,size,size,size*inner*1.03,g);
  for(let L=0;L<3;L++){const n=[52,44,36][L];for(let k=0;k<n;k++){const a=(k+hash(k,L+80))/n*TAU,r=size*inner*(1.06+.02*L),len=size*inner*(.20+.24*hash(k,L+81))*(1.15-L*.16),w=size*inner*(.030+.030*hash(k,L+82))*(1.2-L*.05);crystal(s,size+Math.cos(a)*r,size+Math.sin(a)*r,len,w,a-Math.PI/2+(hash(k,L+83)-.5)*.5,L==1&&k%4==0?RQS[k%2]:AMS[(k+L)%3])}}
  s.globalCompositeOperation='lighter';g=s.createRadialGradient(size,size,0,size,size,size*glowR);g.addColorStop(0,'rgba(255,196,130,.34)');g.addColorStop(.45,'rgba(255,140,110,.16)');g.addColorStop(1,'rgba(255,120,120,0)');s.fillStyle=g;s.fillRect(0,0,size*2,size*2);s.globalCompositeOperation='source-over';return s.canvas}
const ROCK=(()=>{const c=small(W,WH),E=new Float32Array(20);
  paint(c,W,WH,(X,Y)=>{let i=Math.max(0,Math.floor(Y/LH));const a=edgeY(i,X);if(Y<a)i--;else if(Y>=edgeY(i+1,X))i++;if(i<0)return 0;const k=ORDER[Math.min(i,ORDER.length-1)];(STONE[k]||STONE.ame)(X,Y+i*911);
    const u=Y-edgeY(i,X),d=edgeY(i+1,X)-Y;if(u<5){R_=lerp(R_,240,.62);G_=lerp(G_,200,.62);B_=lerp(B_,132,.62);H_+=.6}else{const m=.55+.45*Math.min(1,(u-5)/34);R_*=m;G_*=m;B_*=m}if(d<4){R_*=.5;G_*=.5;B_*=.5}return 255});
  ORDER.forEach((k,i)=>{if(k=='ame')cave(c,i);if(k=='bis')bismuth(c,i)});
  c.globalCompositeOperation='source-atop';for(let k=0;k<22;k++){c.save();c.translate(W/2,k*330);c.rotate(-.5);const w=60+130*hash(k,61),g=c.createLinearGradient(0,-w,0,w);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,`rgba(255,250,245,${.07+.08*hash(k,62)})`);g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(-1200,-w,2400,2*w);c.restore()}
  return c.canvas})();
const VIEW=(()=>{const w=W,h=1400,c=small(w,h),im=small(w,h);
  paint(c,w,h,(X,Y)=>{const v=Y/h,f=fbm(X*.0022,Y*.0036)*1.5+v*.9+X*.0002;H_=0;const s=[0,.12,.27].map(p=>.5+.5*Math.cos(TAU*(f*.8+p)));R_=lerp(130+90*s[0],255,v*.55);G_=lerp(120+75*s[1],214,v*.5);B_=lerp(168+70*s[2],206,v*.4);return 255});
  const moon=(X,Y,r)=>{let g=c.createRadialGradient(X-r*.4,Y-r*.4,r*.1,X,Y,r);g.addColorStop(0,'#fffaf2');g.addColorStop(.6,'#f2cfd2');g.addColorStop(1,'#a9789c');disc(c,X,Y,r,g)};moon(780,300,120);c.save();c.translate(780,300);c.rotate(-.32);c.lineWidth=13;for(const [k,col] of[[1.62,'rgba(255,240,225,.85)'],[1.85,'rgba(240,190,200,.6)']]){c.strokeStyle=col;c.beginPath();c.ellipse(0,0,120*k,120*k*.24,0,-.25,Math.PI+.25);c.stroke()}c.restore();
  const rd=[['rho',560,.30,.62],['rose',760,.20,.36],['mal',960,.10,.12]];rd.forEach(([k,base,hz,fade],L)=>{const top=X=>{const u=Math.abs(X/w-.5)*2;return base-360*Math.pow(u,1.5+L*.5)*(1-L*.12)+120*(fbm(X*.006+L*30,L*9+2)-.5)*2+44*Math.abs(vn(X*.02+L*7,3)-.5)*2};
    paint(im,w,h,(X,Y)=>{const t=top(X);if(Y<t)return 0;const cl=fbm(X*.012+L*20,Y*.0022),r=Math.abs(cl-.5)*2,kk=['rose','mar','rho','jade','mal'][Math.floor((Y+70*fbm(X*.004,L)+L*90)/82)%5];STONE[(Y-t)%400<0?k:kk](X*1.4,Y*1.4+L*500);const s=(.62+.75*cl)*(.75+.5*Math.exp(-(Y-t)/50));H_=cl*9+H_*.4;R_=lerp(R_*s,238,fade);G_=lerp(G_*s,196,fade);B_=lerp(B_*s,206,fade);return 255});c.drawImage(im.canvas,0,0)});
  return c.canvas})();
const CORE=geode(520,[.86,.76,.68,.62],.60,.9),GLOBE=geode(540,[.80,.66,.50,.42],.40,.62);
const metal=(X0,X1,cs)=>{const g=x.createLinearGradient(X0,0,X1,0);[[0,.12],[.10,.42],[.24,.95],[.36,.62],[.62,.36],[.86,.14],[.95,.32],[1,.10]].forEach(([p,v])=>g.addColorStop(p,mix(cs[0],cs[v>.6?2:1],v>.6?(v-.3)/.7:v/.62)));return g};
const COP=['#2a0f0a','#c8713c','#ffe6c0'],TEAL=['#04211f','#2fa398','#d8fff4'],BRASS=['#2b1a08','#c99a45','#fff1c4'],STEEL=['#14151d','#8f94a6','#ffffff'];
function drill(X,Y,dir,spin,cs,lamp){
  x.save();x.translate(X,Y);x.scale(1,dir);
  const lit=dir;for(const s of[-1,1]){x.fillStyle=metal(s*122-22,s*122+22,STEEL);rr(x,s*122-17,-262,34,150,14);x.fill();x.fillStyle=metal(s*122-22,s*122+22,BRASS);rr(x,s*122-21,-214,42,16,5);x.fill();rr(x,s*122-21,-150,42,16,5);x.fill()}
  x.fillStyle=metal(-112,112,cs);x.beginPath();x.moveTo(-112,-30);x.lineTo(-112,-268);x.quadraticCurveTo(-108,-330,-62,-342);x.lineTo(62,-342);x.quadraticCurveTo(108,-330,112,-268);x.lineTo(112,-30);x.closePath();x.fill();
  x.fillStyle=metal(-60,60,BRASS);rr(x,-46,-372,92,34,10);x.fill();
  for(const y of[-290,-66,-34]){x.fillStyle='rgba(20,6,10,.45)';x.fillRect(-116,y+18,232,7);x.fillStyle=metal(-118,118,BRASS);rr(x,-118,y,236,20,6);x.fill()}
  for(const y of[-280,-56])for(let i=0;i<7;i++){const a=(i-3)/3.4,xx=Math.sin(a*1.35)*112;const g=x.createRadialGradient(xx-2,y-2,.5,xx,y,6);g.addColorStop(0,'#fff6d8');g.addColorStop(1,'#6a4215');x.fillStyle=g;x.beginPath();x.ellipse(xx,y,6*Math.cos(a*1.3)+.6,6,0,0,TAU);x.fill()}
  x.strokeStyle='rgba(20,6,10,.28)';x.lineWidth=2;for(const s of[-62,62]){x.beginPath();x.moveTo(s,-266);x.lineTo(s,-68);x.stroke()}
  x.fillStyle=metal(-70,70,BRASS);x.beginPath();x.arc(0,-170,70,0,TAU);x.fill();x.fillStyle='#1c0d08';x.beginPath();x.arc(0,-170,56,0,TAU);x.fill();
  let g=x.createRadialGradient(-12,-182,3,0,-170,54);(lamp?[['#ffffff',0],['#fff2c0',.35],['#ffb750',.8],['#a8551c',1]]:[['#39404f',0],['#171a26',.6],['#07080e',1]]).forEach(([c,p])=>g.addColorStop(p,c));disc(x,0,-170,52,g);
  x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=5;x.lineCap='round';x.beginPath();x.arc(0,-170,42,3.5,4.5);x.stroke();
  const cw=y=>112*(1-(y+14)/214)**.82+3;x.fillStyle=metal(-112,112,STEEL);x.beginPath();x.moveTo(-116,-14);for(let y=-14;y<=198;y+=6)x.lineTo(cw(y),y);x.lineTo(0,204);for(let y=198;y>=-14;y-=6)x.lineTo(-cw(y),y);x.fill();
  x.save();x.clip();for(let k=0;k<3;k++)for(const [col,w,o] of[['rgba(8,8,18,.75)',17,0],['rgba(255,255,255,.75)',5,-11],['rgba(255,214,150,.30)',4,10]]){x.strokeStyle=col;x.beginPath();let on=0;for(let y=-24;y<=204;y+=4){const a=y*.052+spin+k*TAU/3,v=Math.cos(a)>-.08;const r=y<-14?112:cw(y);x.lineWidth=w*(.3+.7*r/112);if(v){on?x.lineTo(Math.sin(a)*r,y+o):x.moveTo(Math.sin(a)*r,y+o);on=1}else on=0}x.stroke()}x.restore();
  x.restore()}
const add=(X,Y,r,col,a)=>{if(a<=0)return;x.globalCompositeOperation='lighter';const g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(.4,`rgba(${col},${a*.35})`);g.addColorStop(1,`rgba(${col},0)`);x.fillStyle=g;x.fillRect(X-r,Y-r,2*r,2*r);x.globalCompositeOperation='source-over'};
const dk=small(W/4,H/4);
function light(amb,ls){dk.globalCompositeOperation='source-over';dk.fillStyle=amb;dk.fillRect(0,0,W/4,H/4);dk.globalCompositeOperation='lighter';for(const [X,Y,r,c,a] of ls){if(a<=0)continue;const g=dk.createRadialGradient(X/4,Y/4,0,X/4,Y/4,r/4);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(.35,`rgba(${c},${a*.62})`);g.addColorStop(1,`rgba(${c},0)`);dk.fillStyle=g;dk.fillRect(0,0,W/4,H/4)}x.globalCompositeOperation='multiply';x.imageSmoothingEnabled=true;x.drawImage(dk.canvas,0,0,W,H);x.globalCompositeOperation='source-over'}
const TL=small(W,H);
function tunnel(y0,y1,top,up,dn){
  if(y1<=y0)return;const c=TL;c.globalCompositeOperation='source-over';c.clearRect(0,0,W,H);c.beginPath();const e=(y,s)=>s*(141+7*vn((y-top)*.05,s+4)+3*vn((y-top)*.2,s+8));for(let y=y0;y<=y1;y+=8)c.lineTo(536+e(y,1),y);for(let y=y1;y>=y0;y-=8)c.lineTo(536+e(y,-1),y);c.closePath();c.fillStyle='#000';c.fill();for(const [on,y,d] of[[up,y0,-1],[dn,y1,1]])if(on)poly(c,[[400,y-d],[676,y-d],[640,y+d*70],[536,y+d*214],[432,y+d*70]],'#000');c.globalCompositeOperation='source-in';c.save();c.translate(536,0);c.scale(.8,1);c.drawImage(ROCK,-536,top);c.restore();
  c.globalCompositeOperation='source-atop';const g=c.createLinearGradient(390,0,682,0);g.addColorStop(0,'rgba(8,3,14,.94)');g.addColorStop(.2,'rgba(12,5,20,.74)');g.addColorStop(.62,'rgba(12,5,20,.52)');g.addColorStop(.9,'rgba(14,6,20,.62)');g.addColorStop(1,'rgba(255,226,190,.35)');c.fillStyle=g;c.fillRect(380,0,320,H);
  for(let y=Math.floor((y0-top)/46)*46;y<y1-top;y+=46){c.strokeStyle='rgba(0,0,0,.38)';c.lineWidth=9;c.beginPath();c.ellipse(536,y+top-18,146,30,0,0,Math.PI);c.stroke();c.strokeStyle='rgba(255,235,215,.17)';c.lineWidth=3;c.beginPath();c.ellipse(536,y+top-11,146,30,0,0,Math.PI);c.stroke()}
  x.drawImage(c.canvas,0,0)}
const GEM=['#ee97a0','#3fae83','#b99be6','#fff3ea','#f0b45c','#8fd8b3'];
const chip=(X,Y,r,a,c)=>{x.save();x.translate(X,Y);x.rotate(a);poly(x,[[-r,0],[-r*.2,-r],[r,-r*.3],[r*.5,r*.8],[-r*.5,r*.7]],mix(c,'#1a0a20',.35));poly(x,[[-r,0],[-r*.2,-r],[r*.1,0]],mix(c,'#ffffff',.55));poly(x,[[-r*.2,-r],[r,-r*.3],[r*.1,0]],c);x.restore()};
const WORD=(()=>{const c=small(1000,260);c.font='900 300px "Avenir Next","Arial Black",sans-serif';c.textBaseline='alphabetic';const m=c.measureText('HALFWAY').width,k=930/m;const bake=(kind,off)=>{const t=small(1000,260);paint(t,1000,260,(X,Y)=>{STONE[kind](X*1.15+off,Y*1.15+off);return 255});t.globalCompositeOperation='destination-in';t.translate(500,226);t.scale(k,1);t.font=c.font;t.textAlign='center';t.fillText('HALFWAY',0,0);return t.canvas},edge=small(1000,260);edge.translate(500,226);edge.scale(k,1);edge.font=c.font;edge.textAlign='center';edge.lineJoin='round';edge.strokeStyle='#ffffff';edge.lineWidth=7;edge.strokeText('HALFWAY',0,0);edge.setTransform(1,0,0,1,0,0);edge.globalCompositeOperation='source-in';const g=edge.createLinearGradient(0,0,0,240);['#fff1c4','#c9923f','#fbe3a4','#8a5a1e'].forEach((q,i)=>g.addColorStop(i/3,q));edge.fillStyle=g;edge.fillRect(0,0,1000,260);return{a:bake('rose',300),b:bake('mal',900),edge:edge.canvas}})();
function draw(t){
  x.save();x.globalAlpha=1;x.imageSmoothingEnabled=true;
  if(t<7.5){
    const D=kf(t,[[0,-20],[.8,-20],[4.2,620,p=>p*p*(2-p)],[6.4,620]]),sy=kf(t,[[0,140],[1.2,96],[4.2,96],[5.4,78]])*U,cut=t>.8&&t<4.2,jit=cut?Math.sin(t*92)*4:0,top=sy-D*U;
    const z=kf(t,[[6.3,1],[6.62,1.42,outC],[7.5,1.52,lin]]);x.translate(540,lerp(960,872+88/z,clamp((z-1)*2.4)));x.scale(z,z);x.translate(-540,-lerp(960,872,clamp((z-1)*2.4)));
    if(top>0)x.drawImage(VIEW,0,top-1290+Math.max(0,(1280-top)*.35));
    x.drawImage(ROCK,0,top);tunnel(Math.max(-60,top),sy-14,top,0,1);
    const oy=kf(t,[[0,290],[5.2,270],[6,sy/U+104],[6.4,sy/U+62,outC]])*U,cy=872,op=t>5.88?pr(t,5.88,6.2,outC):0,near=pr(t,5,5.9),dp=clamp(D/160);
    if(op>0){x.save();x.beginPath();for(let i=0;i<=40;i++){const a=i/40*TAU,r=op*(500+36*(hash(i%40,5)-.5)*(2-op));x.lineTo(536+Math.cos(a)*r,cy+Math.sin(a)*r)}x.clip();x.drawImage(CORE,16,cy-520);const g=x.createRadialGradient(536,cy,op*400,536,cy,op*512);g.addColorStop(0,'rgba(10,3,20,0)');g.addColorStop(1,'rgba(10,3,20,.55)');x.fillStyle=g;x.fillRect(0,cy-540,W,1080);x.restore()}
    if(t>5.2&&oy<H+260)tunnel(oy+14,H+80,top,op<=0,0);
    const on1=t<4.2||(t>6.5&&t<6.8)||t>7.1,on2=(t>6.85&&t<7.05)||t>7.25;
    const am=Math.round(lerp(255,op?165:108,dp));light(`rgb(${am},${Math.round(am*lerp(1,.9,dp))},${Math.round(am*lerp(1,.98,dp))})`,[[536,sy+110,720,'255,224,184',dp*(cut?.9:.62)],[536,sy-170,330,'255,190,120',on1?dp*.5:0],[536,op?cy:oy-200,480+420*near,'255,190,130',near*.95],[536,oy+170,360,'150,255,235',on2?.45:0]]);
    for(const p of[4.5,4.75,5])if(t>=p&&t<p+.55){const k=(t-p)/.55;x.globalCompositeOperation='lighter';for(const [w,a] of[[54,.10],[24,.20],[7,.75]]){x.strokeStyle=`rgba(150,255,226,${a*(1-k)**1.4})`;x.lineWidth=w;x.lineCap='round';x.beginPath();x.arc(536,sy+1100,120+k*780,-2.2,-.94);x.stroke()}x.globalCompositeOperation='source-over'}
    if(t>5.2)drill(536,oy,-1,t<6.4?t*22:6.4*22,TEAL,on2);
    drill(536+jit,sy,1,cut?t*22:0,COP,on1);
    add(536,sy-170,300,'255,190,100',on1?.42:0);add(536,oy+170,300,'255,200,120',on2&&t>5.2?.42:0);
    if(cut){add(536,sy+150,260,'255,170,90',.55+.15*Math.sin(t*70));for(let i=0;i<54;i++){const a=(t*2.6+hash(i))%1,s=i%2?1:-1,X=536+s*(40+a*(150+190*hash(i,2))),Y=sy+(60+110*hash(i,4))-a*(220+150*hash(i,3))+a*a*330;if(i%3)chip(X,Y,(4+11*hash(i,6))*(1-a*.5),t*9+i,GEM[i%6]);else{x.globalCompositeOperation='lighter';x.strokeStyle=`rgba(255,220,150,${1-a})`;x.lineWidth=3;x.lineCap='round';x.beginPath();x.moveTo(X,Y);x.lineTo(X-s*22,Y+16);x.stroke();x.globalCompositeOperation='source-over'}}}
    if(t>5&&op<1)add(536,op?cy:Math.min(oy-200,H),200+480*near,'255,200,140',near*.8*(1-op));
    if(t>5.88&&t<7.2){const a=t-5.88;add(536,cy,900,'255,226,180',Math.max(0,.75-a*1.9));for(let i=0;i<90;i++){const an=hash(i,1)*TAU,v=300+1150*hash(i,2),q=(1-Math.exp(-a*2.4))/2.4;chip(536+Math.cos(an)*(130+v*q),cy+Math.sin(an)*(130+v*q)+a*a*520,8+24*hash(i,3)**2,a*(hash(i,4)-.5)*18+i,GEM[i%6])}}
    if(op>0){add(536,cy,300+24*Math.sin(t*5),'255,214,150',.30*op);for(let i=0;i<40;i++){const a=hash(i,21)*TAU,r=90+330*hash(i,22),b=Math.max(0,Math.sin(t*3+i*2.3))**6*op;if(b>.05){const X=536+Math.cos(a)*r,Y=cy+Math.sin(a)*r,l=9+16*b;x.globalCompositeOperation='lighter';x.strokeStyle=`rgba(255,245,255,${b*.8})`;x.lineWidth=2;x.beginPath();x.moveTo(X-l,Y);x.lineTo(X+l,Y);x.moveTo(X,Y-l);x.lineTo(X,Y+l);x.stroke();x.globalCompositeOperation='source-over'}}}
    if(t>.8&&t<6.35){const a=1-pr(t,6.2,6.35);x.globalAlpha=a;x.fillStyle='rgba(0,0,0,.35)';rr(x,50,292,300,96,18);x.fill();const g=x.createLinearGradient(44,280,344,376);['#fff1c4','#b98238','#f3d48c','#7a4d18'].forEach((c,i)=>g.addColorStop(i/3,c));x.fillStyle=g;rr(x,44,280,300,96,18);x.fill();x.fillStyle='#1d0f1c';rr(x,51,287,286,82,13);x.fill();x.fillStyle='#ffe3a6';x.textAlign='center';x.textBaseline='middle';x.font='600 50px "Avenir Next",Arial,sans-serif';[...String(Math.floor(Math.max(0,D)*10.2)).padStart(4,'0')].forEach((c,i)=>x.fillText(c,92+i*35,330));x.font='600 30px "Avenir Next",Arial,sans-serif';x.fillStyle='#e9a4b0';x.fillText('KM',282,334);x.globalAlpha=1}
  }else{
    const z=kf(t,[[7.5,1.28],[9,1,outC]]),X=540,Y=1060;let g=x.createLinearGradient(0,0,W,H);['#120a26','#2b1746','#1a2a48','#0c0a1c'].forEach((c,i)=>g.addColorStop(i/3,c));x.fillStyle=g;x.fillRect(0,0,W,H);
    add(200,500,760,'190,90,140',.34);add(950,1500,800,'60,170,150',.30);add(880,300,560,'120,90,220',.28);
    for(let i=0;i<240;i++){const s=hash(i,3)**4*3+.7;disc(x,540+(hash(i,1)-.5)*W*1.3*z,960+(hash(i,2)-.5)*H*1.2*z,s,`rgba(255,240,235,${.25+.7*hash(i,4)})`)}
    add(X,Y,640*z,'240,170,170',.5);const R=432*z;x.drawImage(GLOBE,X-R,Y-R,2*R,2*R);
    x.save();x.beginPath();x.arc(X,Y,R*.98,0,TAU);x.clip();g=x.createLinearGradient(X-R,Y-R,X+R,Y+R);g.addColorStop(0,'rgba(255,255,255,.16)');g.addColorStop(.42,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(10,2,30,.42)');x.fillStyle=g;x.fillRect(X-R,Y-R,2*R,2*R);x.restore();
    for(const [s,cs] of[[-1,COP],[1,TEAL]]){x.fillStyle='rgba(12,4,20,.8)';x.fillRect(X-13*z,s<0?Y-R*.985:Y+26*z,26*z,R*.985-26*z);x.fillStyle=metal(X-8*z,X+8*z,cs);x.fillRect(X-8*z,s<0?Y-R*.985:Y+26*z,16*z,R*.985-26*z)}
    const b=.5+.5*Math.sin(t*TAU*2);add(X,Y,230*z,'255,214,150',.22);for(const [s,k,c,q] of[[-1,b,'255,190,110','#fff0c8'],[1,1-b,'120,255,225','#e2fff6']]){add(X,Y+s*30*z,(50+80*k)*z,c,.35+.5*k);disc(x,X,Y+s*30*z,(17+7*k)*z,'#2a1020');disc(x,X,Y+s*30*z,(13+6*k)*z,mix(s<0?'#d9762e':'#1f9a8e',q,k))}
    if(t>8){const o=(1-pr(t,8,8.25,outC)),Y0=262;for(const [img,s,y0,h] of[[WORD.a,-1,0,130],[WORD.b,1,130,130]]){const oy=s*o*420;x.globalAlpha=1-o;x.fillStyle='#000';x.drawImage(WORD.edge,0,y0,1000,h,40,Y0+y0+oy,1000,h);x.drawImage(img,0,y0,1000,h,40,Y0+y0+oy,1000,h);x.globalAlpha=1}
      if(o==0||t>8.2){const k=pr(t,8.2,8.7),X0=lerp(-100,1180,k);x.save();x.beginPath();x.rect(40,Y0,1000,250);x.clip();add(X0,Y0+130,190,'255,250,230',.7*Math.sin(k*Math.PI));x.restore()}}
  }
  x.restore();
}
