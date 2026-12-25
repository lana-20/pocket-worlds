const WARP=[[0,0.65],[0.15,0.8],[2.7,4.2],[2.9,4.5],[3.4,5],[3.6,5.2],[4.3,5.9],[4.9,6.5],[6.2,7.49],[6.22,7.5],[7.1,8],[9,9.6]];
const DUR=9,gw=135,gh=240,g=small(gw,gh),PAL=['#120b1e','#40204f','#96405c','#e8894a','#ffeab5'].map(hex),CY='#5ff0dc';
const B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const F={H:'101101111101101',A:'010101111101101',L:'100100100100111',F:'111100110100100',W:'101101111111101',Y:'101101010010010',K:'101101110101101',M:'101111111101101',0:'111101101101111',1:'010110010010111',2:'111001111100111',3:'111001111001111',4:'101101111001001',5:'111100111001111',6:'111100111101111',7:'111001010010010',8:'111101111101111',9:'111101111001111',' ':'000000000000000'};
const px=(s,X,Y,k,col)=>{g.fillStyle=col;[...s].forEach((c,i)=>[...F[c]].forEach((b,j)=>{if(b=='1')g.fillRect(X+(i*4+j%3)*k,Y+Math.floor(j/3)*k,k,k)}))};
const gr=v=>{v=Math.round(clamp(v)*255);return`rgb(${v},${v},${v})`};
function dither(){const d=g.getImageData(0,0,gw,gh),a=d.data;for(let i=0,p=0;i<a.length;i+=4,p++){const X=p%gw,Y=(p/gw)|0,l=a[i]/255*4,c=PAL[clamp(Math.floor(l+(B[(Y%4)*4+X%4]+.5)/16),0,4)];a[i]=c[0];a[i+1]=c[1];a[i+2]=c[2]}g.putImageData(d,0,0)}
const glow=(X,Y,r,a)=>{const q=g.createRadialGradient(X,Y,0,X,Y,r);q.addColorStop(0,`rgba(255,255,255,${a})`);q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,gw,gh)};
function drill(X,Y,dir,t,spin,col,lamp){
  g.save();g.translate(Math.round(X),Math.round(Y));g.scale(2,2*dir);
  g.fillStyle=col;g.fillRect(-7,-20,14,18);g.fillStyle='#120b1e';g.fillRect(-4,-16,8,7);g.fillStyle=lamp?'#ffffff':'#40204f';g.fillRect(-2,-14,4,3);
  g.fillStyle='#120b1e';g.fillRect(-7,-4,14,1);
  for(let i=0;i<12;i++){const w=Math.round(7-i*.55);g.fillStyle=(i+Math.floor(spin))%4<2?'#ffeab5':col;g.fillRect(-w,-2+i,w*2,1)}
  g.restore()}
function draw(t){
  t=Math.floor(t*15)/15;g.globalAlpha=1;
  if(t<7.5){
    const D=kf(t,[[0,-20],[.8,-20],[4.2,620,p=>p*p*(2-p)],[6.4,620]]),sy=kf(t,[[0,140],[1.2,96],[4.2,96],[5.4,78]]),jit=t>.8&&t<4.2?Math.round((hash(t*15)-.5)*2):0,top=sy-D;
    g.fillStyle=gr(.05);g.fillRect(0,0,gw,gh);
    if(top>0){for(let y=0;y<top;y++){g.fillStyle=gr(.02+.42*(y/150)**2);g.fillRect(0,y,gw,1)}
      disc(g,92,48+top-150,24,gr(.62));disc(g,84,42+top-150,20,gr(.85));g.strokeStyle=gr(.95);g.lineWidth=2;g.beginPath();g.ellipse(92,48+top-150,40,7,-.35,-.3,Math.PI+.3);g.stroke()}
    for(let i=0;i<18;i++){const y0=top+i*50;if(y0>gh||y0<-70)continue;const b=i%2?.05+hash(i,9)*.1:.36+hash(i,9)*.2;
      g.fillStyle=gr(b);g.beginPath();g.moveTo(0,gh);for(let X=0;X<=gw;X+=3)g.lineTo(X,y0+(i?Math.sin(X*.07+i*2)*5:Math.sin(X*.05)*2));g.lineTo(gw,gh);g.fill();
      for(let q=0;q<7;q++){const X=hash(i,q)*gw,Y=y0+12+hash(q,i)*32,k=i%4;
        if(k==0)disc(g,X,Y,1+hash(i,q+9)*4,gr(b+.18));
        else if(k==1&&q<3){g.strokeStyle=gr(b+.35);g.lineWidth=1.3;g.beginPath();for(let a=0;a<14;a+=.4)g.lineTo(X+Math.cos(a)*a*.6,Y+Math.sin(a)*a*.6);g.stroke()}
        else if(k==2)poly(g,[[X,Y-9],[X+4,Y],[X,Y+7],[X-4,Y]],gr(b+.4));
        else if(k==3){g.fillStyle=gr(b-.14);g.fillRect(X-8,Y,16,2)}}}
    g.fillStyle=gr(.04);g.fillRect(50,top,35,Math.max(0,sy-top));
    if(t>.8)glow(67,sy+10,62,.38);
    const oy=kf(t,[[0,gh+50],[5.2,gh+30],[6,sy+104],[6.4,sy+62,outC]]);
    if(t>5){glow(67,oy-6,20+55*pr(t,5,6),.65*pr(t,5,6))}
    if(t>5.9){g.fillStyle=gr(.04);g.fillRect(50,sy,35,gh)}
    dither();
    if(t>5.2)drill(67,oy,-1,t,t<6.4?t*15:0,CY,(t>6.85&&t<7.05)||t>7.25);
    drill(67+jit,sy,1,t,t>.8&&t<4.2?t*15:0,'#e8894a',t<4.2||(t>6.5&&t<6.8)||t>7.1);
    if(t>.8&&t<4.2)for(let i=0;i<9;i++){const a=(t*3+hash(i))%1;g.fillStyle='#ffeab5';g.fillRect(Math.round(67+(i%2?1:-1)*(16+a*24)),Math.round(sy+4-a*22+a*a*20),1+(i%3==0),1)}
    for(const p of[4.5,4.75,5])if(t>=p&&t<p+.4){g.strokeStyle=CY;g.lineWidth=2;g.beginPath();g.arc(67,sy+130,Math.max(1,(t-p)*230),-2.3,-.84);g.stroke()}
    if(t>5.9&&t<6.6)for(let i=0;i<34;i++){const a=t-5.9,an=hash(i)*TAU;g.fillStyle=i%2?'#ffeab5':CY;g.fillRect(Math.round(67+Math.cos(an)*a*90*hash(i,2)),Math.round(sy+34+Math.sin(an)*a*90*hash(i,3)+a*a*60),3,3)}
    if(t>.8&&t<6.35){g.fillStyle='#120b1e';g.fillRect(6,35,36,11);px(String(Math.floor(Math.max(0,D)*10.2)).padStart(4,'0')+' KM',9,38,2/2,'#ffeab5')}
  }else{
    const z=kf(t,[[7.5,1.25],[9,1,outC]]),X=67,Y=126;g.fillStyle=gr(.03);g.fillRect(0,0,gw,gh);
    for(let i=0;i<60;i++){g.fillStyle=gr(hash(i,5));g.fillRect(hash(i,1)*gw,hash(i,2)*gh,1,1)}
    for(let i=0;i<7;i++)disc(g,X,Y,(54-i*7.5)*z,gr([.8,.42,.55,.3,.46,.62,.85][i]));dither();
    g.fillStyle='#120b1e';g.fillRect(X-2,Y-56*z,5,112*z);g.fillStyle='#e8894a';g.fillRect(X-1,Y-56*z,3,56*z-3);g.fillStyle=CY;g.fillRect(X-1,Y+3,3,56*z-3);
    const b=Math.floor(t*4)%2;disc(g,X+.5,Y-4,b?4:2,'#ffeab5');disc(g,X+.5,Y+4,b?2:4,'#ffffff');
    if(t>8){const o=Math.round(40*(1-pr(t,8,8.25,outC)));for(const s of[0,1]){g.save();g.beginPath();g.rect(0,s?44+o:0,gw,s?gh:44-o);g.clip();px('HALFWAY',13,34+(s?o:-o),4,s?CY:'#e8894a');g.restore()}}
  }
  x.imageSmoothingEnabled=false;const z=t<6.35||t>=7.5?1:t<6.45?1.25:1.5,sw=gw/z,sh=gh/z;x.drawImage(g.canvas,(gw-sw)/2,z==1?0:109-sh/2,sw,sh,0,0,W,H);
}
