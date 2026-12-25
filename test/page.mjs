import {execFileSync} from 'child_process';
import {pathToFileURL} from 'url';
import path from 'path';

const page = (process.argv[2] || pathToFileURL(path.join(import.meta.dirname, '../index.html')).href).split('#')[0];
const vib = (args, input) => execFileSync('vibium', ['--headless', ...args.map(String)], {input, encoding: 'utf8', timeout: 30000}).trim();
const js = body => {
  const r = JSON.parse(vib(['eval', '--stdin'], `(async()=>{try{return JSON.stringify({v:await(async()=>{${body}})()})}catch(e){return JSON.stringify({e:String(e)})}})()`));
  if (r.e) throw Error(r.e);
  return r.v;
};
const sleep = ms => new Promise(r => setTimeout(r, ms));
const until = async (body, ms = 8000) => {
  const end = Date.now() + ms;
  let v;
  do { v = js(body); if (v) return v; await sleep(150); } while (Date.now() < end);
  return v;
};
const assert = (ok, msg) => { if (!ok) throw Error(msg); };
const center = sel => js(`const r=document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect();return [Math.round(r.x+r.width/2),Math.round(r.y+r.height/2)]`);
const open = async (w = 1280, h = 860) => {
  vib(['viewport', w, h]);
  vib(['go', page]);
  await until(`return document.readyState==='complete'`);
  js(`document.documentElement.style.scrollBehavior='auto'`);
};

let failed = 0;
const test = async (name, fn) => {
  try { await fn(); console.log('PASS', name); }
  catch (e) { failed++; console.log('FAIL', name, '\n     ', e.message.split('\n')[0]); }
};

if (!/not running/i.test(execFileSync('vibium', ['daemon', 'status'], {encoding: 'utf8'}))) {
  console.error('A Vibium session is already running. Finish it, run "vibium daemon stop", then try again.');
  process.exit(2);
}

try {
  await open();
  const total = js(`return document.querySelectorAll('.world').length`);

  await test('every short has a sticker, a video and images that load', async () => {
    const r = js(`return [document.querySelectorAll('.sk').length,document.querySelectorAll('video').length]`);
    assert(total > 0 && r.every(n => n === total), `${total} shorts, ${r[0]} stickers, ${r[1]} videos`);
    const bad = js(`const u=[...[...document.images].map(i=>i.src),...[...document.querySelectorAll('video')].map(v=>v.poster)];return (await Promise.all(u.map(s=>new Promise(r=>{const i=new Image();i.onload=()=>r(0);i.onerror=()=>r(s);i.src=s})))).filter(Boolean)`);
    assert(!bad.length, `broken images: ${bad}`);
  });

  await test('every video opens at 1080x1920 and 9 seconds', async () => {
    js(`document.querySelectorAll('video').forEach(v=>{v.preload='metadata';v.load()})`);
    await until(`return [...document.querySelectorAll('video')].every(v=>v.readyState>0||v.error)`);
    const r = js(`return [...document.querySelectorAll('video')].map(v=>[v.videoWidth,v.videoHeight,Math.round(v.duration*10)/10].join())`);
    assert(r.every(s => s === '1080,1920,9'), r.join(' | '));
  });

  await test('throwing a sticker moves it and stays on the page', async () => {
    await open();
    const [x, y] = center('.sk');
    vib(['mouse', 'move', x, y]); vib(['mouse', 'down']);
    vib(['mouse', 'move', x + 160, y - 120]); vib(['mouse', 'move', x + 300, y - 160]); vib(['mouse', 'up']);
    await sleep(400);
    const [nx] = center('.sk');
    assert(nx - x > 200, `moved ${nx - x}px`);
    assert(js(`return location.hash===''&&scrollY===0`), 'the page navigated');
  });

  for (let i = 0; i < total; i++) await test(`tapping sticker ${i + 1} opens its world`, async () => {
    await open();
    const [want, x, y] = js(`const s=document.querySelectorAll('.sk')[${i}],r=s.getBoundingClientRect();return [s.getAttribute('href'),Math.round(r.x+r.width/2),Math.round(r.y+r.height/2)]`);
    vib(['mouse', 'click', x, y]);
    await until(`return location.hash!==''`, 3000);
    const got = js(`const s=document.getElementById(location.hash.slice(1));return [location.hash,s?Math.round(s.getBoundingClientRect().top):null]`);
    assert(got[0] === want && got[1] !== null && Math.abs(got[1]) < 5, `wanted ${want}, got ${got}`);
  });

  await open();
  const counts = js(`return [...document.querySelectorAll('.beats')].map(b=>b.children.length)`);
  for (let s = 0; s < counts.length; s++) await test(`jump buttons play short ${s + 1} from the right moment`, async () => {
    for (let b = 0; b < counts[s]; b++) {
      const vid = `document.querySelectorAll('video')[${s}]`;
      const [x, y, t] = js(`const b=document.querySelectorAll('.beats')[${s}].children[${b}],v=${vid};v.pause();b.scrollIntoView({block:'center'});window.landed=null;v.onseeked=()=>{window.landed=v.currentTime};const r=b.getBoundingClientRect();return [Math.round(r.x+r.width/2),Math.round(r.y+r.height/2),+b.dataset.t]`);
      vib(['mouse', 'click', x, y]);
      const r = await until(`const v=${vid};return !v.paused&&window.landed!==null?[window.landed]:null`);
      assert(r, `button ${b + 1} did not start the video`);
      assert(Math.abs(r[0] - t) < 0.15, `button ${b + 1} wanted ${t}s, landed at ${r[0]}s`);
    }
  });

  await test('nothing overflows at phone width', async () => {
    await open(390, 844);
    const r = js(`return [document.documentElement.scrollWidth,document.documentElement.clientWidth]`);
    assert(r[0] <= r[1], `content ${r[0]}px, screen ${r[1]}px`);
  });

  for (const scheme of ['light', 'dark']) await test(`${scheme} mode has readable text`, async () => {
    await open();
    js(`document.documentElement.style.colorScheme='${scheme}'`);
    await sleep(300);
    const bad = js(`const c=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
      const px=k=>{c.clearRect(0,0,1,1);c.fillStyle=k;c.fillRect(0,0,1,1);return [...c.getImageData(0,0,1,1).data]};
      const lum=k=>{const a=px(k).slice(0,3).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});return a[0]*.2126+a[1]*.7152+a[2]*.0722};
      const bg=e=>{for(;e;e=e.parentElement){const b=getComputedStyle(e).backgroundColor;if(px(b)[3]===255)return lum(b)}return 1};
      if((bg(document.body)>.5)!==${scheme === 'light'})return ['the background did not switch'];
      return [...document.querySelectorAll('main h2,main p,main button,main li,main b,main summary,main i,footer a')].filter(e=>e.offsetParent).map(e=>{const a=lum(getComputedStyle(e).color),b=bg(e);return [(Math.max(a,b)+.05)/(Math.min(a,b)+.05),e.textContent.slice(0,24)]}).filter(r=>r[0]<4.5).map(r=>r[0].toFixed(2)+' '+r[1])`);
    assert(!bad.length, `low contrast: ${bad.slice(0, 4).join(' | ')}`);
    if (process.env.SHOTS) { js(`document.querySelector('.world').scrollIntoView()`); vib(['screenshot', '-o', `pocket-worlds-${scheme}.png`]); }
  });
} finally {
  vib(['daemon', 'stop']);
}
console.log(failed ? `${failed} failed` : 'All checks passed');
process.exit(failed ? 1 : 0);
