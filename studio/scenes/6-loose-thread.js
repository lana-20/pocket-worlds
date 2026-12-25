const WARP=[[0,0],[9,9]];
const DUR=9,gw=54,gh=96,CS=20,g=small(gw,gh),BG='#2c4778',CR='#fbf1dc',YARN=['#f2b134','#ee6352','#fbf1dc','#f49ac1'];
const stripe=y=>YARN[((Math.floor(y/3)%4)+4)%4];
const cell=(X,Y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(X),Math.round(Y),w,h)};
const blob=(X,Y,r,col,ok)=>{for(let j=Math.floor(-r);j<=r;j++)for(let i=Math.floor(-r);i<=r;i++)if(i*i+j*j<=r*r+r*.6&&(!ok||ok(X+i,Y+j)))cell(X+i,Y+j,1,1,typeof col=='function'?col(X+i,Y+j):col)};
const FONT={L:'100100100100111',O:'111101101101111',S:'011100010001110',E:'111100110100111',T:'111010010010010',H:'101101111101101',R:'110101110101101',A:'010101111101101',D:'110101101101110'};
const PX=27,PY=54,PR=21,TOP=PY-PR,CY=57;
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
function ship(X,Y,t){
  const x0=Math.round(X/CS)-4,y0=Math.round(Y/CS)-6,A=['....R....','...RRR...','..WWWWW..','..WWWWW..','..WBBBW..','..WBBBW..','..WWWWW..','..WWWWW..','.RWWWWWR.','RRWWWWWRR','RR.YYY.RR'];
  A.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!='.')cell(x0+i,y0+j,1,1,{R:'#ee6352',W:CR,B:'#17263f',Y:'#f2b134'}[c])}));
  cell(x0+4,y0+4,1,1,'#8fd3e8');for(let k=0;k<3;k++)if(Math.floor(t*14+k)%2)cell(x0+3+k,y0+11,1,1+(k==1),'#f2b134');
}
function chick(t){
  const cold=t>3.2&&t<6.2?Math.round(Math.sin(t*46)*.6):0,X=PX+cold,knit=pr(t,5.2,6.9,lin)*28;
  const hop=t>7.1?-Math.round(2*Math.abs(Math.sin((t-7.1)*7))):0,Y=CY+hop;
  cell(X-6,Y+13,4,2,'#f2b134');cell(X+3,Y+13,4,2,'#f2b134');
  const wool=y=>Y+13-y<knit;
  blob(X,Y,13,(a,b)=>b>Y+2&&wool(b)?stripe(b-hop):b<Y-7&&wool(b)?stripe(b-hop+1):CR);
  if(knit>22){cell(X-11,Y-8,23,2,'#ee6352')}
  if(t>6.95)blob(X,Y-15,Math.round(3*pr(t,6.95,7.15,back)),'#f49ac1');
  const shut=t>7.15||(t>4.55&&t<4.68);
  for(const s of[-1,1]){const ex=X+s*5;if(shut&&t>7){cell(ex-1,Y-3,3,1,'#17263f');cell(ex-2,Y-2,1,1,'#17263f');cell(ex+2,Y-2,1,1,'#17263f')}else if(shut)cell(ex-1,Y-2,3,1,'#17263f');else{cell(ex-1,Y-4,3,4,'#17263f');cell(ex-1,Y-4,1,1,'#ffffff')}
    cell(X+s*8-1,Y,3,1,t<6.6?'#a9cdea':'#f49ac1')}
  cell(X-1,Y-1,3,2,'#f2b134');
}
function planet(t){
  const n=pr(t,.75,4.1,p=>lerp(p,p*p,.35))*(PR*2+1),row=Math.floor(n),f=n-row;
  for(let j=row;j<=PR*2;j++){const y=TOP+j,w=Math.floor(Math.sqrt(Math.max(0,PR*PR+PR*.6-(y-PY)**2)));let a=-w,b=w;
    if(j==row&&f>0){if(row%2)b=Math.round(lerp(w,-w,f));else a=Math.round(lerp(-w,w,f))}
    for(let i=a;i<=b;i++)cell(PX+i,y,1,1,hash(i+50,y)>.93?mix(stripe(y),'#17263f',.18):stripe(y))}
  const y=TOP+Math.min(row,PR*2),w=Math.sqrt(Math.max(0,PR*PR-(y-PY)**2));
  return[(PX+.5+(row%2?lerp(w,-w,f):lerp(-w,w,f)))*CS,(y+.5)*CS];
}
const from0=[PX*CS+10,(PY+PR)*CS];
function yarn(pts){
  if(pts.length<2)return;x.lineCap='round';x.lineJoin='round';
  const path=(a,b)=>{x.beginPath();for(let i=a;i<=b&&i<pts.length;i++)i==a?x.moveTo(pts[i][0],pts[i][1]):x.lineTo(pts[i][0],pts[i][1])};
  const runs=[];let r=null;pts.forEach((p,i)=>{if(p[3]){r=null;return}if(!r)runs.push(r=[i,i]);r[1]=i});
  for(const [a,b] of runs){path(a,b);x.strokeStyle='rgba(12,22,48,.4)';x.lineWidth=20;x.stroke()}
  for(const [a,b] of runs)for(let i=a;i<b;i+=6){path(i,Math.min(b,i+6));x.strokeStyle=YARN[Math.floor(pts[i][2]*2.2)%4];x.lineWidth=13;x.stroke()}
}
function knit(){
  const a=g.getImageData(0,0,gw,gh).data;
  for(let j=0;j<gh;j++)for(let i=0;i<gw;i++){const o=(j*gw+i)*4,k=.93+hash(i,j)*.1,X=i*CS,Y=j*CS,m=X+CS/2;
    const c=s=>`rgb(${a[o]*k*s|0},${a[o+1]*k*s|0},${a[o+2]*k*s|0})`;
    x.fillStyle=c(.62);x.fillRect(X,Y,CS,CS);
    poly(x,[[X+1,Y-5],[X+7,Y-3],[m-.4,Y+12],[m-.4,Y+20],[X+4,Y+13]],c(1.04));poly(x,[[X+CS-1,Y-5],[X+CS-7,Y-3],[m+.4,Y+12],[m+.4,Y+20],[X+CS-4,Y+13]],c(.93))}
}
function draw(t){
  g.fillStyle=BG;g.fillRect(0,0,gw,gh);
  for(let i=0;i<46;i++){const b=hash(i,3)+.35*Math.sin(t*3+i);cell(hash(i,1)*gw,hash(i,2)*gh,1,1,b>.45?CR:'#6f8cc0')}
  const [rx,ry]=rocket(t);if(behind(t))ship(rx,ry,t);
  if(t>.1)chick(t);
  let from=null;if(t<4.12)from=planet(t);
  if(t>7.3)['LOOSE','THREAD'].forEach((w,r)=>[...w].forEach((c,i)=>{const q=t-7.3-(r*5+i)*.035;if(q<0)return;const X=(r?4:8)+i*8,Y=13+r*12-(q<.08?1:0);[...FONT[c]].forEach((b,j)=>{if(b=='1')cell(X+j%3*2,Y+Math.floor(j/3)*2,2,2,YARN[r?[0,2,3,0,2,3][i]:[3,0,2,3,0][i]])})}));
  if(!behind(t))ship(rx,ry,t);knit();
  if(t>.6&&t<6.92){const s=t<5.2?.6:lerp(.6,6.9,pr(t,5.2,6.9,lin)),pts=[];
    const k=pr(t,5.2,6.9,lin)*28,end=t<4.12?from:t<5.2?[lerp(from0[0],440,pr(t,4.12,4.5)),lerp(from0[1],850,pr(t,4.12,4.5))]:[lerp(440,815,pr(t,5.2,5.5)),lerp(850,(CY+13-k)*CS+10,pr(t,5.2,5.5))],p0=rocket(s),hid=(X,Y,u)=>behind(u)&&Math.hypot(X-550,Y-1150)<275;
    for(let q=0;q<12;q++){const p=q/12;pts.push([lerp(end[0],p0[0],p)+Math.sin(p*Math.PI)*60*Math.sin(t*6),lerp(end[1],p0[1]+90,p)+Math.sin(p*Math.PI)*30,s,hid(lerp(end[0],p0[0],p),lerp(end[1],p0[1]+90,p),s)])}
    for(let u=s;u<t;u+=.012){const p=rocket(u),d=Math.min(1,(t-u)*2);pts.push([p[0]+Math.sin(u*31+t*4)*9*d,p[1]+90+Math.cos(u*27+t*3)*9*d,u,hid(p[0],p[1]+90,u)])}
    pts.push([rx,ry+100,t,hid(rx,ry+100,t)]);yarn(pts)}
}
