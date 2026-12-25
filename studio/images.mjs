import fs from 'fs';import path from 'path';import {createCanvas} from '@napi-rs/canvas';
const dir=import.meta.dirname,A=path.join(dir,'../assets');
const S=[['1-long-drop',8.7,2.75,[330,300,720]],['2-answer',8.7,.5,[250,640,660]],['3-halfway',5.5,1,[190,250,700]],['4-fair-trade',8.6,3.3,[90,900,440]],['5-night-shift',8.6,.75,[520,560,560]],['6-loose-thread',8.6,8.6,[220,720,660]],['7-night-light',8.7,2.75,[400,470,500]],['8-downhill',8.6,3.2,[300,660,560]],['9-neural-love',8.7,8.7,[140,640,800]],['10-big-softie',8.7,6.4,[210,390,780]]];
const load=n=>{const src=[...fs.readFileSync(path.join(dir,`${n}.html`),'utf8').matchAll(/src="([^"]+)"/g)].map(m=>m[1]).map(f=>fs.readFileSync(path.join(dir,f),'utf8')).join('\n'),document={getElementById:()=>createCanvas(1,1),createElement:()=>createCanvas(1,1)};return new Function('document','window',src+'\nreturn{cv,seek:window.seek}')(document,{})};
const posters=[];
for(const [n,tp,ts,[X,Y,s]] of S){
  const {cv,seek}=load(n);seek(tp);
  const p=createCanvas(720,1280);p.getContext('2d').drawImage(cv,0,0,720,1280);fs.writeFileSync(`${A}/${n}.jpg`,p.toBuffer('image/jpeg',84));posters.push(p);
  seek(ts);const q=createCanvas(360,360);q.getContext('2d').drawImage(cv,X,Y,s,s,0,0,360,360);fs.writeFileSync(`${A}/${n}-sticker.jpg`,q.toBuffer('image/jpeg',86));
}
const o=createCanvas(1200,630),c=o.getContext('2d'),g=c.createLinearGradient(0,0,0,630);
['#1b2450','#4a4a8c','#c9788a','#f2963a'].forEach((k,i)=>g.addColorStop(i/3,k));c.fillStyle=g;c.fillRect(0,0,1200,630);
c.fillStyle='#fffaf2';for(let i=0;i<60;i++){const h=k=>{const v=Math.sin(i*k)*43758.5453;return v-Math.floor(v)};c.fillRect(h(127.1)*1200,h(311.7)*240,2+i%2,2+i%2)};
c.textAlign='center';c.font='bold 92px "Avenir Next",sans-serif';c.fillText('Pocket worlds',600,120);c.font='600 32px "Avenir Next",sans-serif';c.fillText('Ten nine-second sci-fi shorts, drawn in code',600,174);
posters.forEach((p,i)=>{c.save();c.translate(92+i*113,420+(i%2?-20:20));c.rotate([-.06,.04,-.02,.05,-.04,.03,-.05,.04,-.03,.05][i]);c.scale(.70,.70);c.shadowColor='rgba(20,30,60,.4)';c.shadowBlur=24;c.shadowOffsetY=12;c.fillStyle='#fff';c.beginPath();c.roundRect(-101,-177,202,354,24);c.fill();c.shadowColor='transparent';c.beginPath();c.roundRect(-93,-169,186,338,17);c.clip();c.drawImage(p,-95,-169,190,338);c.restore()});
fs.writeFileSync(`${A}/og.jpg`,o.toBuffer('image/jpeg',88));
