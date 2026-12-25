import fs from 'fs';
const SR=48000,TAU=Math.PI*2,name=process.argv[2],out=process.argv[3],D=9;
const WARP=JSON.parse(fs.readFileSync(new URL(`scenes/${name}.js`,import.meta.url),'utf8').match(/WARP=(.*);/)[1]);
const inv=o=>{if(o<=WARP[0][1])return o-WARP[0][1];for(let i=1;i<WARP.length;i++){const[a,b]=WARP[i-1],[c,d]=WARP[i];if(o<=d)return a+(c-a)*(o-b)/(d-b)}return 9};
const span=(t,d)=>(t+d>=8.95?9:inv(t+d))-inv(t);
const L=new Float64Array(SR*D),R=new Float64Array(SR*D);let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647*2-1;
const add=(t,d,f,v=.3,pan=0)=>{const s=Math.round(inv(t)*SR),n=Math.round(d*SR);for(let i=0;i<n&&s+i<L.length;i++){if(s+i<0)continue;const o=f(i/SR,i/n)*v*Math.min(1,(n-i)/240);L[s+i]+=o*(1-Math.max(0,pan));R[s+i]+=o*(1+Math.min(0,pan))}};
const hz=m=>440*2**((m-69)/12);
const pluck=(t,m,v=.25,d=.6,p=0)=>add(t,d,s=>(Math.sin(TAU*hz(m)*s)+.4*Math.sin(TAU*2*hz(m)*s)*Math.exp(-s*9)+.2*Math.sin(TAU*3*hz(m)*s)*Math.exp(-s*14))*Math.exp(-s*6)*Math.min(1,s*400),v,p);
const pad=(t,d,ms,v=.05,_=d=span(t,d))=>ms.forEach((m,i)=>add(t,d,(s,p)=>(Math.sin(TAU*hz(m)*s)+.5*Math.sin(TAU*hz(m)*1.004*s)+.25*Math.sin(TAU*2*hz(m)*s))*Math.min(1,p*6,(1-p)*6),v,(i%3-1)*.4));
const kick=(t,v=.6)=>add(t,.3,s=>Math.sin(TAU*(45*s+(110/30)*(1-Math.exp(-s*30))))*Math.exp(-s*12),v);
const noise=(t,d,v,cut=.2,env=p=>(1-p)**2,pan=0)=>{let y=0;d=span(t,d);add(t,d,(s,p)=>{y+=(rnd()-y)*(typeof cut=='function'?cut(p):cut);return y*env(p)},v,pan)};
const hat=(t,v=.06)=>{let y=0;add(t,.05,s=>{const w=rnd(),o=w-y;y=w;return o*Math.exp(-s*90)},v)};
const sweep=(t,d,a,b,v)=>{let ph=0;d=span(t,d);add(t,d,(s,p)=>{ph+=TAU*a*(b/a)**p/SR;return Math.sin(ph)*Math.sin(Math.PI*p)},v)};
const S={
'1-long-drop'(){[60,64,67,72].forEach((m,i)=>pluck(i*.25,m,.2));sweep(1,1.5,900,180,.12);noise(1,1.5,.5,p=>.02+p*.3,p=>p*p);kick(2.5,.8);noise(2.5,.25,.6,.4);
  for(let i=0;i<8;i++){pluck(2.5+i*.25,[72,76,79,84,81,79,76,74][i],.18,.5,i%2?.4:-.4);if(i%2==0)pluck(2.5+i*.25,48+[0,0,5,7][i/2],.3)}
  sweep(4.5,1.5,1200,150,.13);noise(4.5,1.5,.6,p=>.02+p*.35,p=>p*p);for(let i=0;i<6;i++)kick(4.5+i*.25,.4);kick(6,.8);noise(6,.25,.6,.4);pad(6,3,[48,55,64,67],.05);kick(7,.9);for(let i=0;i<9;i++)pluck(7.5+i*.1,60+[0,4,7,12,16,19,24,28,31][i],.17,.9);[72,76,79,84].forEach(m=>pluck(8.4,m,.14,.6))},
'2-answer'(){noise(0,3.6,.6,.02,p=>.6+.4*Math.sin(p*18)-p*.5);pad(0,3.4,[38,45],.07);const m=[74,77,81];[1.5,2,2.5].forEach((t,i)=>{pluck(t,m[i],.35,1.2);pluck(t+.3,m[i],.1,1,.5)});
  [4.5,5,5.5].forEach((t,i)=>{pluck(t,m[i]-24,.6,1.6);pluck(t,m[i]-36,.5,1.6);kick(t,.6);noise(t,.6,.6,.05)});noise(6,1.1,1.2,p=>.01+.05*p,p=>p);sweep(6,1,40,110,.35);pad(6.8,2.2,[38,50,57,62,65,69],.06);kick(7,.9);pluck(7.5,81,.3);pluck(8,57,.55,1);pluck(8,45,.5,1);pluck(8.5,81,.3,.5)},
'3-halfway'(){const sq=(t,m,d=.1,v=.1)=>add(t,d,(s,p)=>Math.sign(Math.sin(TAU*hz(m)*s))*(1-p),v);[57,60,64].forEach((m,i)=>sq(i*.2,m,.18));
  for(let i=0;i<27;i++){const t=.8+i*.125;sq(t,33+[0,0,12,0,3,0,12,7][i%8],.1,.13);if(i%4==0)kick(t,.45);noise(t,.1,.3,.3)}
  [4.5,4.75,5].forEach(t=>{kick(t,.8);sq(t,45,.05,.1)});noise(5.2,.8,.9,p=>.02+p*.15,p=>p);sweep(5.2,.8,60,240,.2);kick(5.95,1);noise(5.95,.5,.9,.5);
  sq(6.5,69,.2,.15);sq(6.85,76,.15,.15);sq(7.1,69,.1,.15);sq(7.25,76,.1,.15);kick(7.5,.8);[57,64,69,73,76].forEach((m,i)=>{sq(7.5+i*.1,m,.5,.07);sq(8+i*.1,m+12,.3,.05)});pad(7.5,1.5,[45,57,61,64],.06)},
'4-fair-trade'(){sweep(1.4,.12,2200,3400,.12);sweep(1.55,.12,2600,3800,.12);for(let i=0;i<20;i++){const t=.2+i*.35;if(t>7)break;pluck(t,[45,52,52,43,50,50][i%6],.26,.6);pluck(t+.175,[69,72,76,74,71,67][i%6],.12,.9,i%2?.4:-.4)}[[.45,1.6,[57,60,64]],[2,1.5,[55,59,62]],[3.4,1.5,[53,57,60]],[4.8,2.3,[52,57,59,64]],[7.65,2.1,[57,61,64,69,73]]].forEach(([t,d,m])=>pad(t,d,m,.045));
  [.9,2.3,3.7,5.1,6.7].forEach((t,i)=>{sweep(t,.4,300,900,.18);pluck(t+.42,72+i*2,.3,.4);pluck(t+.5,79+i*2,.3,.5)});[1.5,2.9,4.3,5.75].forEach(t=>noise(t,.35,.6,.15,p=>Math.sin(Math.PI*p)));
  for(let i=0;i<7;i++)hat(7.12+i*.07,.3);kick(7.65,.8);noise(7.65,.15,.6,.6);[72,76,79,84,88].forEach((m,i)=>pluck(7.7+i*.07,m,.22,.5));[60,64,67,72,76].forEach(m=>pluck(8.05,m,.2,.9));kick(8.05,.6)},
'5-night-shift'(){noise(0,7.1,.22,.5,()=>1);pad(0,3.5,[37,49,52,56],.06);pad(3.5,3.6,[33,45,52,59],.06);[.4,1,1.35,2,3,3.35,4,5,5.35,6].forEach((t,i)=>pluck(t,[68,64,61,56,68,71,64,61,59,56][i],.14,1.2,i%2?.5:-.5));
  sweep(.8,.9,300,120,.1);kick(1.7,.6);[2.5,3.5,4.5,5.5].forEach((t,i)=>{noise(t,.6,.7,p=>.1+p*.4,p=>Math.sin(Math.PI*p),i%2?-.3:.3);sweep(t+.1,.45,700+i*120,1300+i*160,.09);kick(t,.6)});
  kick(7,1);noise(7,.8,.6,.3);pad(7,2,[49,56,61,65,68],.08);[73,77,80,85].forEach((m,i)=>pluck(7.1+i*.12,m,.2,1.2));for(let i=0;i<6;i++)sweep(7.7+i*.17,.1,2400+i*90,3300,.05)},
'6-loose-thread'(){sweep(0,.6,300,700,.12);pluck(.6,84,.3,.3);kick(.6,.5);
  for(let i=0;i<28;i++){const t=.75+i*.12;pluck(t,[60,64,67,71,72,71,67,64][i%8]+(i>13?5:0),.15,.25,i%2?.4:-.4);noise(t,.05,.16,.6);if(i%4==0){pluck(t,[41,45,46,48][(i/4)%4],.3,.4);kick(t,.35)}}
  sweep(4,.3,900,250,.14);[76,75].forEach((m,i)=>pluck(4.45+i*.22,m,.2,.4));for(let i=0;i<6;i++)hat(4.5+i*.09,.14);
  for(let i=0;i<14;i++){const t=5.1+i*.13;pluck(t,55+[0,4,7,9,12,14,16,19,21,24,26,28,31,33][i],.18,.35,i%2?.3:-.3);hat(t+.065,.16);if(i%2==0)pluck(t,[36,43][i/2%2]+5,.28,.3)}
  kick(6.95,.7);pluck(6.95,91,.25,.5);pad(7.1,1.9,[53,60,64,69],.06);for(let i=0;i<11;i++)pluck(7.3+i*.035,72+[0,4,7,12,4,7,12,16,7,12,16][i],.1,.6);[65,72,76,81].forEach(m=>pluck(7.75,m,.17,1.1))},
'7-night-light'(){pad(0,4.3,[38,45,50],.05);noise(0,4.3,.1,.02,()=>1);
  [.35,.85,1.35,1.85,2.35,2.85].forEach((t,i)=>{const m=[74,77,81,79,82,86][i];pluck(t+.14,m,.3,1.4,.4-i*.15);pluck(t+.14,m+12,.1,.9);noise(t+.12,.06,.3,.3)});
  [3.45,3.8].forEach(t=>{kick(t,.8);pluck(t,38,.4,.5)});noise(4.35,1.3,.7,p=>.01+p*.2,p=>p*p);sweep(4.35,1.3,70,280,.22);
  for(let i=0;i<16;i++)pluck(4.45+i*.075,62+[0,3,7,10,12,15,19,22,24,22,19,24,27,31,34,36][i],.09,.8,i%2?.5:-.5);
  kick(5.7,1);pad(5.6,3.4,[38,50,57,62,65,69],.07);sweep(6,1,95,150,.45);sweep(6.05,.9,190,285,.16);pluck(6.95,86,.2,.4);
  for(let i=0;i<10;i++)pluck(7.2+i*.045,74+[0,3,7,12,7,3,7,12,15,19][i],.12,.7);[62,69,74,77,81].forEach(m=>pluck(7.75,m,.16,1.2))}
};
S[name]();
let pk=0;for(let i=0;i<L.length;i++)pk=Math.max(pk,Math.abs(L[i]),Math.abs(R[i]));
if(name=='6-loose-thread'){for(const c of[L,R])for(let i=0;i<c.length;i++)c[i]=Math.tanh(2.2*c[i]/pk)/Math.tanh(2.2)*pk}
const b=Buffer.alloc(44+L.length*4);b.write('RIFF',0);b.writeUInt32LE(36+L.length*4,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(2,22);b.writeUInt32LE(SR,24);b.writeUInt32LE(SR*4,28);b.writeUInt16LE(4,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(L.length*4,40);
for(let i=0;i<L.length;i++){b.writeInt16LE(L[i]/pk*29000|0,44+i*4);b.writeInt16LE(R[i]/pk*29000|0,46+i*4)}fs.writeFileSync(out,b);
