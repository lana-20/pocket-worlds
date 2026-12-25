const WARP=[[0,0],[9,9]];
const DUR=9,CRF=22,CS=20,gw=W/CS,gh=H/CS,NAVY='#1f3a6e',CR='#f3e4c6',YARN=['#e39a22','#d4473a','#f3e4c6','#e27fa6'];
const FONT={L:'100100100100111',O:'111101101101111',S:'011100010001110',E:'111100110100111',T:'111010010010010',H:'101101111101101',R:'110101110101101',A:'010101111101101',D:'110101101101110'};
const PX=550,PY=1090,PR=430,CX=550,CY=1150,CA=265,CB=260;
function rocket(t){
  if(t<.6)return[lerp(-160,540,outQ(t/.6)),lerp(860,600,t/.6)];
  const a=u=>[540+390*Math.sin(3.9*(u-.6)),600-250*Math.sin(5.3*(u-.6))];
  if(t<4.2)return a(t);
  const e=a(4.2);
  if(t<5.1){const p=pr(t,4.2,4.8);return[lerp(e[0],945,p),lerp(e[1],1250,p)]}
  const o=u=>{const p=(u-5.1)/1.8,k=p*TAU*3;return[540+405*Math.cos(k),1250-430*p+70*Math.sin(k)]};
  if(t<6.9)return o(t);
  const q=o(6.9),p=pr(t,6.9,7.4);return[lerp(q[0],950,p),lerp(q[1],1290,p)+Math.sin((t-6.9)*5)*16*p];
}
const behind=u=>u>=5.1&&u<6.9&&Math.sin((u-5.1)/1.8*TAU*3)<0;

// One knitted surface: twisted strands laid out as rows of V stitches
const TN=512,TC=16,TP=TN/TC,HT=new Float32Array(TN*TN),TX=new Float32Array(TN*TN),TY=new Float32Array(TN*TN),TF=new Float32Array(TN*TN);
(()=>{const vn=(n,m,s)=>{const g=Float32Array.from({length:n*m},(_,i)=>hash(i,s));return(u,v)=>{u=(u%1+1)%1*n;v=(v%1+1)%1*m;const i=u|0,j=v|0,a=smooth(u-i),b=smooth(v-j),i1=(i+1)%n,j1=(j+1)%m;return lerp(lerp(g[j*n+i],g[j*n+i1],a),lerp(g[j1*n+i],g[j1*n+i1],a),b)-.5}};
  const wob=vn(40,40,3),fib=vn(200,90,5),fine=vn(250,250,6);
  for(let j=0;j<TN;j++)for(let i=0;i<TN;i++){const U=i/TN,V=j/TN,cx=i/TP+wob(U,V)*.10,cy=j/TP+wob(V,U)*.10;let best=0,f=0;
    for(let r=-1;r<=1;r++){const R=Math.floor(cy)+r;for(const s of[-1,1]){const C=Math.floor(cx)+.5,ju=(hash(((Math.floor(cx)%TC)+TC)%TC,((R%TC)+TC)%TC)-.5)*.07;
      const ax=C+s*.05,ay=R+1.38,bx=C+s*(.30+ju),by=R+.02,dx=bx-ax,dy=by-ay,L2=dx*dx+dy*dy,q=clamp(((cx-ax)*dx+(cy-ay)*dy)/L2),bow=s*.06*Math.sin(q*Math.PI),ex=cx-(ax+dx*q+bow),ey=cy-(ay+dy*q),d=Math.hypot(ex,ey)/.295;
      if(d<1){const side=(ex*dy-ey*dx)/Math.sqrt(L2)/.295,ply=Math.cos(TAU*(q*3.1+side*.42*s)),z=Math.sqrt(1-d*d)*(.80+.10*ply)+.16*Math.sin(q*2.6+.25)-.05;if(z>best){best=z;f=ply*.5+fib(U+side*.004,V)*1.1}}}}
    HT[j*TN+i]=best+fine(U,V)*.05;TF[j*TN+i]=f+fine(V,U)*.5}
  const M=TN-1;for(let j=0;j<TN;j++)for(let i=0;i<TN;i++){TX[j*TN+i]=(HT[j*TN+((i-1)&M)]-HT[j*TN+((i+1)&M)])*5;TY[j*TN+i]=(HT[((j-1)&M)*TN+i]-HT[((j+1)&M)*TN+i])*5}})();
const LIN=Float32Array.from({length:256},(_,i)=>(i/255)**2.2),OUT=Uint8ClampedArray.from({length:4097},(_,i)=>Math.round(255*(i/4096)**(1/2.2)));
const L3=c=>hex(c).map(v=>LIN[v]),RGB=new Map(),lc=c=>{let r=RGB.get(c);if(!r)RGB.set(c,r=L3(c));return r};
const im=x.createImageData(W,H),D=im.data;for(let i=3;i<D.length;i+=4)D[i]=255;
const KEY=(()=>{const v=[-.48,-.62,.62],l=Math.hypot(...v);return v.map(q=>q/l)})();
const smp=[0,0,0,0];
function stitch(u,v){const a=((u%TC+TC)%TC)*TP,b=((v%TC+TC)%TC)*TP,i=a|0,j=b|0,p=a-i,q=b-j,M=TN-1,i1=(i+1)&M,j0=(j&M)*TN,j1=((j+1)&M)*TN,k0=j0+(i&M),k1=j0+i1,k2=j1+(i&M),k3=j1+i1,w0=(1-p)*(1-q),w1=p*(1-q),w2=(1-p)*q,w3=p*q;
  smp[0]=HT[k0]*w0+HT[k1]*w1+HT[k2]*w2+HT[k3]*w3;smp[1]=TX[k0]*w0+TX[k1]*w1+TX[k2]*w2+TX[k3]*w3;smp[2]=TY[k0]*w0+TY[k1]*w1+TY[k2]*w2+TY[k3]*w3;smp[3]=TF[k0]*w0+TF[k1]*w1+TF[k2]*w2+TF[k3]*w3}
// Wool responds softly: wrapped light, dark gaps between strands, a pale halo at grazing angles
function put(o,c,k,nx,ny,nz,sh,al){
  const il=1/Math.sqrt(nx*nx+ny*ny+nz*nz);nx*=il;ny*=il;nz*=il;const d=Math.max(0,(nx*KEY[0]+ny*KEY[1]+nz*KEY[2]+.28)/1.28),h=smp[0],ao=.26+.74*clamp(h*1.22)**1.15,f=1+smp[3]*.20,rim=(1-Math.max(0,nz))**2.6*.55;
  const key=1.62*d*sh,sky=.30*(.6-.4*ny),q=k*f*ao;
  for(let i=0;i<3;i++){const e=c[i],v=q*(e*(key*[1.06,1,.90][i]+sky*[.85,.96,1.22][i])+rim*(e*.6+.10)*(.35+.65*sh)),z=OUT[Math.min(4096,Math.max(0,v*(1+v*.18)/(1+v*.42)*1.06)*4096|0)];D[o+i]=al>=1?z:D[o+i]+(z-D[o+i])*al}
}
const SW=W/8,SHH=H/8,sc=small(SW,SHH),SH=new Float32Array(SW*SHH),ST=new Float32Array(SW*SHH);
function shadows(items){
  sc.fillStyle='#000';sc.fillRect(0,0,SW,SHH);sc.fillStyle=sc.strokeStyle='#fff';sc.lineCap=sc.lineJoin='round';items.forEach(f=>f(sc));
  const a=sc.getImageData(0,0,SW,SHH).data;for(let i=0;i<SH.length;i++)SH[i]=a[i*4]/255;
  for(const r of[3,3,2])for(const [n,m,s,q] of[[SHH,SW,1,SW],[SW,SHH,SW,1]]){for(let j=0;j<n;j++){let v=0;const g=i=>SH[j*q+Math.min(m-1,Math.max(0,i))*s];for(let i=-r;i<=r;i++)v+=g(i);for(let i=0;i<m;i++){ST[j*q+i*s]=v/(2*r+1);v+=g(i+r+1)-g(i-r)}}SH.set(ST)}
}
const shAt=(X,Y)=>{const u=clamp((X-3.5)/8,0,SW-1.01),v=clamp((Y-3.5)/8,0,SHH-1.01),i=u|0,j=v|0,a=u-i,b=v-j,k=j*SW+i;return(SH[k]*(1-a)+SH[k+1]*a)*(1-b)+(SH[k+SW]*(1-a)+SH[k+SW+1]*a)*b};
const mixL=(a,b,p)=>a.map((v,i)=>lerp(v,b[i],p)),NV=lc(NAVY),GRID=new Array(gw*gh);
function blanket(){
  for(let y=0,o=0;y<H;y++){const v=y/CS;for(let X=0;X<W;X++,o+=4){const u=X/CS,g=GRID[(y/CS|0)*gw+(X/CS|0)];stitch(u,v);const kn=g[1]?mixL(NV,g[0],clamp(smp[0]*5-.6)):g[0];
    const fold=Math.sin(X*.0052+y*.0031+1)+.7*Math.sin(X*.0021-y*.0058+2.2),fx=.20*Math.cos(X*.0052+y*.0031+1)+.06*Math.cos(X*.0021-y*.0058+2.2),fy=.12*Math.cos(X*.0052+y*.0031+1)-.16*Math.cos(X*.0021-y*.0058+2.2);
    const vx=X/W-.5,vy=y/H-.5;put(o,kn,g[2]*(1-.75*(vx*vx+vy*vy))*(.98+.04*fold),smp[1]-fx,smp[2]-fy,.9,1-.80*shAt(X,y),1)}}
}
// A stuffed knitted shape. color(row, column, dx, dy) returns linear rgb, or null where there is no wool.
function ball(X,Y,a,b,cw,ch,color,o={}){
  const c=Math.cos(o.rot||0),s=Math.sin(o.rot||0),m=Math.max(a,b)+4,x0=Math.max(0,X-m|0),x1=Math.min(W-1,X+m|0),y0=Math.max(0,Y-m|0),y1=Math.min(H-1,Y+m|0),bump=o.bump??3.5;
  for(let y=y0;y<=y1;y++)for(let X_=x0;X_<=x1;X_++){const ex=X_+.5-X,ey=y+.5-Y,dx=ex*c+ey*s,dy=ey*c-ex*s;let px=dx/(a+bump),py=dy/(b+bump);if(px*px+py*py>=1)continue;
    px=dx/a;py=dy/b;let rr=px*px+py*py;const over=rr>=.9999;if(over){const k=.99994/Math.sqrt(rr);px*=k;py*=k;rr=.9999}
    const nz=Math.sqrt(1-rr),lat=Math.asin(py),cl=Math.max(.05,Math.sqrt(1-py*py)),lon=Math.asin(clamp(px/cl,-1,1)),u=lon*a*(.30+.70*cl)/cw+64,v=lat*b/ch+64;stitch(u,v);
    const out=(Math.hypot(dx/a,dy/b)-1)*Math.min(a,b);let al=1;if(out>-1){al=clamp(1-(out-bump*(smp[0]*1.3-.35)));if(al<=0)continue}
    const col=color(Math.floor(v)-64,Math.floor(u)-64,dx,dy,smp[0],v-64,u-64);if(!col)continue;
    let nx=px,ny=py;if(o.edge!=null)ny-=.9*Math.exp(-Math.max(0,dy-o.edge)/11);const tx=smp[1],ty=smp[2],k=.62;nx+=tx*k*nz;ny+=ty*k*Math.max(.25,cl);const z=nz+.02-(tx*px+ty*py)*k*.6;
    if(o.roll)ny+=1.15*clamp((dy-o.roll[0])/(o.roll[1]-o.roll[0])*2-1,-1,1);const rx=nx*c-ny*s,ry=nx*s+ny*c,sh=o.sh?o.sh(dx,dy):1;put((y*W+X_)*4,col,(.94+.12*hash(Math.floor(u),Math.floor(v)))*(o.k||1),rx,ry,Math.max(.05,z),sh,al)}
}
const stripe=r=>YARN[((Math.floor(r/3)%4)+4)%4];
const ROWS=Math.round(Math.PI*PR/17);
function planet(t){
  const n=pr(t,.75,4.1,p=>lerp(p,p*p,.35))*(ROWS+1),row=Math.floor(n),f=n-row,h0=ROWS/2,half=Math.PI/2;
  const span=r=>{const l=clamp((r-h0+.5)*17/PR,-1.5,1.5);return half*PR*(.3+.7*Math.cos(l))/20};
  ball(PX,PY,PR,PR,20,17,(r,c,dx,dy,h,v,u)=>{const q=Math.floor(v+h0),w=span(row);if(q<row)return null;if(q==row){const gone=row%2?u>lerp(w,-w,f):u<lerp(-w,w,f);if(gone||h<.22&&v+h0-q<.6)return null}else if(q==row+1&&n>0&&h<.16&&v+h0-q<.35){const w1=row%2?u>lerp(w,-w,f):u<lerp(-w,w,f);if(w1)return null}return lc(stripe(q))},{edge:n>1?PR*Math.sin(clamp((row-h0)*17/PR,-1.55,1.55)):null});
  const l=clamp((Math.min(row,ROWS)-h0+.5)*17/PR,-1.55,1.55),lo=(row%2?lerp(1,-1,f):lerp(-1,1,f))*half;
  return{at:[PX+PR*Math.sin(lo)*Math.cos(l),PY+PR*Math.sin(l)],y:PY+PR*Math.sin(l),n};
}
const HAIR=Array.from({length:2600},(_,i)=>[hash(i,31),hash(i,32),hash(i,33),hash(i,34),hash(i,35)]);
function fuzz(X,Y,a,b,n,len,col,ok,from=0,rim=.65){
  x.lineCap='round';for(let i=0;i<n;i++){const [p,q,r,s,w]=HAIR[(i+from)%2600],an=p*TAU,rad=i<n*rim?.95+q*.07:Math.sqrt(q)*.95,dx=Math.cos(an)*a*rad,dy=Math.sin(an)*b*rad;if(ok&&!ok(dx,dy))continue;
    const d=an+(r-.5)*2.4,L=len*(.35+s*s*1.3),bx=X+dx,by=Y+dy;x.globalAlpha=(.16+.34*w)*(i<n*rim?1:.62);x.strokeStyle=typeof col=='function'?col(dx,dy):col;x.lineWidth=.8+w*.9;x.beginPath();x.moveTo(bx-Math.cos(d)*3,by-Math.sin(d)*3);x.quadraticCurveTo(bx+Math.cos(d)*L*.6,by+Math.sin(d)*L*.6,bx+Math.cos(d+(s-.5)*2)*L,by+Math.sin(d+(s-.5)*2)*L);x.stroke()}x.globalAlpha=1}
const lite=c=>mix(c,'#ffffff',.42);
function button(X,Y,r){
  let g=x.createRadialGradient(X+3,Y+6,r*.6,X+3,Y+7,r*1.45);g.addColorStop(0,'rgba(40,20,14,.55)');g.addColorStop(1,'rgba(40,20,14,0)');x.fillStyle=g;x.fillRect(X-r*2,Y-r*2,r*4,r*4);
  g=x.createRadialGradient(X-r*.3,Y-r*.4,r*.1,X,Y,r);g.addColorStop(0,'#4a4250');g.addColorStop(.45,'#1c171f');g.addColorStop(.86,'#0a080c');g.addColorStop(1,'#2c2630');disc(x,X,Y,r,g);
  g=x.createRadialGradient(X-r*.34,Y-r*.42,0,X-r*.34,Y-r*.42,r*.36);g.addColorStop(0,'rgba(255,252,244,.98)');g.addColorStop(.5,'rgba(255,250,240,.75)');g.addColorStop(1,'rgba(255,250,240,0)');disc(x,X-r*.34,Y-r*.42,r*.36,g);
  x.strokeStyle='rgba(150,185,235,.38)';x.lineWidth=r*.10;x.lineCap='round';x.beginPath();x.arc(X,Y,r*.76,.35,1.5);x.stroke()}
// Twisted yarn along a line of points: [x, y, color]
function strand(pts,w,alpha=1){
  if(pts.length<2)return;const P=[];let acc=0;for(let i=1;i<pts.length;i++){const [ax,ay]=pts[i-1],[bx,by]=pts[i],L=Math.hypot(bx-ax,by-ay);let d=acc;for(;d<L;d+=w*.16){const q=d/L;P.push([lerp(ax,bx,q),lerp(ay,by,q),pts[i-1][2],Math.atan2(by-ay,bx-ax)])}acc=d-L}
  x.lineCap='round';x.lineJoin='round';for(let i=0;i<P.length-1;i+=40){const e=Math.min(P.length-1,i+41);x.strokeStyle=mix(P[i][2],'#1a0c16',.62);x.lineWidth=w;x.beginPath();x.moveTo(P[i][0],P[i][1]);for(let k=i+1;k<=e;k++)x.lineTo(P[k][0],P[k][1]);x.stroke()}
  P.forEach(([X,Y,c,a],i)=>{const ph=(i*.16/1.9)%1/1,nx=-Math.sin(a),ny=Math.cos(a),up=nx*KEY[0]+ny*KEY[1]<0?-1:1;
    for(let k=0;k<3;k++){const u=((i*.055+k/3)%1)*2-1,sh=Math.sqrt(Math.max(0,1-u*u)),lt=.42+.5*sh+.32*u*up;x.strokeStyle=lt>1?mix(c,'#ffffff',Math.min(.35,(lt-1)*1.2)):mix('#1a0c16',c,lt);x.lineWidth=w*.17*(.5+sh*.6);const o=u*w*.40,l=w*.15;x.beginPath();x.moveTo(X+nx*(o-l*.6)-Math.cos(a)*l,Y+ny*(o-l*.6)-Math.sin(a)*l);x.lineTo(X+nx*(o+l*.6)+Math.cos(a)*l,Y+ny*(o+l*.6)+Math.sin(a)*l);x.stroke()}
    if(i%7==0){const h=HAIR[(i*13)%2600],d=a+(h[0]-.5)*5,L=w*(.5+h[1]*.8),e=(h[2]-.5)*w*.9;x.globalAlpha=.32;x.strokeStyle=lite(c);x.lineWidth=.9;x.beginPath();x.moveTo(X+nx*e,Y+ny*e);x.quadraticCurveTo(X+nx*e+Math.cos(d)*L*.6,Y+ny*e+Math.sin(d)*L*.6,X+nx*e+Math.cos(d+h[3])*L,Y+ny*e+Math.sin(d+h[3])*L);x.stroke();x.globalAlpha=1}});
}
const tilt=t=>{const a=rocket(t-.03),b=rocket(t+.03);return clamp((b[0]-a[0])/.06/2600,-1,1)*.42};
const local=(X,Y,r,dx,dy)=>[X+dx*Math.cos(r)-dy*Math.sin(r),Y+dx*Math.sin(r)+dy*Math.cos(r)];
function ship(X,Y,t){
  const r=tilt(t),red=lc('#d4473a'),cr=lc(CR),gold=lc('#e39a22');
  for(const s of[-1,1])ball(...local(X,Y,r,s*50,62),21,46,13,11,()=>red,{rot:r-s*.42,bump:2.5});
  ball(...local(X,Y,r,0,92),33,15,13,10,()=>gold,{rot:r,bump:2});
  ball(X,Y-6,54,100,14.5,12.5,(q)=>q<-6?red:cr,{rot:r,bump:2.5});
}
function shipTop(X,Y,t){
  const r=tilt(t);fuzz(X,Y-6,54,100,150,13,(dx,dy)=>dy<-62?'#f0a59c':'#fffaf0');
  const [wx,wy]=local(X,Y,r,0,-22);x.fillStyle='rgba(60,30,20,.35)';disc(x,wx+3,wy+5,30,'rgba(50,25,15,.35)');const g=x.createLinearGradient(wx-28,wy-28,wx+28,wy+28);g.addColorStop(0,'#ffe2a0');g.addColorStop(.5,'#c98a2e');g.addColorStop(1,'#7c4a16');disc(x,wx,wy,28,g);button(wx,wy,20.5);disc(x,wx+4,wy+5,9,'rgba(110,190,225,.35)');
  for(let i=0;i<9;i++){const a=(i/8-.5),L=34+26*hash(i,Math.floor(t*15))-Math.abs(a)*28,p=local(X,Y,r,a*36,102),m=local(X,Y,r,a*44+Math.sin(t*31+i)*4,102+L*.55),q=local(X,Y,r,a*30+Math.sin(t*37+i*2)*7,102+L);x.strokeStyle=['#f6c24a','#e8892a','#f3e4c6','#d4473a'][i%4];x.lineWidth=6.5;x.lineCap='round';x.beginPath();x.moveTo(...p);x.quadraticCurveTo(...m,...q);x.stroke();x.strokeStyle='rgba(255,245,215,.45)';x.lineWidth=1.8;x.beginPath();x.moveTo(p[0]-1.5,p[1]);x.quadraticCurveTo(m[0]-1.5,m[1],...q);x.stroke()}
}
function pose(t){const cold=t>3.2&&t<6.2?Math.sin(t*46)*6*Math.min(1,(6.2-t)*4):0,hop=t>7.1?-38*Math.abs(Math.sin((t-7.1)*7)):0;return{X:CX+cold,Y:CY+hop,knit:pr(t,5.2,6.9,lin)*560,pom:t>6.95?pr(t,6.95,7.2,back):0}}
const band=(X,Y,a,b,y0,y1)=>ball(X,Y,a,b,17,15,(r,c,dx,dy)=>{const q=(dy-y0)/(y1-y0)*2-1;if(q<=-1||q>=1||Math.abs(dx)>a*Math.sqrt(1-(dy/b)**2)-(1-Math.sqrt(1-q*q))*16)return null;return lc(c%2?'#d4473a':'#b03028')},{roll:[y0,y1],bump:3});
function chick(t,cut){
  const {X,Y,knit}=pose(t),cr=lc('#f6ead0'),pinkC=t<6.6?lc('#b9d3ea'):lc('#f1a3b8'),line=CB+14-knit;
  for(const s of[-1,1]){ball(X+s*96,Y+258,50,22,13,10,()=>lc('#dd8a1f'),{bump:2})}
  const top=Math.max(50,line);
  ball(X,Y,CA,CB,17,14.5,(r,c,dx,dy)=>{const e=((Math.abs(dx)-160)/40)**2+((dy+4)/26)**2;return e<1?mixL(cr,pinkC,.85*(1-e)**.6):cr},{sh:(dx,dy)=>{let k=1;if(knit>232)k*=1-.55*Math.exp(-Math.max(0,32-dy)/16);if(cut!=null)k*=1-.6*Math.exp(-Math.max(0,cut-(Y+dy)-4)/26);if(knit>395)k*=1-.55*Math.exp(-Math.max(0,dy+112)/20);return k},bump:4});
  for(const s of[-1,1])ball(X+s*(CA-6),Y+52+(t>7.1?-14:0),34,70,14,12,()=>dyeWing(t,Y+52,line,Y),{rot:s*(t>7.1?-.75-.35*Math.sin(t*20):.28),bump:3});
  if(knit>0)ball(X,Y,CA+13,CB+13,18,15.5,(r,c,dx,dy,h)=>dy<top||dy<line?null:lc(stripe(r+20)),{bump:4});
  if(line<30)band(X,Y,CA+21,CB+20,30,78);
  if(knit>395){const lim=line;ball(X,Y-4,CA+15,CB+24,18,15.5,(r,c,dx,dy)=>dy>-112||dy<lim?null:lc(stripe(r+41)),{bump:4});
    band(X,Y-4,CA+24,CB+30,-164,-98)}
}
const dyeWing=(t,y,line,Y)=>line<60?lc(YARN[0]):lc('#efdfbf');
function chickTop(t,ok){
  const {X,Y,knit,pom}=pose(t),line=CB+14-knit;
  fuzz(X,Y,CA,CB,900,24,(dx,dy)=>dy>Math.max(50,line)||dy<-120&&knit>395?lite(stripe(Math.round(dy/15.5)+20)):'#fffaf0',ok,300,.55);
  const face=ok?ok(0,-60)&&ok(100,-30):true;if(face){
    const shut=t>7.15||(t>4.55&&t<4.68);for(const s of[-1,1]){const ex=X+s*100,ey=Y-52;if(shut){const pts=[];for(let i=0;i<=16;i++){const a=t>7?Math.PI*(1.08+.84*i/16):Math.PI*(.9-.8*i/16);pts.push([ex+31*Math.cos(a),ey+(t>7?14:-6)+25*Math.sin(a),'#3a2430'])}strand(pts,9)}else button(ex,ey,28)}
    x.fillStyle='rgba(90,45,20,.30)';x.beginPath();x.ellipse(X+4,Y+4,37,24,0,0,TAU);x.fill();
    const g=x.createRadialGradient(X-9,Y-18,2,X,Y-6,38);g.addColorStop(0,'#ffc765');g.addColorStop(.5,'#ea9a2b');g.addColorStop(1,'#a85d12');x.fillStyle=g;x.beginPath();x.moveTo(X-34,Y-10);x.quadraticCurveTo(X,Y-34,X+34,Y-10);x.quadraticCurveTo(X+16,Y+20,X,Y+22);x.quadraticCurveTo(X-16,Y+20,X-34,Y-10);x.fill();
    x.strokeStyle='rgba(120,60,10,.55)';x.lineWidth=2.5;x.beginPath();x.moveTo(X-30,Y-8);x.quadraticCurveTo(X,Y+5,X+30,Y-8);x.stroke();fuzz(X,Y-6,32,20,60,8,'#ffd796',null,70,.8)}
  if(pom>0){const px=X+4,py=Y-CB-62,R=72*pom;let g=x.createRadialGradient(px-R*.3,py-R*.35,2,px,py,R*.95);g.addColorStop(0,'#ef9dbd');g.addColorStop(1,'#8f3f63');disc(x,px,py,R*.86,g);
    x.lineCap='round';for(let i=0;i<620;i++){const [p,q,r,s,w]=HAIR[(i*3+7)%2600],a=p*TAU,z=Math.sqrt(q),l=R*(.80+.26*r),ux=Math.cos(a)*z,uy=Math.sin(a)*z,lt=clamp(.52-.36*ux-.44*uy+.35*(1-z)+(w-.5)*.3,.05,1.1);x.strokeStyle=lt>.75?mix('#e27fa6','#ffe6ef',(lt-.75)*2):mix('#6e2b4b','#e27fa6',lt/.75);x.lineWidth=3.4*pom;x.beginPath();x.moveTo(px+ux*l*.55,py+uy*l*.55);x.quadraticCurveTo(px+ux*l*.85+(s-.5)*8,py+uy*l*.85+(w-.5)*8,px+ux*l+(s-.5)*13,py+uy*l+(r-.5)*13);x.stroke()}}
}
function draw(t){
  const navy=lc(NAVY),st=[lc('#fff4d8'),lc('#6f93cf')];for(let i=0;i<gw*gh;i++)GRID[i]=[navy,0,.92+.16*hash(i,3)];
  for(let i=0;i<46;i++){const row=Math.floor(hash(i,2)*gh),off=row>10&&row<38?pr(t,6.8,7.25):0;if(off==1)continue;const b=hash(i,3)+.35*Math.sin(t*3+i),k=Math.floor(hash(i,2)*gh)*gw+Math.floor(hash(i,1)*gw);GRID[k]=[mixL(st[1],st[0],clamp(b*2-.4)).map((v,j)=>lerp(v,navy[j],off)),1,1.05+.25*clamp(b)]}
  if(t>7.3)['LOOSE','THREAD'].forEach((w,r)=>[...w].forEach((c,i)=>{const q=t-7.3-(r*5+i)*.035;if(q<0)return;const X=(r?4:8)+i*8,Y=13+r*12-(q<.08?1:0);[...FONT[c]].forEach((b,j)=>{if(b=='1')for(let e=0;e<4;e++)GRID[(Y+Math.floor(j/3)*2+(e>>1))*gw+X+j%3*2+e%2]=[lc(YARN[r?[0,2,3,0,2,3][i]:[3,0,2,3,0][i]]),1,1.12]})}));
  const [rx,ry]=rocket(t),bh=behind(t),line=yarnLine(t),{X,Y,pom}=pose(t),pl=t<4.12,n=pr(t,.75,4.1,p=>lerp(p,p*p,.35))*(ROWS+1),ly=PY+PR*Math.sin(clamp((Math.floor(n)-ROWS/2)*17/PR,-1.55,1.55));
  shadows([g=>{const e=(a,b,c,d)=>{g.beginPath();g.ellipse(a/8,b/8,c/8,d/8,0,0,TAU);g.fill()};if(pl){g.save();g.beginPath();g.rect(0,(ly+46)/8,SW,SHH);g.clip();e(PX+34,PY+48,PR,PR);g.restore()}e(X+26,Math.min(Y,CY)+42,CA,CB);if(pom)e(X+34,Y-CB-30,70,70);e(rx+34,ry+44,62,108);
    g.lineWidth=2.6;for(const r of line){g.beginPath();r.forEach((p,i)=>i?g.lineTo((p[0]+20)/8,(p[1]+28)/8):g.moveTo((p[0]+20)/8,(p[1]+28)/8));g.stroke()}}]);
  blanket();if(bh)ship(rx,ry,t);
  const cutY=pl?ly:null;if(pl&&n>2){const w=PR*Math.sqrt(Math.max(0,1-((ly-PY)/PR)**2))-3,q=stripe(Math.floor(n)+1);ball(PX,ly+4,w,Math.min(44,w*.13),18,9,(r,c,dx,dy)=>dy>3?null:lc(q),{k:.34,bump:2})}if(!pl||n>1)chick(t,cutY);if(pl)planet(t);if(!bh)ship(rx,ry,t);
  x.putImageData(im,0,0);
  fuzz(540,960,560,980,520,20,'#7e9bd0',(dx,dy)=>Math.hypot(540+dx-(pl?PX:X),960+dy-(pl?PY:Y))>(pl?PR:CA)+16,900,0);
  if(bh)shipTop(rx,ry,t);
  if(pl){if(ly>Y-CB)chickTop(t,(dx,dy)=>Y+dy<ly-14);fuzz(PX,PY,PR,PR,1100,26,(dx,dy)=>lite(stripe(Math.floor(Math.asin(clamp(dy/PR,-1,1))*PR/17+ROWS/2))),(dx,dy)=>PY+dy>ly+8,0,.5)}else chickTop(t);
  if(bh){/* the chick hides the far side of each loop */}else shipTop(rx,ry,t);
  for(const r of line){x.strokeStyle='rgba(20,10,24,.10)';x.lineCap=x.lineJoin='round';for(const w of[34,28,24]){x.lineWidth=w;x.beginPath();r.forEach((p,i)=>i?x.lineTo(p[0]+7,p[1]+10):x.moveTo(p[0]+7,p[1]+10));x.stroke()}}
  for(const r of line)strand(r,19);
}
function yarnLine(t){
  if(!(t>.6&&t<6.92))return[];
  const {X,Y,knit}=pose(t),s=t<5.2?.6:lerp(.6,6.9,pr(t,5.2,6.9,lin)),pts=[],p0=rocket(s),f0=[PX,PY+PR],n=pr(t,.75,4.1,p=>lerp(p,p*p,.35))*(ROWS+1),row=Math.floor(n),f=n-row,l=clamp((Math.min(row,ROWS)-ROWS/2+.5)*17/PR,-1.55,1.55),lo=(row%2?lerp(1,-1,f):lerp(-1,1,f))*Math.PI/2;
  const end=t<4.12?[PX+PR*Math.sin(lo)*Math.cos(l),PY+PR*Math.sin(l)]:t<5.2?[lerp(f0[0],440,pr(t,4.12,4.5)),lerp(f0[1],850,pr(t,4.12,4.5))]:[lerp(440,X+Math.sqrt(Math.max(0,1-((CB+14-knit)/(CB+14))**2))*(CA+8),pr(t,5.2,5.5)),lerp(850,Y+CB+14-knit,pr(t,5.2,5.5))];
  const hid=(a,b,u)=>behind(u)&&Math.hypot(a-X,b-Y)<CA+12,col=u=>YARN[((Math.floor(u*2.2)%4)+4)%4];
  for(let q=0;q<16;q++){const p=q/16,a=lerp(end[0],p0[0],p)+Math.sin(p*Math.PI)*60*Math.sin(t*6),b=lerp(end[1],p0[1]+100,p)+Math.sin(p*Math.PI)*30;pts.push([a,b,col(s),hid(a,b,s)])}
  for(let u=s;u<t;u+=.012){const p=rocket(u),d=Math.min(1,(t-u)*2),a=p[0]+Math.sin(u*31+t*4)*9*d,b=p[1]+100+Math.cos(u*27+t*3)*9*d;pts.push([a,b,col(u),hid(a,b,u)])}
  const [rx,ry]=rocket(t),e=local(rx,ry,tilt(t),0,104);pts.push([...e,col(t),hid(...e,t)]);
  const runs=[];let r=null;for(const p of pts){if(p[3]){r=null;continue}if(!r)runs.push(r=[]);r.push(p)}return runs.filter(q=>q.length>1);
}
