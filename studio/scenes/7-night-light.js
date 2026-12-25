const WARP=[[0,0],[9,9]];
const DUR=9,LEAD='#0b0e1c',EYE=[300,985],ER=58;
const HOP=[[700,880],[640,935],[580,890],[520,945],[460,900],[402,960]],HT=[.35,.85,1.35,1.85,2.35,2.85],TAP=[3.45,3.8];
const seeds=(()=>{const a=[];for(let j=-1;j<33;j++)for(let i=-1;i<19;i++)a.push([(i+.5+(j%2?.25:-.25)+(hash(i,j)-.5)*.75)*60,(j+.5+(hash(i,j+99)-.5)*.75)*60]);return a})();
const cells=seeds.map((s,n)=>{let p=[[s[0]-150,s[1]-150],[s[0]+150,s[1]-150],[s[0]+150,s[1]+150],[s[0]-150,s[1]+150]];
  seeds.forEach((q,m)=>{const dx=q[0]-s[0],dy=q[1]-s[1];if(m==n||dx*dx+dy*dy>62500)return;const k=(q[0]**2+q[1]**2-s[0]**2-s[1]**2)/2,f=v=>v[0]*dx+v[1]*dy-k,o=[];
    p.forEach((a,i)=>{const b=p[(i+1)%p.length],u=f(a),v=f(b);if(u<=0)o.push(a);if(u*v<0)o.push([lerp(a[0],b[0],u/(u-v)),lerp(a[1],b[1],u/(u-v))])});p=o});return p});
const body=()=>{x.beginPath();x.moveTo(90,1040);x.bezierCurveTo(110,800,330,690,560,725);x.bezierCurveTo(740,752,835,870,890,800);x.bezierCurveTo(925,752,900,700,850,650);x.bezierCurveTo(930,640,980,690,985,745);x.bezierCurveTo(1000,695,1035,668,1068,665);x.bezierCurveTo(1068,790,1010,900,930,1000);x.bezierCurveTo(850,1140,700,1285,430,1292);x.bezierCurveTo(220,1295,80,1200,90,1040);x.closePath()};
const belly=()=>{x.beginPath();x.moveTo(60,1085);x.bezierCurveTo(260,1185,560,1190,860,1040);x.lineTo(860,1400);x.lineTo(60,1400);x.closePath()};
const fin=()=>{x.beginPath();x.moveTo(505,1085);x.bezierCurveTo(470,1230,520,1370,640,1430);x.bezierCurveTo(690,1330,690,1190,640,1075);x.closePath()};
const PAL={sky:['#27357e','#3a50a8','#1f2a68','#4d63bd'],whale:['#1fa39a','#34c2b1','#17857f','#62d6c3'],belly:['#ffdc9e','#ffc978','#fff0cf'],fin:['#ff7f6b','#ff9d7e','#e8604f']};
const wave=t=>t<4.4?0:pr(t,4.4,5.7,inQ)*1500;
function light(X,Y,t){
  let l=0;HT.forEach((h,i)=>{if(t>h+.16){const r=lerp(20,95,pr(t,h+.16,h+.42,outC));if(Math.hypot(X-HOP[i][0],Y-HOP[i][1]-22)<r)l=1}});
  const d=Math.hypot(X-EYE[0],Y-EYE[1]),w=wave(t);if(w>d)l=Math.max(l,1+.5*Math.exp(-(w-d)/90));
  if(t>6.2){const s=(t-6.2)*900-200;l+=.13*Math.exp(-(((X+Y*.4-s)/130)**2))}
  return l;
}
function glass(kind,t){const P=PAL[kind];
  cells.forEach((p,n)=>{const s=seeds[n],star=kind=='sky'&&hash(n,5)>.93;let c=star?'#ffd34d':P[Math.floor(hash(n,7)*P.length)];const l=light(s[0],s[1],t);
    c=l<=0?mix(c,'#0d1226',.86-.05*Math.sin(t*2+n)):l>1?mix(c,'#ffffff',Math.min(.75,l-1)):mix(c,'#0d1226',.06+.05*Math.sin(t*2.5+n*1.7));
    x.beginPath();p.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.closePath();x.fillStyle=c;x.fill();x.strokeStyle=LEAD;x.lineWidth=5;x.stroke()})}
function part(shape,kind,t){x.save();shape();x.clip();glass(kind,t);x.restore();shape();x.strokeStyle=LEAD;x.lineWidth=13;x.lineJoin='round';x.stroke()}
function keeper(X,Y,t,sq,joy){
  x.save();x.translate(X,Y);x.scale(1+sq*.18,1-sq*.18);x.strokeStyle=LEAD;x.lineWidth=5;x.lineJoin='round';x.lineCap='round';
  const sw=Math.sin(t*7)*.12-(joy?.5:0);
  x.save();x.translate(-14,-30);x.rotate(sw);x.beginPath();x.moveTo(0,0);x.lineTo(-26,-22);x.stroke();poly(x,[[-26,-22],[-15,-9],[-26,8],[-37,-9]],'#ffe27a');x.stroke();x.beginPath();x.moveTo(-26,-22);x.lineTo(-15,-9);x.lineTo(-26,8);x.lineTo(-37,-9);x.closePath();x.stroke();x.restore();
  x.beginPath();x.moveTo(14,-88);x.bezierCurveTo(-8,-74,-26,-44,-26,-18);x.quadraticCurveTo(-26,2,0,2);x.quadraticCurveTo(26,2,26,-18);x.bezierCurveTo(26,-44,18,-66,14,-88);x.closePath();x.fillStyle='#e2508b';x.fill();x.stroke();
  x.beginPath();x.ellipse(-4,-32,17,15,0,0,TAU);x.fillStyle='#fff0d8';x.fill();x.stroke();
  if(joy){x.lineWidth=3.5;for(const e of[-11,3]){x.beginPath();x.arc(e,-30,4,Math.PI,TAU);x.stroke()}}else{disc(x,-11,-33,3.4,LEAD);disc(x,3,-33,3.4,LEAD)}
  x.lineWidth=3;x.beginPath();x.arc(-4,-28,4.5,.3,Math.PI-.3);x.stroke();
  for(const e of[-15,7])disc(x,e,-26,3,'#ff9d8a');
  x.restore();
}
function eye(t){
  const lit=t>4.3,op=t<6?0:t<6.9?pr(t,6,6.35,back):t<7.02?0:1;
  disc(x,...EYE,ER,lit?mix('#34c2b1','#ffffff',.25*Math.exp(-(t-4.3)*2)):TAP.some(h=>t>h&&t<h+.12)?'#1d3b52':'#141b34');
  if(op>.05){x.save();x.beginPath();x.ellipse(EYE[0],EYE[1],ER,ER*Math.min(1,op),0,0,TAU);x.clip();x.fillStyle='#fff6df';x.fillRect(200,880,200,200);const lx=kf(t,[[6.35,0],[6.6,17]]);disc(x,EYE[0]+lx,EYE[1]-3,33,'#3b2a6e');disc(x,EYE[0]+lx,EYE[1]-3,20,LEAD);disc(x,EYE[0]+lx+11,EYE[1]-15,9,'#fff');x.restore();
    x.strokeStyle=LEAD;x.lineWidth=7;x.beginPath();x.ellipse(EYE[0],EYE[1],ER,Math.max(1,ER*Math.min(1,op)),0,0,TAU);x.stroke()}
  else{x.strokeStyle=lit?LEAD:'#3a4a78';x.lineWidth=8;x.lineCap='round';x.beginPath();x.arc(EYE[0],EYE[1]-12,34,.35,Math.PI-.35);x.stroke()}
  x.strokeStyle=LEAD;x.lineWidth=11;x.beginPath();x.arc(...EYE,ER,0,TAU);x.stroke();
}
function draw(t){
  let i=0;HT.forEach((h,k)=>{if(t>=h-.24)i=k});
  const a=HOP[Math.max(0,i-1)],b=HOP[i],p=i?pr(t,HT[i]-.24,HT[i]+.12,lin):1,air=Math.sin(p*Math.PI),since=t-HT[i]-.12;
  let kx=lerp(a[0],b[0],p),ky=lerp(a[1],b[1],p)-air*62,sq=since>0&&since<.16?Math.sin(since/.16*Math.PI):0;
  if(i==0)ky=lerp(740,b[1],pr(t,0,.35,inQ));
  TAP.forEach(h=>{if(t>h-.14&&t<h+.14)kx-=22*Math.sin((t-h+.14)/.28*Math.PI)});
  const joy=t>6.9;if(joy)ky-=34*Math.abs(Math.sin((t-6.9)*7));
  const z=kf(t,[[0,3],[3,3],[4.35,3.2],[5.8,.95],[9,.99]]),fx=kf(t,[[0,680],[.4,680],[2.9,402],[3.3,350],[4.35,345],[5.8,540]]),fy=kf(t,[[0,900],[3,930],[4.35,950],[5.8,935]]);
  x.fillStyle=LEAD;x.fillRect(0,0,W,H);shot(fx,fy,z);
  glass('sky',t);part(body,'whale',t);
  x.save();body();x.clip();part(belly,'belly',t);x.restore();body();x.strokeStyle=LEAD;x.lineWidth=13;x.stroke();part(fin,'fin',t);
  if(t>4.4){x.strokeStyle=LEAD;x.lineWidth=11;x.lineCap='round';x.beginPath();x.moveTo(98,1100);x.quadraticCurveTo(190,1150,262,1110);x.stroke()}
  eye(t);keeper(kx,ky+22,t,sq,joy);
  if(t>7.2){x.setTransform(1,0,0,1,0,0);[...'NIGHTLIGHT'].forEach((c,n)=>{const q=t-7.2-n*.045;if(q<0)return;const X=165+n%5*150,Y=270+Math.floor(n/5)*150,k=q<.1;
    x.fillStyle=k?'#ffffff':['#ffd34d','#ff7f6b','#62d6c3','#fff0cf','#f49ac1'][(n+Math.floor(n/5)*2)%5];x.fillRect(X,Y,150,150);x.strokeStyle=LEAD;x.lineWidth=12;x.strokeRect(X,Y,150,150);
    x.fillStyle=LEAD;x.font='bold 122px "Futura","Avenir Next",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(c,X+75,Y+80)})}
}
