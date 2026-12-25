import {execFileSync,spawn,spawnSync} from 'child_process';import fs from 'fs';import {createCanvas} from '@napi-rs/canvas';import path from 'path';import os from 'os';
const [,,name,mode='video',part=0,of=1]=process.argv,FPS=30,dir=path.join(import.meta.dirname),tmp=process.env.WORK||path.join(dir,'work');fs.mkdirSync(tmp,{recursive:true});
const run=(c,a)=>{const r=spawnSync(c,a,{encoding:'utf8',maxBuffer:1<<26});if(r.status)throw Error(r.stderr);return r.stderr};
const document={getElementById:()=>createCanvas(1,1),createElement:()=>createCanvas(1,1)},window={};
const src=[...fs.readFileSync(path.join(dir,`${name}.html`),'utf8').matchAll(/src="([^"]+)"/g)].map(m=>m[1]).map(f=>fs.readFileSync(path.join(dir,f),'utf8')).join('\n');
const {cv,seek,dur,crf}=new Function('document','window',src+'\nreturn{cv,seek:window.seek,dur:DUR,crf:typeof CRF=="number"?CRF:16}')(document,window);
if(mode=='sheet'){
  for(let i=0;i<18;i++)fs.writeFileSync(`${tmp}/${name}-${String(i).padStart(2,'0')}.png`,(seek(.25+i*.5),cv.toBuffer('image/png')));
  run('ffmpeg',['-y','-v','error','-i',`${tmp}/${name}-%02d.png`,'-vf','scale=300:-1,tile=6x3:padding=6','-frames:v','1',`${tmp}/${name}-sheet.png`]);
}else if(mode=='frames'){
  for(let i=+part;i<dur*FPS;i+=+of){seek(i/FPS);if(!process.stdout.write(Buffer.from(cv.data())))await new Promise(r=>process.stdout.once('drain',r))}
}else{
  const N=dur*FPS,wav=`${tmp}/${name}.wav`,sil=`${tmp}/${name}-silent.mp4`,out=`${dir}/../videos/${name}.mp4`,t0=Date.now();
  const ff=spawn('ffmpeg',['-y','-v','error','-f','rawvideo','-pix_fmt','rgba','-s','1080x1920','-framerate',String(FPS),'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv','-c:v','libx264','-preset','slow','-crf',String(crf),'-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',sil],{stdio:['pipe','inherit','inherit']});
  const done=new Promise((r,j)=>ff.on('close',c=>c?j(Error('ffmpeg '+c)):r()));
  // Six helpers draw every sixth frame each; their frames are read back in order
  const K=Math.max(1,Math.min(6,os.cpus().length>>1)),size=1080*1920*4,kids=Array.from({length:K},(_,k)=>spawn(process.execPath,[import.meta.filename,name,'frames',k,K],{stdio:['ignore','pipe','inherit']}));
  const it=kids.map(k=>(async function*(){let q=[],n=0;for await(const b of k.stdout){q.push(b);n+=b.length;while(n>=size){const a=Buffer.concat(q);yield a.subarray(0,size);q=[a.subarray(size)];n-=size}}})());
  for(let i=0;i<N;i++){const {value,done:end}=await it[i%K].next();if(end)throw Error('a helper stopped early');if(!ff.stdin.write(value))await new Promise(r=>ff.stdin.once('drain',r))}
  ff.stdin.end();await done;
  run('node',[path.join(dir,'audio.mjs'),name,wav]);
  const LN='loudnorm=I=-14:TP=-1.5:LRA=11',m=JSON.parse(run('ffmpeg',['-hide_banner','-i',wav,'-af',LN+':print_format=json','-f','null','-']).match(/\{[^{}]*\}/)[0]);
  run('ffmpeg',['-y','-v','error','-i',sil,'-i',wav,'-af',`${LN}:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true`,'-ar','48000','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',out]);
  console.log(name,N+' frames',((Date.now()-t0)/1000).toFixed(1)+'s');
}
