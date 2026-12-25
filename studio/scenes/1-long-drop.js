const WARP=[[0,0.5],[0.25,0.75],[2,2.5],[3.6,4.5],[5,6],[5.9,7],[7.2,8.4],[9,9.6]];
const DUR=9,FLOOR=7700,C={cream:'#f3e7cf',red:'#e4472b',blue:'#1f3a5f',must:'#e9b23c',deep:'#12243f'};
const cy=t=>kf(t,[[0,0],[1,0],[2.5,2600,inQ],[4.5,3700,lin],[6,7000,inQ],[7,FLOOR-141,outQ]]);
const grain=(()=>{const g=small(270,480),d=g.createImageData(270,480);for(let i=0;i<d.data.length;i+=4){d.data[i]=20;d.data[i+1]=25;d.data[i+2]=50;d.data[i+3]=hash(i,3)>.8?26:0}g.putImageData(d,0,0);return g.canvas})();
function courier(X,Y,open,tilt,pot){
  x.save();x.translate(X,Y);x.scale(1.6,1.6);if(pot)plant(-80,34,0);x.rotate(tilt);
  x.strokeStyle=C.deep;x.lineWidth=9;x.lineCap='round';x.beginPath();x.moveTo(30,0);x.lineTo(30,-190);x.stroke();
  const w=lerp(16,170,open),h=lerp(130,95,open);
  for(let i=0;i<4;i++)poly(x,[[30,-190-h*.35],[30-w+w*i/2,-190+h*.65],[30-w+w*(i+1)/2,-190+h*.65]],i%2?C.cream:C.must);
  rr(x,-55,-60,110,120,50,C.red);disc(x,-18,-18,17,C.cream);disc(x,22,-18,17,C.cream);disc(x,-16,-12,8,C.deep);disc(x,24,-12,8,C.deep);
  x.strokeStyle=C.deep;x.beginPath();x.moveTo(-22,60);x.lineTo(-24,86);x.moveTo(22,60);x.lineTo(24,86);x.stroke();
  x.restore();
}
function plant(X,Y,g){
  const h=36+g*330;x.strokeStyle='#2f7d5b';x.lineWidth=9;x.lineCap='round';x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+30*g,Y-h/2,X,Y-h);x.stroke();
  const n=2+Math.floor(g*6);for(let i=0;i<n;i++){const s=i%2?1:-1,ly=Y-h*(i+1.4)/(n+1),r=18+26*g,q=(Y-ly)/h,sx=X+60*g*q*(1-q);poly(x,[[sx,ly],[sx+s*r,ly-r*.7],[sx+s*r*1.9,ly-r*.3],[sx+s*r,ly+r*.2]],'#2f7d5b')}
  if(g>.6){const b=back(clamp((g-.6)/.4));for(let i=0;i<7;i++)disc(x,X+Math.cos(i/7*TAU)*38*b,Y-h+Math.sin(i/7*TAU)*38*b,24*b,C.red);disc(x,X,Y-h,24*b,C.must)}
  poly(x,[[X-34,Y-8],[X+34,Y-8],[X+24,Y+50],[X-24,Y+50]],C.must);
}
function draw(t){
  const Y=cy(t),sy=kf(t,[[0,760],[1,760],[2.5,620],[3,980],[4.5,900],[6,700],[7,1460]]),dep=clamp(Y/FLOOR);
  const lit=pr(t,7.7,8.6,lin),X=kf(t,[[0,300],[.75,300],[1.2,540],[2.5,540],[3.1,680],[3.9,410],[4.5,540],[7,440]]),z=kf(t,[[0,1.45],[1,1.45],[2,1.2],[2.5,1.2],[2.6,1.42],[4.4,1.42],[5,1.2],[7,1.25],[7.4,1.25],[8.3,1.7]]);
  shot(kf(t,[[0,372],[1,400],[1.4,540],[7.4,540],[8.3,600]]),kf(t,[[0,900],[1,900],[2,960],[7.4,1100],[8.3,1230]]),z);x.fillStyle=mix(C.cream,'#41628c',dep);x.fillRect(0,0,W,H);
  disc(x,540,sy-420-Y*.12,230,C.must);
  x.shadowColor='rgba(15,20,45,.3)';x.shadowOffsetX=12;x.shadowOffsetY=14;
  [[.35,.3,'#c9c0ae','#36557f'],[.65,.25,'#7f93a6','#28466f'],[1,.2,C.blue,C.deep]].forEach(([f,ww,a,b],k)=>{
    const bh=300,base=Y*f,i0=Math.floor((base-sy)/bh)-1;
    for(let i=i0;i<i0+9;i++)for(const s of[0,1]){
      if(k==2&&i<0&&s==1)continue;
      const w=W*(ww+hash(i,k*7+s)*.12),yy=i*bh-base+sy,X=s?W-w:0;
      if(i*bh<-900)continue;
      x.fillStyle=hash(i,s+k*3)>.86&&k==2?C.red:mix(a,b,dep);x.fillRect(s?X:X-20,yy,w+20,bh+3);
      x.save();x.shadowColor='transparent';for(let r=0;r<3;r++)for(let q=0;q<4;q++){const wx=s?X+30+q*62:w-70-q*62;if(wx<-40||wx>W)continue;const hh=hash(i*13+r,q+s*5+k*11);x.fillStyle=hh<.22||hh<lit?C.must:'rgba(12,20,45,.35)';x.fillRect(wx,yy+36+r*88,34,50)}x.restore();
    }});
  for(const [by,s] of [[1500,0],[2950,1],[3420,0],[4300,1],[5300,0],[6200,1]]){
    const yy=by-Y+sy;if(yy<-300||yy>H+100)continue;x.fillStyle=C.red;x.fillRect(-20,yy,W+40,34);x.fillStyle=C.deep;x.fillRect(-20,yy+34,W+40,12);
    for(let i=0;i<7;i++){const X=90+i*150,sw=Math.sin(t*5+i)*9;poly(x,[[X,yy+46],[X+80,yy+46],[X+74+sw,yy+140+hash(i,by)*50],[X+8+sw,yy+140+hash(i,by)*50]],[C.cream,C.must,'#6fa3a8'][i%3])}}
  const fy=FLOOR-Y+sy;if(fy<H){x.fillStyle=C.deep;x.fillRect(-20,fy,W+40,H)}
  x.shadowColor='transparent';
  if(t>7.5){const b=pr(t,7.5,7.8,outC);poly(x,[[430,0],[650,0],[lerp(650,860,b),fy*b],[lerp(430,240,b),fy*b]],'#f8e3a0')}
  if(t<1.15){const ly=141-Y+sy;x.fillStyle=C.red;x.fillRect(0,ly,430,36)}
  const v=(cy(t+.02)-cy(t-.02))/.04;
  if(v>1500)for(let i=0;i<16;i++){const X=250+hash(i,1)*580,yy=((hash(i,2)*2400-t*v*.7)%2400+2400)%2400-240;x.fillStyle=i%2?C.cream:C.must;x.fillRect(X,yy,7,v*.07)}
  const op=t<2.5?0:t<4.5?pr(t,2.5,2.66,back):t<6?1-pr(t,4.5,4.6):t<7.1?pr(t,6,6.16,back):1-pr(t,7.1,7.25);
  const hop=t<1.2?-90*Math.sin(clamp((t-.75)/.45)*Math.PI):t>8.45?-46*Math.abs(Math.sin((t-8.45)*8)):0,sq=t>7&&t<7.2?14*Math.sin((t-7)/.2*Math.PI):0;
  if(t>7.25){x.save();x.translate(740,fy);x.scale(1.4,1.4);plant(0,-50,pr(t,7.5,8.4,outC));x.restore()}
  courier(X,sy+hop+sq,op,t>2.5&&t<4.5?Math.sin((t-2.5)*3.6)*.2:v>1500?Math.sin(t*38)*.05:0,t<=7.25);
  x.setTransform(1,0,0,1,0,0);
  if(t>7.95){const y=lerp(-260,268,pr(t,7.95,8.25,back));x.shadowColor='rgba(15,20,45,.3)';x.shadowOffsetX=8;x.shadowOffsetY=10;x.fillStyle=C.red;x.fillRect(0,y,W,26);
    [...'LONG DROP'].forEach((c,i)=>{if(c==' ')return;const X=68+i*118,w=Math.sin(t*5+i)*6;x.shadowColor='rgba(15,20,45,.3)';poly(x,[[X-52,y+26],[X+52,y+26],[X+46+w,y+176],[X-46+w,y+176]],i%2?C.must:C.cream);x.shadowColor='transparent';x.fillStyle=C.deep;x.font='bold 104px "Futura","Avenir Next",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(c,X+w/2,y+104)})}
  x.imageSmoothingEnabled=false;x.drawImage(grain,0,0,W,H);
}
