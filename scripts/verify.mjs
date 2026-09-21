import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'
import { missions, getMission, advanceStep } from '../src/orbitMissions.js'
import { content, links, profileMedia } from '../src/content.js'

const root = fileURLToPath(new URL('../', import.meta.url))
const server = await createServer({root, server:{middlewareMode:true,watch:null,hmr:false,ws:false},appType:'custom'})
let assertions = 0
const check = (value, message) => { assert.ok(value,message); assertions++ }
try {
 const {default:App}=await server.ssrLoadModule('/src/App.jsx')
 for(const language of ['zh','en']) {
  const html=renderToStaticMarkup(createElement(App,{initialLanguage:language}))
  check((html.match(/<h1[ >]/g)||[]).length===1,'One accessible main heading')
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1])
  check(new Set(ids).size===ids.length,'All DOM/SVG IDs are unique')
  for(const[,anchor]of html.matchAll(/href="#([^"]+)"/g)) check(ids.includes(anchor),`${language}: target ${anchor}`)
  for(const[,path]of html.matchAll(/(?:src|href)="(\.\/[^"?#]+)(?:[?#][^"]*)?"/g)) {
   if(path==='./') continue
   check(existsSync(resolve(root,'public',path)),`Local asset ${path}`)
  }
  check(html.includes('id="mission-console"'),'Signature interaction is not a loading gate')
  check(html.includes('data-motion="off"'),'Default server render respects quiet loading')
  check(html.includes(language==='zh'?'2026.09.04':'Sep 4, 2026'),'Tracker local snapshot has its own date')
  check(html.includes('2026.08.25'),'Screenshot date stays distinct from data date')
  check(!html.includes('role="progressbar"'),'No fake running-agent progress')
  check(!html.includes('aria-modal="true"'),'No forced entrance modal')
  check(!html.includes('profile-portrait'),'No unapproved human portrait')
  for (const m of missions) {
   check(html.includes(m.question[language]),'All mission entrances localized')
   check(ids.includes(m.anchor.slice(1)),'Each mission has real case destination')
  }
  for(const c of Object.values(content[language].cases).filter(v=>v&&v.context))check(c.context.length===3,'Responsibility/status/output retained')
  console.log(`PASS ${language}: ${ids.length} unique anchors, semantic SSR, factual boundaries`)
 }
 check(missions.length===3,'Three grounded cases')
 for(const m of missions){
  check(m.choices.length===2,'Two honest tradeoffs, not an AI success quiz')
  check(m.choices.filter(c=>c.preferred).length===1,'Actual product decision specified')
  for(const l of ['zh','en']) for(const k of ['title','question','intro','signal','output','boundary','evidenceCaption']) check(Boolean(m[k][l]),`${m.id}.${k}.${l}`)
  check(m.roles.length>0 && m.roles.length<=3,'Bounded functional roles')
  if(m.evidenceImage) check(existsSync(resolve(root,'public',m.evidenceImage)),'Real evidence asset exists')
 }
 assert.equal(advanceStep(0,'next'),1); assert.equal(advanceStep(1,'next'),2)
 assert.equal(advanceStep(2,'next'),2); assert.equal(advanceStep(2,'choose'),3)
 assert.equal(advanceStep(0,'back'),0); assert.equal(advanceStep(3,'reset'),0)
 assert.equal(advanceStep(3,'back'),2); assert.equal(advanceStep(3,'next'),3)
 assert.equal(advanceStep(0,'choose'),0); assert.equal(advanceStep(-1,'next'),0)
 assert.equal(getMission('missing').id,'tracker')
 check(profileMedia.portrait===null,'Portrait stays empty')
 const pdf=readFileSync(resolve(root,'public',links.resume));check(pdf.subarray(0,5).toString()==='%PDF-','Real PDF')
 check(readFileSync(resolve(root,'vite.config.js'),'utf8').includes("base: './'"),'GitHub Pages relative base preserved')
 const css=readFileSync(resolve(root,'src/styles.css'),'utf8')
 check(css.includes('prefers-reduced-motion')&&css.includes('[data-motion="off"]'),'Reduced motion and pause CSS')
 check(css.includes('max-width:560px')&&css.includes('max-width:820px'),'Mobile/tablet layouts')
 check(existsSync(resolve(root,'src/LegacyApp.jsx')),'Old version retained')
 const original=readFileSync(resolve(root,'../output/imagegen/yujie-bear-A-synced-front-face-v34.png'))
 check(original.equals(readFileSync(resolve(root,'public/assets/yujie-galaxy-A-v34.png'))),'Approved bear bytes unchanged')
 console.log(`PASS: ${assertions} assertions + 11 state transitions. Rendering checks are not browser visual QA.`)
} finally { await server.close() }
