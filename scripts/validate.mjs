import {existsSync,readFileSync,readdirSync} from 'node:fs';import {join} from 'node:path';
import {generate} from './cues.mjs';
const root=process.argv[2]||'_templates/video';const stages=['00_source','01_voice','02_transcript','03_cues','04_scene','05_render'];let e=[];
for(const s of stages){if(!existsSync(join(root,s)))e.push(`missing ${s}`);if(existsSync(join(root,s,'CONTEXT.md')))e.push(`dup CONTEXT ${s}`)}
const mp=join(root,'content.json');let m=null;
if(!existsSync(mp))e.push('missing content.json');else{m=JSON.parse(readFileSync(mp,'utf8'));
for(const k of ['slug','title','type','language','aspectRatios','currentStage','stages','sourceMedia','brandStyle','publishState'])if(!(k in m))e.push(`content missing ${k}`);
if(m.stages?.['05_render']?.state!=='blocked'&&m.stages?.['04_scene']?.personCheck!=='pass')e.push('Stage05 unblocked before Stage04 pass');
if(m.stages?.['04_scene']?.state!=='blocked'&&m.stages?.['03_cues']?.personCheck!=='pass'&&m.currentStage==='03_cues')e.push('Stage04 unblocked before Stage03 pass');}
const isTemplate=root.includes('_templates');const cueDir=join(root,'03_cues');
if(!isTemplate&&existsSync(join(cueDir,'cues.md'))){
 const allowed=new Set(['cues.md','cues.json','check.md']);
 for(const f of readdirSync(cueDir))if(!allowed.has(f))e.push(`Stage03 extra file: ${f}`);
 try{const want=JSON.stringify(generate(root),null,2)+'\n';
  if(readFileSync(join(cueDir,'cues.json'),'utf8')!==want)e.push('cues.json stale/not generated');
 }catch(err){e.push(err.message)}
 const capP=join(root,'02_transcript/captions.json');
 if(existsSync(capP))for(const c of JSON.parse(readFileSync(capP,'utf8'))){if(/\beye execution\b|\bqueues\b/i.test(c.text))e.push(`uncorrected caption: ${c.text}`);if(c.text.length>84)e.push(`caption too long: ${c.text}`);}
}
if(e.length){console.error(e.join('\n'));process.exit(1)}console.log(`validate ok: ${root}`);
