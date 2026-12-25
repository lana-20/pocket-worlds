const WARP=[[0,0.75],[0.5,1.6],[0.9,2.5],[4.4,6.1],[5.1,7],[5.6,7.35],[7.2,8],[9,9.7]];
const DUR=9,cw=72,ch=128,n=small(cw,ch),d=small(cw,ch),RAMP=" .:-=+*csoaO0#%@";
const SY=[30,52,74,96],SW=[2.5,3.5,4.5,5.5];
function city(c,day,t){
  const q=c.createLinearGradient(0,0,0,ch);(day?['#ff9a76','#ffd166','#fff0a6']:['#150b2e','#2c1552','#5a1f6e']).forEach((s,i)=>q.addColorStop(i/2,s));c.fillStyle=q;c.fillRect(0,0,cw,ch);
  if(day){const r=14+Math.sin(t*2);disc(c,24,62,r+6,'#ffe79a');disc(c,24,62,r,'#ffffff')}
  for(let L=0;L<3;L++)for(let i=0;i<9;i++){const w=8+hash(i,L)*7,X=i*9-4+L*3,top=[62,76,92][L]+hash(i,L+5)*24,D=['#ff9d5c','#e8694f','#b0405a'][L],N=['#2a1450','#1c0e3a','#0d0820'][L];
    c.fillStyle=day?D:N;c.fillRect(Math.round(X),Math.round(top),Math.round(w),ch);if(hash(i,L+8)>.6)c.fillRect(Math.round(X+w/2),Math.round(top-8),1,8);
    for(let y=top+3;y<ch;y+=4)for(let k=2;k<w-2;k+=3)if(hash(i*31+k,Math.round(y)+L*9)>.62){c.fillStyle=day?'#ffe9b8':(hash(k+i,Math.floor(t*3)+Math.round(y))>.06?'#ffc62e':'#1c0e3a');c.fillRect(Math.round(X+k),Math.round(y),1,2)}}
  if(!day){const f=hash(Math.floor(t*15),2)>.12;c.fillStyle=f?'#8dff3a':'#2d5a1a';c.fillRect(9,58,1,42);c.fillRect(18,58,1,42);
    for(let i=0;i<5;i++){c.fillRect(11,61+i*8,6,1);c.fillRect(11+(i*2)%5,61+i*8,1,5);if(i%2)c.fillRect(12,65+i*8,5,1);else c.fillRect(16,62+i*8,1,4)}
    const s=Math.floor(t*2)%3;c.fillStyle='#ff3fa0';for(let i=0;i<3;i++){c.globalAlpha=i==s?1:.3;c.fillRect(54+i*5,76,3,6)}c.globalAlpha=1;
    for(let i=0;i<70;i++){const X=hash(i,1)*cw,Y=(hash(i,2)*ch+t*(50+hash(i,3)*50))%(ch+8)-8;c.fillStyle='rgba(170,150,255,.55)';c.fillRect(Math.round(X),Math.round(Y),1,3+(i%4))}}
  else for(let i=0;i<6;i++){const X=(8+i*6+t*7)%84-6,Y=34+Math.sin(i*2)*6,f=Math.round(Math.sin(t*14+i)*1.4);c.fillStyle='#3a2038';c.fillRect(X|0,Y|0,1,1);c.fillRect((X|0)-1,(Y|0)-f,1,1);c.fillRect((X|0)+1,(Y|0)-f,1,1)}
}
function draw(t){
  city(n,0,t);city(d,1,t);
  const m=small(cw,ch);m.lineWidth=23;m.lineCap='round';m.strokeStyle='#fff';let wx=20,wy=SY[0];
  SW.forEach((s,k)=>{const p=pr(t,s,s+.6);if(t>=s){const a=k%2?cw+4:-4,b=k%2?-4:cw+4;wx=lerp(a,b,p);wy=SY[k];m.beginPath();m.moveTo(a,wy);m.lineTo(wx+.01,wy);m.stroke()}});
  if(t>7)disc(m,24,62,130*pr(t,7,7.35,outC),'#fff');
  d.globalCompositeOperation='destination-in';d.drawImage(m.canvas,0,0);d.globalCompositeOperation='source-over';n.drawImage(d.canvas,0,0);
  const Y=Math.round(t<2.5?kf(t,[[0,-30],[.7,-10],[1.7,56,back]]):t<7?kf(t,[[2.5,56],[3.2,56],[3.5,76,back],[4.2,76],[4.5,94,back],[5.2,94],[5.5,112,back]]):kf(t,[[7,112],[7.6,94,back]])),X=Math.round(53+(t>2.5&&t<6.3?(clamp(wx,8,64)-36)*.1:0));
  const box=(a,b,w,h,c)=>{n.fillStyle=c;n.fillRect(a,b,w,h)};
  box(X-15,0,1,Math.max(0,Y+14),'#b9a8ff');box(X+15,0,1,Math.max(0,Y+14),'#b9a8ff');
  box(X-11,Y-17,23,31,'#0a0414');box(X-7,Y-15,15,11,'#f4f0ff');box(X-10,Y-3,21,16,'#ff3fa0');box(X-1,Y-20,3,5,'#ffc62e');box(X-6,Y+2,13,2,'#ffc62e');
  const look=t>7.2||(t>2.4&&wx<40)?-2:0,blink=(t>1.95&&t<2.1)||(t>7.75&&t<7.9);box(X-5,Y-12,11,5,'#0a0414');if(!blink){box(X-3+look,Y-11,2,3,'#8dff3a');box(X+2+look,Y-11,2,3,'#8dff3a')}
  box(X-17,Y+13,35,4,'#8a7ad0');
  if(t>2.4&&t<6.3){const hx=clamp(wx,3,cw-4);for(const [c,w] of [['#0a0414',7],['#ffffff',4]]){n.strokeStyle=c;n.lineWidth=w;n.lineCap='round';n.beginPath();n.moveTo(X+clamp((wx-X)/8,-1,1)*9,Y+1);n.lineTo(hx,wy+4);n.stroke()}box(Math.round(hx)-3,wy-13,7,27,'#0a0414');box(Math.round(hx)-2,wy-12,5,25,'#ffc62e')}
  else if(t>=6.3){box(X-15,Y-9,5,19,'#0a0414');box(X-14,Y-8,3,17,'#ffc62e')}
  const z=kf(t,[[7.2,1],[7.9,1.3]]),ox=lerp(0,37-cw/2/1.3,(z-1)/.3),oy=lerp(0,72-ch/2/1.3,(z-1)/.3);
  if(t>8){const F={N:'10011101101110011001',I:'111010010010111',G:'011100101101011',H:'101101111101101',T:'111010010010010',S:'011100010001110',F:'111100110100100'};let tx=17;[...'NIGHT SHIFT'].forEach((c,i)=>{const w=c=='N'?4:3;if(F[c]&&t>8+i*.02)[...F[c]].forEach((b,j)=>{if(b=='1')box(tx+j%w,36+Math.floor(j/w),1,1,'#4a0d3c')});tx+=c==' '?4:w+1})}
  const S=15*z;
  const a=n.getImageData(0,0,cw,ch).data;x.fillStyle='#07040f';x.fillRect(0,0,W,H);x.font=`bold ${19*z}px Menlo,monospace`;x.textAlign='center';x.textBaseline='middle';
  for(let j=0;j<ch;j++)for(let i=0;i<cw;i++){const PX=(i-ox)*S,PY=(j-oy)*S;if(PX<-S||PX>W||PY<-S||PY>H)continue;const o=(j*cw+i)*4,R=a[o],G=a[o+1],Bb=a[o+2],l=(R*.35+G*.5+Bb*.15)/255;const c=RAMP[clamp(Math.floor(Math.pow(l,.7)*16),0,15)];
    x.fillStyle=`rgba(${R},${G},${Bb},${.42+.5*l*l})`;x.fillRect(PX,PY,S+.5,S+.5);if(c!=' '){const k=1.35;x.fillStyle=`rgb(${Math.min(255,R*k+20)|0},${Math.min(255,G*k+20)|0},${Math.min(255,Bb*k+20)|0})`;x.fillText(c,PX+S/2,PY+S*.53)}}
}
