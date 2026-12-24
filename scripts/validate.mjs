
import {existsSync,readFileSync} from 'node:fs';import {join} from 'node:path';
const root=process.argv[2]||'_templates/video';const stages=['00_source','01_voice','02_transcript','03_cues','04_scene','05_render'];let e=[];
for(const s of stages){if(!existsSync(join(root,s)))e.push(`missing ${s}`);if(existsSync(join(root,s,'CONTEXT.md')))e.push(`dup CONTEXT ${s}`)}
const mp=join(root,'content.json');let m=null;
if(!existsSync(mp))e.push('missing content.json');else{m=JSON.parse(readFileSync(mp,'utf8'));for(const k of ['slug','title','type','language','aspectRatios','currentStage','stages','sourceMedia','brandStyle','publishState'])if(!(k in m))e.push(`content missing ${k}`);
if(m.stages?.['05_render']?.state!=='blocked'&&m.stages?.['04_scene']?.personCheck!=='pass')e.push('Stage05 unblocked before Stage04 pass');}
const cuesP=join(root,'03_cues/cues.json'),capP=join(root,'02_transcript/captions.json'),sceneP=join(root,'04_scene/Scene.tsx'),checkP=join(root,'04_scene/check.md');
if(existsSync(cuesP)){const cues=JSON.parse(readFileSync(cuesP,'utf8'));const ids=new Set();
 for(const c of cues){if(ids.has(c.id))e.push(`dup panel ${c.id}`);ids.add(c.id);for(const k of ['id','start','end','quote','visual','motion','caption','qc'])if(!(k in c))e.push(`cue ${c.id} missing ${k}`);if(c.end<=c.start)e.push(`cue ${c.id} time`);}
 if(existsSync(capP)){const caps=JSON.parse(readFileSync(capP,'utf8'));for(const c of caps){if(/\beye execution\b|\bqueues\b/i.test(c.text))e.push(`uncorrected caption: ${c.text}`);if(c.text.length>84)e.push(`caption too long ${c.text.length}: ${c.text}`);}}
 if(existsSync(sceneP)){const sc=readFileSync(sceneP,'utf8');if(!sc.includes('library/brand/ilhamsafari'))e.push('scene must import brand library (anti-PPT)');for(const c of cues)if(!sc.includes(c.id))e.push(`scene missing panel ${c.id}`);}
 if(existsSync(checkP)){const ch=readFileSync(checkP,'utf8');for(const c of cues)if(!ch.includes(c.id))e.push(`check missing panel mapping ${c.id}`);if(/contact sheet pending/i.test(ch)&&existsSync(join(root,'04_scene/contact-sheet.png')))e.push('stale check: contact sheet exists but pending');}
 if(m&&existsSync(sceneP)&&m.currentStage==='01_voice')e.push('stale state: scene exists but currentStage 01_voice');
}
if(e.length){console.error(e.join('\n'));process.exit(1)}console.log(`validate ok: ${root}`);
