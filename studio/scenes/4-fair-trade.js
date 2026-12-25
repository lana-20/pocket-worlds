const WARP=[[0,0.45],[0.45,0.9],[1,1.5],[3.9,5.1],[4.4,5.75],[5.1,6.7],[5.5,7.15],[6.2,7.65],[7.2,8],[9,9.8]];
const DUR=9,INK='#24170f',GOLD='#e3b23c',PALE='#f6dd8c',GY=1500,TR=[.9,2.3,3.7,5.1,6.7],MV=[1.5,2.9,4.3,5.75];
const pick=(a,n)=>a[Math.floor(n*a.length)%a.length];
const line=(c,pts,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke()};
const spiral=(c,X,Y,r,dir,col,w,a0=0)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();for(let a=0;a<=TAU*2.6;a+=.16){const q=r*a/(TAU*2.6);c.lineTo(X+Math.cos(a*dir+a0)*q,Y+Math.sin(a*dir+a0)*q)}c.stroke()};
const rings=(c,X,Y,r,cols)=>cols.forEach((k,i)=>disc(c,X,Y,r*(1-i/cols.length),k));
const almond=(c,X,Y,w,iris)=>{c.fillStyle='#fbf3df';c.strokeStyle=INK;c.lineWidth=w*.07;c.beginPath();c.moveTo(X-w,Y);c.quadraticCurveTo(X,Y-w*.95,X+w,Y);c.quadraticCurveTo(X,Y+w*.95,X-w,Y);c.fill();c.stroke();rings(c,X,Y,w*.42,[iris,INK])};
const blossom=(c,X,Y,r,col,mid)=>{for(let i=0;i<6;i++)disc(c,X+Math.cos(i/6*TAU)*r*.62,Y+Math.sin(i/6*TAU)*r*.62,r*.42,col);disc(c,X,Y,r*.36,mid)};
const PAT={
  blocks(c,x0,y0,w,h,s){c.fillStyle='#c9962f';c.fillRect(x0,y0,w,h);let y=y0,j=0;while(y<y0+h){const rh=34+hash(j,s)*46;let X=x0,i=0;while(X<x0+w){const rw=20+hash(i,j+s)*44,k=pick([INK,'#f4ead2','#a9adb0',GOLD,INK,'#6d7176'],hash(i*3,j*5+s));c.fillStyle=k;c.fillRect(X+3,y+3,rw-6,rh-6);if(hash(i,j*7+s)>.5){c.fillStyle=k==INK?PALE:INK;c.fillRect(X+rw*.32,y+rh*.28,rw*.34,rh*.42)}X+=rw;i++}y+=rh;j++}},
  eyes(c,x0,y0,w,h,s){c.fillStyle='#1f6a63';c.fillRect(x0,y0,w,h);for(let j=0;j*62<h+60;j++)for(let i=0;i*92<w+90;i++){const X=x0+i*92+(j%2)*46,Y=y0+j*62;poly(c,[[X-46,Y+31],[X,Y-2],[X+46,Y+31]],pick([GOLD,'#134a4a','#c98f2c'],hash(i,j+s)));almond(c,X,Y+4,27,pick(['#2d5fa6','#c4452f','#7a3f86'],hash(i+4,j+s)))}},
  spirals(c,x0,y0,w,h,s){c.fillStyle='#7e2a24';c.fillRect(x0,y0,w,h);for(let j=0;j*70<h+70;j++)for(let i=0;i*78<w+78;i++){const X=x0+i*78+(j%2)*39,Y=y0+j*70;disc(c,X,Y,35,pick(['#93352b','#5f1d22','#a8482c'],hash(i,j+s)));spiral(c,X,Y,30,hash(i,j)>.5?1:-1,pick([GOLD,PALE],hash(i+2,j+s)),5,hash(j,i)*6)}},
  blooms(c,x0,y0,w,h,s){c.fillStyle='#d98a2b';c.fillRect(x0,y0,w,h);for(let i=0;i<w*h/1500;i++){const X=x0+hash(i,s)*w,Y=y0+hash(i,s+1)*h,r=13+hash(i,s+2)*20;if(i%3)rings(c,X,Y,r,pick([['#c4452f',PALE,'#2d5fa6'],['#f6dd8c','#7a3f86','#f4ead2'],['#2f7d6b',GOLD,'#c4452f'],['#f4ead2','#d9647a',GOLD]],hash(i,s+3)));else blossom(c,X,Y,r*1.1,pick(['#f4ead2','#d9647a','#8fb7d9'],hash(i,s+4)),GOLD)}},
  stars(c,x0,y0,w,h,s){c.fillStyle='#202c57';c.fillRect(x0,y0,w,h);for(let j=0;j*54<h+54;j++)for(let i=0;i*54<w+54;i++){const X=x0+i*54+27,Y=y0+j*54+27,k=hash(i,j+s);if(k<.4){c.strokeStyle=GOLD;c.lineWidth=4;c.strokeRect(X-20,Y-20,40,40);disc(c,X,Y,8,PALE)}else if(k<.7)poly(c,[[X,Y-24],[X+15,Y],[X,Y+24],[X-15,Y]],pick(['#8fb7d9',GOLD,'#f4ead2'],hash(j,i)));else rings(c,X,Y,22,['#45568f','#202c57',GOLD])}},
  quilt(c,x0,y0,w,h,s){const K=['blooms','blocks','spirals','eyes','stars'];let y=y0,j=0;while(y<y0+h){let X=x0-hash(j,s)*120,i=0;while(X<x0+w){const rw=140+hash(i,j+s)*90;c.save();c.beginPath();c.rect(X,y,rw,190);c.clip();PAT[K[(i+j*2)%5]](c,X,y,rw,190,i+j*3);c.restore();c.strokeStyle=GOLD;c.lineWidth=9;c.strokeRect(X,y,rw,190);X+=rw;i++}y+=190;j++}}
};
const robePath=(c,w,h)=>{c.beginPath();c.moveTo(-w*.12,-h);c.bezierCurveTo(-w*.42,-h*.9,-w*.3,-h*.45,-w*.5,0);c.quadraticCurveTo(0,h*.05,w*.5,0);c.bezierCurveTo(w*.33,-h*.45,w*.42,-h*.9,w*.12,-h);c.closePath()};
const mkRobe=(w,h,k,s)=>{const g=small(w+60,h+100);g.translate(w/2+30,h+30);g.save();robePath(g,w,h);g.clip();PAT[k](g,-w/2,-h,w,h+60,s);
  const q=g.createLinearGradient(-w/2,0,w/2,0);q.addColorStop(0,'rgba(36,23,15,.34)');q.addColorStop(.3,'rgba(255,240,190,.12)');q.addColorStop(1,'rgba(36,23,15,.3)');g.fillStyle=q;g.fillRect(-w/2,-h,w,h+60);g.restore();
  robePath(g,w,h);g.strokeStyle=INK;g.lineWidth=16;g.stroke();g.strokeStyle=GOLD;g.lineWidth=9;g.stroke();return g.canvas};
const HERO=mkRobe(330,440,'blooms',3);
const T=[{w:500,h:900,k:'blocks',skin:'#cbd2ae',hair:'#2d2a26'},{w:520,h:930,k:'eyes',skin:'#e9bf9c',hair:'#8c3a1e',third:1},{w:540,h:900,k:'spirals',skin:'#aabfd6',hair:'#23233f'},{w:520,h:940,k:'stars',skin:'#a5704e',hair:'#1c1310'},{w:680,h:960,k:'quilt',skin:'#f0cfae',hair:'#a4521f',s:1.35}].map((o,i)=>({s:1.15,...o,img:mkRobe(o.w,o.h,o.k,i*7+1)}));
const TINT=['#d3a137','#a99a45','#cf8f45','#1f2a4d','#dfae3d'];
const GROUND=(()=>{const g=small(W*5,H);
  for(let s=0;s<5;s++){for(let j=0;j<27;j++)for(let i=0;i<15;i++){const v=hash(i+s*20,j);g.fillStyle=mix(TINT[s],v>.5?(s==3?'#3b4a80':'#f7dc86'):INK,Math.abs(v-.5)*(s==3?.4:.3));g.fillRect(s*W+i*72,j*72,73,73)}
    for(let i=0;i<13;i++)spiral(g,s*W+hash(i,s)*W,200+hash(i,s+9)*1100,60+hash(i,s+3)*90,i%2?1:-1,s==3?'rgba(227,178,60,.55)':'rgba(120,72,20,.32)',9,i);
    for(let i=0;i<150;i++){g.fillStyle=pick([PALE,'#fff3c9',s==3?GOLD:'#a56f1e'],hash(i,s+20));const q=5+hash(i,s+21)*12;g.fillRect(s*W+hash(i,s+22)*W,hash(i,s+23)*GY,q,q)}}
  g.fillStyle='#2f4a26';g.fillRect(0,GY-6,W*5,H);
  for(let i=0;i<2600;i++){const X=hash(i,40)*W*5,Y=GY+10+hash(i,41)*430,r=9+hash(i,42)*16;if(i%4)disc(g,X,Y,r*.8,pick(['#456b35','#2a5a3f','#6f8f3e','#1f3d22'],hash(i,43)));else blossom(g,X,Y,r,pick(['#f4ead2','#d9647a','#8fb7d9',GOLD,'#c4452f','#a77bc0'],hash(i,44)),i%8?GOLD:'#c4452f')}
  g.fillStyle=GOLD;g.fillRect(0,GY-14,W*5,10);
  for(let s=1;s<5;s++){g.fillStyle=INK;g.fillRect(s*W-34,0,68,GY-14);for(let j=0;j*58<GY-40;j++){g.fillStyle=pick([GOLD,'#f4ead2','#c4452f','#2f7d6b'],hash(j,s));g.fillRect(s*W-26,j*58+4,52,50);if(j%2)spiral(g,s*W,j*58+29,19,1,INK,4);else rings(g,s*W,j*58+29,18,[INK,PALE])}}
  return g.canvas})();
const FLK=Array.from({length:420},(_,i)=>[hash(i,60)*W*5,hash(i,61)*(GY-30),5+hash(i,62)*9,hash(i,63)*6]);
function face(X,Y,s,tilt,dir,o){
  x.save();x.translate(X,Y);x.rotate(tilt);x.scale(s,s);
  x.fillStyle=mix(o.skin,'#5a3426',.18);x.fillRect(-19,48,38,60);
  [[0,INK,44],[3,GOLD,38],[14,'#2456b8',38],[23,'#f4ead2',40],[31,GOLD,44]].forEach(([d,k,w],i)=>rr(x,-w+4,84+d,w*2-8,i?9:46,6,k));for(let i=-3;i<4;i++)disc(x,i*10,111,3.4,i%2?'#2456b8':'#c4452f');
  x.fillStyle=o.hair;x.beginPath();x.ellipse(-dir*12,-24,88,84,0,0,TAU);x.fill();disc(x,-dir*62,34,44,o.hair);
  for(let i=0;i<4;i++)spiral(x,-dir*(58-i*30),-62+(i%2)*14+(i==0?46:0),21,dir,'rgba(236,190,90,.55)',3.5,i);
  for(let i=0;i<6;i++)blossom(x,-dir*(80-i*29),-62-Math.sin(i/5*Math.PI)*42,14,pick(['#f4ead2','#d9647a','#8fb7d9','#e3b23c'],hash(i,o.w||5)),i%2?'#c4452f':GOLD);
  const q=x.createLinearGradient(-60*dir,-40,60*dir,60);q.addColorStop(0,mix(o.skin,'#5a3426',.3));q.addColorStop(.55,o.skin);q.addColorStop(1,mix(o.skin,'#ffffff',.3));
  x.fillStyle=q;x.beginPath();x.moveTo(-54,-22);x.bezierCurveTo(-54,-76,54,-76,54,-22);x.bezierCurveTo(56,28,32,76,dir*6,80);x.bezierCurveTo(-32,76,-56,28,-54,-22);x.fill();
  for(const k of[-1,1]){const ex=dir*10+k*24,b=x.createRadialGradient(ex,24,0,ex,24,20);b.addColorStop(0,'rgba(214,72,62,.42)');b.addColorStop(1,'rgba(214,72,62,0)');x.fillStyle=b;x.fillRect(ex-20,4,40,40);
    x.lineCap='round';x.strokeStyle=mix(o.hair,'#000000',.2);x.lineWidth=3.6;x.beginPath();x.moveTo(ex-13,-21);x.quadraticCurveTo(ex,-29,ex+13,-21);x.stroke();
    if(o.open){x.fillStyle='#fffaf0';x.beginPath();x.moveTo(ex-13,-2);x.quadraticCurveTo(ex,-14,ex+13,-2);x.quadraticCurveTo(ex,8,ex-13,-2);x.fill();disc(x,ex+dir*3,-3,6,'#3d6a63');disc(x,ex+dir*3,-3,3,INK);disc(x,ex+dir*3+2,-5,1.6,'#fff')}
    x.strokeStyle=INK;x.lineWidth=3.2;x.beginPath();x.moveTo(ex-14,-2);x.quadraticCurveTo(ex,o.open?-15:8,ex+14,-2);x.stroke();
    if(!o.open)for(let i=-1;i<2;i++)line(x,[[ex+i*7,2],[ex+i*9,9]],INK,2)}
  if(o.third)almond(x,dir*6,-46,12,'#2d5fa6');
  x.strokeStyle=mix(o.skin,'#5a2d1c',.55);x.lineWidth=2.8;x.beginPath();x.moveTo(dir*13,-8);x.quadraticCurveTo(dir*21,14,dir*20,22);x.quadraticCurveTo(dir*14,27,dir*7,24);x.stroke();
  const m=dir*10,u=o.joy?5:0;x.fillStyle='#b8342f';x.beginPath();x.moveTo(m-15,44-u);x.quadraticCurveTo(m-6,38,m,42);x.quadraticCurveTo(m+6,38,m+15,44-u);x.quadraticCurveTo(m,56+u,m-15,44-u);x.fill();line(x,[[m-13,44-u*.8],[m,46],[m+13,44-u*.8]],'#7c1d22',1.8);
  x.restore();
}
function arm(a,b,skin,col,s=1){
  const mx=(a[0]+b[0])/2,my=Math.max(a[1],b[1])+46*s;x.lineCap='round';
  for(const [k,w] of [[INK,66*s],[GOLD,56*s],[col,42*s]]){x.strokeStyle=k;x.lineWidth=w;x.beginPath();x.moveTo(...a);x.quadraticCurveTo(mx,my,b[0],b[1]);x.stroke()}
  const d=Math.sign(b[0]-a[0]);x.save();x.translate(b[0]+d*20*s,b[1]);x.scale(d*s,s);
  x.fillStyle=skin;x.beginPath();x.ellipse(8,0,27,15,-.1,0,TAU);x.fill();
  for(let i=0;i<4;i++){x.strokeStyle=mix(skin,'#5a2d1c',.35);x.lineWidth=12;x.beginPath();x.moveTo(22,-5+i*5);x.quadraticCurveTo(42,-4+i*6,54-i*4,-13+i*7);x.stroke();x.strokeStyle=skin;x.lineWidth=9;x.stroke()}
  x.strokeStyle=skin;x.lineWidth=10;x.beginPath();x.moveTo(4,-8);x.quadraticCurveTo(12,-22,24,-25);x.stroke();x.restore();
}
function shell(X,Y,s,r,half){
  x.save();x.translate(X,Y);x.rotate(r);x.scale(s,s);x.beginPath();if(half)x.rect(half<0?-80:0,-70,80,140);else x.rect(-80,-70,160,140);x.clip();
  x.beginPath();x.ellipse(0,0,56,46,0,0,TAU);x.fillStyle='#8c8f98';x.fill();x.save();x.clip();x.strokeStyle='#2456b8';x.lineWidth=20;x.beginPath();x.moveTo(-34,54);x.quadraticCurveTo(-6,0,30,-54);x.stroke();x.strokeStyle=PALE;x.lineWidth=4;x.stroke();x.restore();
  spiral(x,-28,-12,12,1,'#d8dade',3.5);spiral(x,30,16,10,-1,'#5b5e68',3.5);x.beginPath();x.ellipse(0,0,56,46,0,0,TAU);x.strokeStyle=INK;x.lineWidth=6;x.stroke();x.restore();
}
function item(k,X,Y,s=1,r=0,t=0){
  if(k==0)return shell(X,Y,s,r);
  x.save();x.translate(X,Y);x.rotate(r);x.scale(s*1.15,s*1.15);x.strokeStyle=INK;x.lineWidth=5;x.lineJoin='round';
  if(k==1){x.fillStyle='#f0c24a';x.beginPath();x.moveTo(-50,34);x.quadraticCurveTo(-32,18,-30,-10);x.arc(0,-14,30,Math.PI,0);x.quadraticCurveTo(32,18,50,34);x.closePath();x.fill();x.stroke();for(let i=-1;i<2;i++)almond(x,i*22,18,10,'#c4452f');spiral(x,0,-14,15,1,'#8a5a14',4);disc(x,0,42,10,INK)}
  if(k==2){rr(x,-40,-50,80,102,22,'#bfe0dc');x.stroke();{const u=-10+Math.sin(t*6)*5;x.lineCap='round';for(let i=-2;i<3;i++){x.strokeStyle=i%2?'#e3b23c':'#7a3f86';x.lineWidth=4;x.beginPath();for(let q=0;q<=36;q+=4)x.lineTo(i*9+Math.sin(q*.28+t*7+i)*3.5,u+q);x.stroke()}x.fillStyle='#7a3f86';x.beginPath();x.arc(0,u,25,Math.PI,0);x.closePath();x.fill();for(let i=-1;i<2;i++)disc(x,i*12,u-8,4,PALE);x.strokeStyle=INK;x.lineWidth=5}rr(x,-32,-64,64,17,5,GOLD);x.stroke()}
  if(k==3){disc(x,0,0,52,'#fbf0c8');spiral(x,-12,-10,24,1,'#d9b65c',5);spiral(x,22,16,15,-1,'#d9b65c',4);rings(x,-16,28,9,['#d9b65c','#fbf0c8']);x.beginPath();x.arc(0,0,52,0,TAU);x.stroke()}
  x.restore();
}
const wing=(w,h,s)=>{const g=small(w+30,h+30);g.translate(15,15);const p=()=>{g.beginPath();g.moveTo(0,h);g.bezierCurveTo(-w*.02,h*.45,w*.35,-h*.05,w*.86,0);g.bezierCurveTo(w*1.12,h*.3,w*.8,h*.95,0,h);g.closePath()};
  g.save();p();g.clip();PAT.blooms(g,0,0,w,h,s);g.fillStyle='rgba(227,178,60,.35)';g.fillRect(0,0,w,h);rings(g,w*.68,h*.36,h*.26,[INK,GOLD,'#2456b8','#f4ead2',INK]);spiral(g,w*.32,h*.68,h*.17,1,INK,9);spiral(g,w*.32,h*.68,h*.17,1,PALE,5);g.restore();
  p();g.strokeStyle=INK;g.lineWidth=15;g.stroke();g.strokeStyle=GOLD;g.lineWidth=8;g.stroke();return g.canvas};
const WU=wing(420,360,11),WL=wing(290,240,19);
function moth(X,Y,s,open,t){
  x.save();x.translate(X,Y);x.scale(s,s);const f=open*(.82+.18*Math.sin(t*9));
  for(const d of[-1,1]){x.save();x.scale(d*Math.max(.04,f),1);x.save();x.translate(4,20);x.rotate(.5);x.scale(1,-1);x.drawImage(WL,-15,-15-240);x.restore();x.drawImage(WU,-11,-15-350);x.restore()}
  for(let i=6;i>=0;i--)disc(x,0,14+i*21,25-i*2.6,i%2?INK:GOLD);
  for(const d of[-1,1]){x.strokeStyle=INK;x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(d*12,-52);x.quadraticCurveTo(d*22,-100,d*54,-112);x.stroke();spiral(x,d*62,-104,16,d,GOLD,6)}
  disc(x,0,-26,39,INK);disc(x,0,-26,33,'#f3d3b2');for(const d of[-1,1]){x.strokeStyle=INK;x.lineWidth=4;x.beginPath();x.arc(d*13,-27,6,Math.PI,TAU);x.stroke();disc(x,d*20,-15,5,'#e58d7c')}x.strokeStyle='#b8342f';x.beginPath();x.arc(0,-18,7,.2,Math.PI-.2);x.stroke();
  x.restore();
}
function bird(X,Y,t,perch){
  const f=perch?-.15:Math.sin(t*22)*.7;x.save();x.translate(X,Y);x.strokeStyle=GOLD;x.lineWidth=5;x.lineJoin='round';
  const P=(p,c)=>{poly(x,p,c);x.closePath();x.stroke()};
  P([[-96,-12],[-30,-22],[-24,8],[-104,20]],INK);x.fillStyle=INK;x.beginPath();x.ellipse(0,0,56,27,-.12,0,TAU);x.fill();x.stroke();disc(x,52,-20,21,INK);P([[68,-26],[104,-14],[66,-8]],'#c4452f');almond(x,54,-22,9,'#2d5fa6');
  x.save();x.translate(-4,-8);x.rotate(f);P([[-34,0],[-66,-96],[34,-8]],'#202c57');spiral(x,-22,-30,17,1,GOLD,4);x.restore();x.restore();
}
function draw(t){
  let cam=0;MV.forEach(m=>cam+=pr(t,m,m+.42));cam*=W;
  const cl=t>7.15,z=cl?kf(t,[[7.15,1.95],[7.65,2.1],[8.05,1]]):1;
  shot(cl?kf(t,[[7.65,405],[8.05,540]]):540,cl?kf(t,[[7.65,1050],[8.05,960]]):960,z);
  x.drawImage(GROUND,Math.round(-cam),0);
  FLK.forEach(([X,Y,s,p])=>{const sx=X-cam;if(sx<-20||sx>W)return;const a=Math.max(0,Math.sin((sx+Y*.5)/170-t*3.4+p*.25))**6;if(a<.04)return;x.fillStyle=`rgba(255,248,214,${a*.95})`;x.fillRect(sx,Y,s,s)});
  const give=[600,1010],hold=[432,1090],act=TR.findIndex(q=>t>=q&&t<q+.42);
  let have=0;TR.forEach((q,i)=>{if(t>=q+.42)have=i==4?0:i+1});
  T.forEach((o,i)=>{const X=i*W-cam+(i==4?800:790);if(X<-420||X>W+420)return;
    const sw=Math.sin(t*1.7+i)*.012,b=act==i?Math.sin(pr(t,TR[i],TR[i]+.42)*Math.PI):0,near=t>TR[i]-.45&&t<TR[i]+.75||i==4;
    x.save();x.translate(X,GY+18);x.transform(1,0,-sw,1,0,0);x.drawImage(o.img,-o.w/2-30,-o.h-30);x.restore();
    const hx=X-18-b*16,hy=GY+18-o.h-46*o.s;face(hx,hy,o.s,-.14-b*.08,-1,{...o,open:near,joy:i==4&&t>6.7});
    arm([X-o.w*.17,GY-o.h*.7],[give[0]+i*W-cam+34,give[1]+74-b*22],o.skin,pick(['#6d7176','#1f6a63','#93352b','#202c57','#d98a2b'],i/5+.01),1.05)});
  const perch=t>5.7;
  if((t>1.05&&t<2.7)||(t>3.2&&t<5.3)||perch){const X=perch?4*W-cam+965:t<2.8?kf(t,[[1.05,-60],[1.5,600],[2,760],[2.7,1240]]):lerp(-130,1220,(t-3.2)/2.1),Y=perch?650:t<2.8?kf(t,[[1.05,560],[1.5,900],[1.85,215],[2.7,190]]):330+Math.sin(t*4)*22;
    if(!perch){line(x,[[X,Y+20],[X,Y+72]],INK,5);if(t>=1.5)item(0,X,Y+112)}if(!cl||t>8)bird(X,Y,t,perch)}
  const mv=MV.some(m=>t>m&&t<m+.42),bob=mv?-26*Math.abs(Math.sin(t*15)):0,joy=t>7.1,lean=mv?.05:.02*Math.sin(t*2);
  x.save();x.translate(265,GY+36+bob);x.transform(1,0,-lean,1,0,0);x.drawImage(HERO,-195,-470);x.restore();
  const hero={skin:'#f1cda9',hair:'#b8491f',w:9,open:t<8.35,joy};face(268+lean*460,GY-452+bob,.98,joy?-.02:.08,1,hero);
  arm([310,GY-305+bob],[hold[0]-24,hold[1]+62+bob],hero.skin,'#c4452f',.82);
  TR.forEach((q,i)=>{const cx=i*W-cam,n=i==4?0:i+1;if(Math.abs(cx)>W)return;
    if(act==i){const p=pr(t,q,q+.42),a=Math.sin(p*Math.PI);item(i,lerp(hold[0],give[0],p),lerp(hold[1],give[1],p)-230*a,1,p*TAU,t);item(n,lerp(give[0],hold[0],p),lerp(give[1],hold[1],p)+20*a,1,-p*TAU,t)}
    else if(!(i==0&&t>=1.5))item(t<q?n:i,give[0]+cx,give[1],1,0,t)});
  if(act<0){if(t<7.65)item(have,hold[0],hold[1]+bob,1,t>7.15?Math.sin(t*50)*.14:0,t);
    else{const p=pr(t,7.65,7.95,outC),q=pr(t,7.7,8.25,back);shell(hold[0]-58*p,hold[1]+14*p,1,-.5*p,-1);shell(hold[0]+58*p,hold[1]+14*p,1,.5*p,1);
      const mx=lerp(hold[0],385,pr(t,7.75,8.2)),my=lerp(hold[1],745,pr(t,7.75,8.2))+Math.sin(t*3)*12;
      for(let i=0;i<30;i++){const a=i/30*TAU,r=60+pr(t,7.65,8.4,outC)*(300+hash(i,70)*380);if(t<8.6){x.fillStyle=pick([PALE,GOLD,'#fff3c9'],hash(i,71));x.globalAlpha=1-pr(t,8.1,8.6);const u=8+hash(i,72)*16;x.fillRect(mx+Math.cos(a)*r,my+Math.sin(a)*r,u,u);x.globalAlpha=1}}
      moth(mx,my,lerp(.2,.7,q),pr(t,7.72,8.2,back),t)}}
  if(t>7.95){x.setTransform(1,0,0,1,0,0);[...'FAIR TRADE'].forEach((c,i)=>{const q=t-7.95-i*.03;if(q<0)return;const X=60+i*96,Y=262-(q<.08?14:0),k=i%2;
    x.fillStyle=INK;x.fillRect(X-3,Y-3,102,156);x.fillStyle=c==' '?'#202c57':k?PALE:INK;x.fillRect(X+4,Y+4,88,142);x.strokeStyle=GOLD;x.lineWidth=6;x.strokeRect(X+7,Y+7,82,136);
    if(c==' ')return rings(x,X+48,Y+75,32,[GOLD,'#202c57','#f4ead2','#c4452f']);x.fillStyle=k?INK:PALE;x.font='bold 84px "Futura","Avenir Next",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(c,X+48,Y+80)})}
}
