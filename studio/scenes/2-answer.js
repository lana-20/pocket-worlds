const WARP=[[0,1.1],[0.4,1.5],[1.4,2.5],[2.6,4.3],[2.8,4.5],[3.9,5.6],[4.3,6],[5.4,7],[6,7.5],[6.5,8],[7,8.5],[9,10.5]];
const DUR=9,BG='#08211f',INK='#e6e0c8',COR='#ff6f52',GOLD='#ffd36b',N=84,P=270,G0=.06,G1=.34,GH=600,PING=[1.5,2,2.5],ANS=[4.5,5,5.5];
const baseY=v=>650+1230*v**1.45;
function field(u,v,t){
  const calm=t<3?1:t<6?1-pr(t,3,4):.25*pr(t,6,7);
  let h=calm*(14+44*v)*(Math.sin(u*9+t*1.9+v*13)*.5+Math.sin(u*21-t*1.3+v*29)*.3+Math.sin(u*4+t+v*7)*.4),c=0;
  for(const p of PING)if(t>p){const d=Math.hypot((u-.5)*1.1,(v-.61)*1.3),k=t-p,g=Math.exp(-(((d-k*.62)/.035)**2))*Math.exp(-k*.9);h+=g*62;c=Math.max(c,g)}
  ANS.forEach((a,i)=>{if(t>a){const k=t-a,e=Math.min(1,k/.1)*Math.exp(-k*3),g=Math.exp(-(((u-.24-i*.26)/.035)**2)-((v-.3)/.13)**2);h+=g*e*430;c=Math.max(c,g*e>.12?2:0)}});
  return[h,c];
}
const YB=baseY(G1);
const half=h=>{let w=h<.7?lerp(235,40,h/.7):0;const d=(h-.84)*GH;if(Math.abs(d)<92)w=Math.max(w,Math.sqrt(92*92-d*d));return w};
const word=(()=>{const m=small(W,240);m.fillStyle='#fff';m.font='900 236px "Avenir Next","Arial Black",sans-serif';m.textAlign='center';m.textBaseline='middle';const k=Math.min(1,960/m.measureText('ANSWER').width);m.translate(W/2,124);m.scale(k,1);m.fillText('ANSWER',0,0);return m.getImageData(0,0,W,240).data})();
const inWord=(X,Y)=>{X=Math.round(X);Y=Math.round(Y-1325);return X>=0&&X<W&&Y>=0&&Y<240&&word[(Y*W+X)*4+3]>120};
function buoy(X,Y,on){x.save();x.translate(X,Y);x.rotate(Math.sin(X+Y*.05)*.06);x.scale(1.75,1.75);
  x.fillStyle=BG;x.strokeStyle=INK;x.lineWidth=5;x.lineJoin='round';
  x.beginPath();x.ellipse(0,0,66,26,0,0,TAU);x.fill();x.stroke();x.beginPath();x.moveTo(-40,-8);x.lineTo(-8,-120);x.lineTo(8,-120);x.lineTo(40,-8);x.closePath();x.fill();x.stroke();
  x.beginPath();x.moveTo(-28,-50);x.lineTo(28,-50);x.stroke();disc(x,0,-140,20,on?COR:BG);x.stroke();x.beginPath();x.arc(0,-140,20,0,TAU);x.stroke();
  if(on)for(let i=0;i<8;i++){const a=i/8*TAU;x.strokeStyle=COR;x.beginPath();x.moveTo(Math.cos(a)*32,-140+Math.sin(a)*32);x.lineTo(Math.cos(a)*50,-140+Math.sin(a)*50);x.stroke()}x.restore()}
function draw(t){
  x.fillStyle=BG;x.fillRect(0,0,W,H);
  shot(540,kf(t,[[0,1130],[2.4,1130],[3.6,960],[7,960],[8.4,925]]),kf(t,[[0,1.75],[2.4,1.75],[3.6,1],[7,1],[8.4,1.05]]));
  for(let i=0;i<70;i++){x.fillStyle=INK;const s=2+hash(i,4)*3;x.fillRect(hash(i,1)*W,hash(i,2)*640,s,s)}
  x.strokeStyle=INK;x.lineWidth=3;for(let i=0;i<9;i++){x.beginPath();x.arc(905,360,95-i*i*1.1,-.6+i*.05,2.6-i*.1);x.stroke()}
  const on=PING.some(p=>t>=p&&t<p+.22)||(t>=7.5&&t<7.75)||(t>=8.5&&t<8.75),gon=(t>=8&&t<8.25);
  const G=pr(t,6,7,back),wd=pr(t,8.55,8.9);
  for(let i=0;i<N;i++){
    const v=i/(N-1),y0=baseY(v),pts=[],cs=[],hk=(G1-v)/(G1-G0),h0=G>0?Math.max(0,(YB-y0)/(GH*G)):9,big=G>0&&hk<=1&&hk>h0,hw=big?half(h0):0;
    for(let j=0;j<=P;j++){const u=j/P,X=u*W;let[h,c]=field(u,v,t);
      if(big&&Math.abs(X-W/2)<hw)continue;
      if(wd>0&&inWord(X,y0-h))c=3;pts.push([X,y0-h]);cs.push(c)}
    if(big){const k=pts.findIndex(p=>p[0]>W/2),up=[],M=Math.max(2,Math.ceil(hk*40));
      for(let m=0;m<=M;m++){const h=lerp(h0,hk,m/M);up.push([half(h),YB-h*GH*G])}
      const w=half(hk),yt=up[M][1],mid=[];for(let q=-1;q<=1.001;q+=.1)mid.push([W/2+q*w,yt-w*.09*(1-q*q)-Math.sin(q*6+t*3+i)*1.5]);
      const seg=[...up.map(p=>[W/2-p[0],p[1]]),...mid,...up.reverse().map(p=>[W/2+p[0],p[1]])];
      pts.splice(k,0,...seg);cs.splice(k,0,...seg.map(()=>t>6.3?2:0))}
    x.beginPath();pts.forEach((p,j)=>j?x.lineTo(...p):x.moveTo(...p));x.lineTo(W,y0+110);x.lineTo(0,y0+110);x.closePath();x.fillStyle=BG;x.fill();
    x.lineWidth=1.6+v*2.4;x.lineJoin='round';x.strokeStyle=INK;x.beginPath();pts.forEach((p,j)=>j?x.lineTo(...p):x.moveTo(...p));x.stroke();
    for(const [col,test,lw] of [[COR,c=>c>.22&&c<=1,3+v*3],[GOLD,c=>c>1&&c<3,2.4+v*2],[GOLD,c=>c==3,14*wd]]){x.strokeStyle=col;x.lineWidth=lw||1;x.lineCap='butt';x.beginPath();for(let j=1;j<pts.length;j++)if(test(cs[j])){x.moveTo(...pts[j-1]);x.lineTo(...pts[j])}x.stroke()}
    if(i==Math.round(G1*(N-1))&&gon){const ly=YB-.84*GH;disc(x,W/2,ly,92,GOLD);x.strokeStyle=GOLD;x.lineWidth=7;for(let q=0;q<16;q++){const a=q/16*TAU;x.beginPath();x.moveTo(W/2+Math.cos(a)*116,ly+Math.sin(a)*116);x.lineTo(W/2+Math.cos(a)*172,ly+Math.sin(a)*172);x.stroke()}}
    if(i==Math.round(.61*(N-1)))buoy(W/2,y0-field(.5,v,t)[0]+20,on);
  }
}
