import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {createServer} from 'vite';
import {orbPose,phaseAt,REST,DURATION,ease} from '../src/pulseMotion.js';
const root=fileURLToPath(new URL('../',import.meta.url));
const server=await createServer({root,optimizeDeps:{noDiscovery:true,include:[]},server:{middlewareMode:true,watch:null,hmr:false,ws:false},appType:'custom'});
let checks=0;const check=(x,msg)=>{assert.ok(x,msg);checks++};
try{
 const {default:App}=await server.ssrLoadModule('/src/PulseApp.jsx');
 for(const initialLanguage of ['zh','en']){
  const html=renderToStaticMarkup(createElement(App,{initialLanguage}));
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  check(new Set(ids).size===ids.length,'unique IDs');check((html.match(/<h1[ >]/g)||[]).length===1,'one h1');
  for(const[,a]of html.matchAll(/href="#([^"]+)"/g))check(ids.includes(a),'anchor '+a);
  for(const[,a]of html.matchAll(/(?:href|src)="(\.\/[^"?#]+)"/g))check(existsSync(resolve(root,'public',a)),'asset '+a);
  check(html.includes(initialLanguage==='zh'?'好奇心':'Curiosity'),'localized heading');
  check(html.includes('2026.08.25'),'archive date present');
  check(!html.includes('profile-portrait'),'unapproved human portrait absent');
  check(html.includes(initialLanguage==='zh'?'非真实 Agent 运行':'No live agents'),'honest metaphor label');
  check(html.includes('data-motion="false"'),'quiet SSR');
 }
 for(let select=0;select<4;select++)for(let i=0;i<4;i++)for(let t=0;t<=DURATION;t+=.1){const p=orbPose(i,t,select,true);check(p.p.every(Number.isFinite),'finite 3D pose');check(p.scale>=1&&p.scale<2,'bounded scale')}
 for(let i=0;i<4;i++){assert.deepEqual(orbPose(i,0,0,false).p,REST[i]);for(const boundary of [1.1,2.55,4.25]){const a=orbPose(i,boundary-1e-6,0,true),b=orbPose(i,boundary+1e-6,0,true);check(a.p.every((v,k)=>Math.abs(v-b.p[k])<.001),'continuous transition')}}
 assert.equal(phaseAt(3.7),4);assert.equal(phaseAt(DURATION),5);assert.equal(ease(0),0);assert.equal(ease(1),1);
 check(createHash('sha256').update(readFileSync(resolve(root,'public/assets/pulse/approved-agents-v33.png'))).digest('hex')==='fbbc140a238d34da3ba1e1c461d49c9b321020a38abf8aa28cf75c22aa73ce3a','four-agent source bytes unchanged');
 check(readFileSync(resolve(root,'vite.config.js'),'utf8').includes("base: './'"),'relative base');
 check(readFileSync(resolve(root,'public/resume.pdf')).subarray(0,5).toString()==='%PDF-','actual PDF');
 const css=readFileSync(resolve(root,'src/pulse.css'),'utf8');check(css.includes('prefers-reduced-motion'),'reduced-motion CSS');
 console.log(`PASS: ${checks} checks: bilingual SSR, source assets, anchors, continuous 3D motion, evidence boundaries. Not a substitute for browser visual QA.`);
}finally{await server.close()}
