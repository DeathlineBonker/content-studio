import {existsSync,readFileSync} from 'node:fs';import {join} from 'node:path';
import {validateCues} from '../.agents/skills/icm-03-cues/scripts/validate-cues.mjs';
const root=process.argv[2]||'_templates/video';const stages=['00_source','01_voice','02_transcript','03_cues','04_scene','05_render'];let e=[];
for(const s of stages){if(!existsSync(join(root,s)))e.push(`missing ${s}`);if(existsSync(join(root,s,'CONTEXT.md')))e.push(`dup CONTEXT ${s}`)}
const mp=join(root,'content.json');let m=null;
if(!existsSync(mp))e.push('missing content.json');else{m=JSON.parse(readFileSync(mp,'utf8'));for(const k of ['slug','title','type','language','aspectRatios','currentStage','stages','sourceMedia','brandStyle','publishState'])if(!(k in m))e.push(`content missing ${k}`);
if(m.stages?.['05_render']?.state!=='blocked'&&m.stages?.['04_scene']?.personCheck!=='pass')e.push('Stage05 unblocked before Stage04 pass');
if(m.stages?.['04_scene']?.state!=='blocked'&&m.stages?.['03_cues']?.personCheck!=='pass'&&m.currentStage==='03_cues')e.push('Stage04 unblocked before Stage03 storyboard pass');}
const isTemplate=root.includes('_templates');
const cuesP=join(root,'03_cues/cues.json'),capP=join(root,'02_transcript/captions.json'),sceneP=join(root,'04_scene/Scene.tsx'),checkP=join(root,'04_scene/check.md');
if(existsSync(cuesP)&&!isTemplate){
 e.push(...validateCues(root));
 const data=JSON.parse(readFileSync(cuesP,'utf8'));const cues=data.panels||[];
 if(existsSync(capP)){const caps=JSON.parse(readFileSync(capP,'utf8'));for(const c of caps){if(/\beye execution\b|\bqueues\b/i.test(c.text))e.push(`uncorrected caption: ${c.text}`);if(c.text.length>84)e.push(`caption too long ${c.text.length}: ${c.text}`);}}
 if(m?.stages?.['03_cues']?.personCheck==='pass'&&existsSync(sceneP)){const sc=readFileSync(sceneP,'utf8');if(!sc.includes('library/brand/ilhamsafari'))e.push('scene must import brand library (anti-PPT)');for(const c of cues)if(!sc.includes(c.panelId))e.push(`scene missing panel ${c.panelId}`);}
 if(m?.stages?.['03_cues']?.personCheck==='pass'&&existsSync(checkP)){const ch=readFileSync(checkP,'utf8');for(const c of cues)if(!ch.includes(c.panelId))e.push(`check missing panel mapping ${c.panelId}`);}
}
if(e.length){console.error(e.join('\n'));process.exit(1)}console.log(`validate ok: ${root}`);
