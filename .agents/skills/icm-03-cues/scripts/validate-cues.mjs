import {existsSync,readFileSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const repoRoot=join(dirname(fileURLToPath(import.meta.url)),'../../../..');
function pngSize(p){const b=readFileSync(p);if(b.length<24||b.toString('ascii',1,4)!=='PNG')return null;return{w:b.readUInt32BE(16),h:b.readUInt32BE(20)}}
export function validateCues(root){
 const e=[];const cuesP=join(root,'03_cues/cues.json');
 if(!existsSync(cuesP))return[`missing cues.json ${root}`];
 const data=JSON.parse(readFileSync(cuesP,'utf8'));
 const panels=Array.isArray(data)?data:data.panels;
 if(!Array.isArray(panels)||!panels.length)return['cues.json panels empty'];
 if(data.schemaVersion!==2)e.push('cues schemaVersion must be 2');
 const regP=join(repoRoot,'src/library/brand/ilhamsafari/registry.ts');
 const reg=existsSync(regP)?readFileSync(regP,'utf8'):'';
 const trP=join(root,'02_transcript/transcript.md');
 const transcript=(existsSync(trP)?readFileSync(trP,'utf8'):'').toLowerCase().replace(/\beye execution\b/g,'ai execution').replace(/\bqueues\b/g,'cues');
 const ids=new Set();let prevEnd=-1;
 for(const p of panels){
  const id=p.panelId||p.id;
  if(ids.has(id))e.push(`dup panel ${id}`);ids.add(id);
  for(const k of ['panelId','shotId','time','trigger','dialogue','purpose','thumbnail','composition','action','camera','components','assets','audio','transition','continuity','qc'])if(!(k in p))e.push(`panel ${id} missing ${k}`);
  if(!p.time)continue;
  if(p.time.endFrame<=p.time.startFrame)e.push(`panel ${id} frame range`);
  if(p.time.startFrame<prevEnd)e.push(`panel ${id} frames not monotonic`);prevEnd=p.time.endFrame;
  if(p.time.previewFrame<p.time.startFrame||p.time.previewFrame>p.time.endFrame)e.push(`panel ${id} previewFrame outside panel`);
  if(transcript&&p.trigger?.anchorQuote&&!transcript.includes(p.trigger.anchorQuote.toLowerCase()))e.push(`panel ${id} quote not in corrected transcript: ${p.trigger.anchorQuote}`);
  if(p.dialogue&&p.dialogue.captionText===p.dialogue.onScreenText)e.push(`panel ${id} caption == onScreenText`);
  if((p.composition?.focalAreaPct??0)<45)e.push(`panel ${id} focalAreaPct <45`);
  const thumb=join(repoRoot,p.thumbnail||'');
  if(!existsSync(thumb))e.push(`panel ${id} thumbnail missing ${p.thumbnail}`);
  else{const s=pngSize(thumb);if(!s)e.push(`panel ${id} thumbnail not PNG`);else if(Math.abs(s.w/s.h-16/9)>0.02&&Math.abs(s.w/s.h-9/16)>0.02)e.push(`panel ${id} thumbnail aspect ${s.w}x${s.h}`)}
  for(const c of p.components||[])if(!reg.includes(`name:"${c.id}"`))e.push(`panel ${id} component not in registry: ${c.id}`);
  if(p.transition&&p.transition.holdGapSec>0&&!p.transition.gapBehavior)e.push(`panel ${id} gap hold undefined`);
  if(!p.qc?.stillMustShow?.length||!p.qc?.forbidden?.length)e.push(`panel ${id} qc empty`);
 }
 for(const sf of data.styleframes||[]){const p=join(repoRoot,sf);if(!existsSync(p))e.push(`styleframe missing ${sf}`)}
 if((data.styleframes||[]).length<3)e.push('need >=3 styleframes');
 if(data.storyboardSheet&&!existsSync(join(repoRoot,data.storyboardSheet)))e.push('storyboard sheet missing');
 if(data.animatic&&!existsSync(join(repoRoot,data.animatic)))e.push('animatic missing');
 const checkP=join(root,'03_cues/check.md');
 if(existsSync(checkP)){const ch=readFileSync(checkP,'utf8');for(const id of ids)if(!ch.includes(id))e.push(`check.md missing panel ${id}`)}
 return e;
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const root=process.argv[2];if(!root){console.error('usage: validate-cues.mjs videos/<slug>');process.exit(2)}
 const e=validateCues(root);if(e.length){console.error(e.join('\n'));process.exit(1)}console.log(`cues validate ok: ${root}`);
}
