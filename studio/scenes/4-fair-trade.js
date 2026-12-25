const WARP=[[0,0.45],[0.45,0.9],[1,1.5],[3.9,5.1],[4.4,5.75],[5.1,6.7],[5.5,7.15],[6.2,7.65],[7.2,8],[9,9.8]];
const DUR=9,K='#1b1a22',GY=1440,BGc=['#f4b8c4','#5cc6b4','#f7c948','#7d6be0','#ff7a4d'],ST=['#d8345f','#0f6f73','#d9562b','#f2e9d8','#3a2a6b'];
const TR=[.9,2.3,3.7,5.1,6.7],MV=[1.5,2.9,4.3,5.75];
const eye=(X,Y,r,lx=0,shut=0)=>{if(shut){x.strokeStyle=K;x.lineWidth=7;x.lineCap='round';x.beginPath();x.arc(X,Y+4,r*.7,Math.PI,TAU);x.stroke();return}disc(x,X,Y,r,'#fff');disc(x,X+lx*r*.35,Y,r*.5,K)};
function item(k,X,Y,s=1,r=0,t=0){x.save();x.translate(X,Y);x.rotate(r);x.scale(s,s);
  if(k==0){x.fillStyle='#8b8fa3';x.beginPath();x.ellipse(0,0,48,40,0,0,TAU);x.fill();x.save();x.clip();x.strokeStyle='#ff2f7e';x.lineWidth=17;x.beginPath();x.moveTo(-30,48);x.quadraticCurveTo(-6,0,26,-48);x.stroke();x.restore();disc(x,-22,-14,8,'#b9bccb');disc(x,14,8,6,'#6d7085')}
  if(k==1){x.fillStyle='#ffd84a';x.beginPath();x.moveTo(-52,34);x.quadraticCurveTo(-34,20,-32,-10);x.arc(0,-14,32,Math.PI,0);x.quadraticCurveTo(34,20,52,34);x.fill();disc(x,0,42,12,K)}
  if(k==2){rr(x,-42,-52,84,104,20,'#d6f5f2');x.fillStyle='#ff5d8f';x.beginPath();x.arc(0,-6+Math.sin(t*6)*6,24,Math.PI,0);x.fill();for(let i=-1;i<2;i++)x.fillRect(i*15-3,-6+Math.sin(t*6)*6,6,30);rr(x,-34,-66,68,18,6,K)}
  if(k==3){disc(x,0,0,54,'#fff3c4');disc(x,-16,-14,11,'#e6d08a');disc(x,18,6,15,'#e6d08a');disc(x,-10,26,8,'#e6d08a')}
  x.restore()}
function hero(X,Y,s,t,joy,shut){x.save();x.translate(X,Y);x.scale(s*(1+joy*.07*Math.sin(t*25)),s*(1-joy*.07*Math.sin(t*25)));
  x.fillStyle='#fff';x.beginPath();x.moveTo(-95,0);x.lineTo(-95,-70);x.arc(0,-70,95,Math.PI,0);x.lineTo(95,0);x.fill();x.fillStyle=K;for(let i=0;i<4;i++)x.fillRect(-72+i*42,0,18,16);
  for(let i=0;i<3;i++)rr(x,-95,-46+i*16,190,7,0,'#d8345f');
  x.fillStyle=K;if(shut){eye(-6,-95,17,0,1);eye(48,-95,17,0,1)}else{disc(x,-6,-95,14,K);disc(x,48,-95,14,K);disc(x,-2,-100,5,'#fff');disc(x,52,-100,5,'#fff')}x.restore()}
function trader(i,X,Y,t,b,sad){x.save();x.translate(X,Y);x.scale(1+b*.08,1-b*.1);
  if(i==0)for(let k=0;k<3;k++){const w=150-k*34,y=-k*125;poly(x,[[-w,y],[w,y],[0,y-190]],[ '#1f7a8c','#f0803c','#1f7a8c'][k]);eye(0,y-68,28,-1)}
  if(i==1){x.strokeStyle=K;x.lineWidth=14;for(const k of[-1,0,1]){x.beginPath();x.moveTo(k*50,-330);x.lineTo(k*80+Math.sin(t*4+k)*8,0);x.stroke()}rr(x,-130,-540,260,220,40,'#fbf0d9');for(let k=0;k<5;k++)eye(-88+k*44,-440+(k%2)*46,20,-1);rr(x,-60,-585,120,50,0,'#d8345f')}
  if(i==2){x.strokeStyle='#3d5afe';x.lineWidth=88;x.beginPath();x.arc(0,-230+Math.sin(t*4)*14,150,0,TAU);x.stroke();eye(0,-230+Math.sin(t*4)*14,64,-1);x.strokeStyle='#ff5d8f';x.lineWidth=16;x.setLineDash([40,54]);x.beginPath();x.arc(0,-230+Math.sin(t*4)*14,150,t,t+TAU);x.stroke()}
  if(i==3)for(let k=0;k<26;k++){const a=k*2.4,r=26*Math.sqrt(k),q=Math.sin(t*5+k)*9;disc(x,Math.cos(a)*(r*1.1+q),-230+Math.sin(a)*(r*1.5+q),k%3?30:38,['#ff7a4d','#f7c948','#5cf0c8'][k%3]);if(k%6==0)eye(Math.cos(a)*(r*1.1+q),-230+Math.sin(a)*(r*1.5+q),17,-1)}
  if(i==4){rr(x,-230,-720,460,720,[230,230,0,0],'#2ec4a6');for(let k=0;k<5;k++)poly(x,[[-200+k*92,0],[-154+k*92,-60],[-108+k*92,0]],'#1b8f80');eye(-90,-500,46,-1);eye(90,-500,46,-1);x.strokeStyle=K;x.lineWidth=12;x.lineCap='round';x.beginPath();x.arc(0,-400,sad?55:70,.2,Math.PI-.2);x.stroke()}
  x.restore()}
function draw(t){
  const cl=t>7.15;shot(cl?kf(t,[[7.15,362],[7.95,362],[8.2,385]]):535,cl?kf(t,[[7.15,1345],[7.95,1345],[8.2,1290]]):1025,cl?kf(t,[[7.15,2.6],[7.95,2.7],[8.2,2.1]]):1.3);
  let cam=0;MV.forEach(m=>cam+=pr(t,m,m+.38,p=>back(p)));cam*=W;
  for(let i=0;i<6;i++){const X=i*W-cam,c=Math.min(i,4);if(X>W||X<-W-60)continue;
    x.fillStyle=BGc[c];x.fillRect(X-1,0,W+2,H);if(i==0){x.fillRect(X-200,0,220,H)}
    for(let k=0;k<5;k++){const q=hash(i,k)*W;x.fillStyle='rgba(255,255,255,.2)';if(c%2)x.fillRect(X+q*.85,300+k*120,110,110);else disc(x,X+q,380+k*130,60,'rgba(255,255,255,.2)')}
    x.fillStyle=mix(ST[c],K,.35);x.fillRect(X-1,GY+16,W+2,H);
    if(c<4){for(let k=0;k<6;k++){x.fillStyle=k%2?'#fff':ST[c];x.beginPath();x.moveTo(X+440+k*96,640);x.lineTo(X+536+k*96,640);x.lineTo(X+536+k*96,730);x.arc(X+488+k*96,730,48,0,Math.PI);x.fill()}}
    const b=t>TR[c]&&t<TR[c]+.7?Math.sin((t-TR[c])*18)*Math.exp(-(t-TR[c])*5):0;if(i<5)trader(c,X+(c==4?760:745),c<4?GY-100:GY+16,t,b,t<6.7);
    if(c<4){rr(x,X+500,GY-120,540,136,0,ST[c]);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(X+500,GY-120,540,20)}
  }
  const perch=t>5.7;
  if((t>1.05&&t<2.6)||(t>3.2&&t<5.3)||perch){const X=perch?4*W-cam+760:t<2.7?kf(t,[[1.05,60],[1.5,572],[2,700],[2.6,1150]]):lerp(20,1080,(t-3.2)/2.1),Y=perch?GY-722:t<2.7?kf(t,[[1.05,430],[1.5,GY-285],[2,570],[2.6,530]]):540+Math.sin(t*5)*20,f=perch?-10:Math.sin(t*24)*46;poly(x,[[X-20,Y],[X-70,Y-f-20],[X+30,Y-10]],K);poly(x,[[X-54,Y-8],[X+48,Y-20],[X+86,Y],[X+40,Y+22]],K);eye(X+42,Y-4,10,1);if(!perch){x.strokeStyle=K;x.lineWidth=5;x.beginPath();x.moveTo(X,Y+10);x.lineTo(X,Y+80);x.stroke();if(t>=1.5)item(0,X,Y+110,1)}}
  const mv=MV.some(m=>t>m&&t<m+.38),joy=(t>7&&t<9)?1:TR.some(q=>t>q+.35&&t<q+.6)?.8:0;
  const hop=mv?-90*Math.abs(Math.sin(t*16)):t>8?-60*Math.abs(Math.sin((t-8)*9)):0,HX=270;
  hero(HX,GY+hop,1.2,t,joy,t>8.05);
  const hold=[HX+165,GY-120+hop],give=i=>[i==4?640:572,i==4?GY-250:GY-175];
  let have=0;TR.forEach((q,i)=>{if(t>=q+.42)have=i==4?0:i+1});
  const act=TR.findIndex(q=>t>=q&&t<q+.42);
  TR.forEach((q,i)=>{const cx=i*W-cam,G=give(i),nxt=i==4?0:i+1,mine=i;if(Math.abs(cx)>W)return;
    if(act==i){const p=pr(t,q,q+.42),a=Math.sin(p*Math.PI);item(mine,lerp(hold[0],G[0],p),lerp(hold[1],G[1],p)-300*a,1,p*TAU,t);item(nxt,lerp(G[0],hold[0],p),lerp(G[1],hold[1],p)-90*a,1,-p*TAU,t)}
    else if(!(i==0&&t>=1.5))item(t<q?nxt:mine,G[0]+cx,G[1],1,0,t)});
  if(act<0){
    if(t<7.65)item(have,...hold,1,t>7.15?Math.sin(t*50)*.16:0,t);
    else{const p=pr(t,7.65,7.95,back);item(0,hold[0]-75*p,GY-8,.5*p,-.7);item(0,hold[0]+75*p,GY-8,.5*p,.9);hero(hold[0]+20,GY+(t>8?-46*Math.abs(Math.sin((t-8)*12)):0),.5*p,t,1,t>8.05);
      if(t<8)for(let i=0;i<12;i++){const a=-1.9+i/11*2.2,r=110+(t-7.65)*420;x.save();x.translate(hold[0]+Math.cos(a)*r,hold[1]+Math.sin(a)*r);x.rotate(a);x.fillStyle=i%2?'#fff':K;x.fillRect(0,-6,44,12);x.restore()}}
  }
  x.setTransform(1,0,0,1,0,0);
  if(t>7.95){const y=lerp(-480,0,pr(t,7.95,8.2,back));x.fillStyle='#d8345f';x.fillRect(0,y-60,W,312);[...'FAIR TRADE'].forEach((c,i)=>{const X=i*108;x.fillStyle=i%2?'#fff':'#d8345f';x.beginPath();x.moveTo(X,y+250);x.lineTo(X+108,y+250);x.lineTo(X+108,y+420);x.arc(X+54,y+420,54,0,Math.PI);x.fill();x.fillStyle=i%2?'#d8345f':'#fff';x.font='900 104px "Arial Black",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(c,X+54,y+368)})}
}
