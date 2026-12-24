import {existsSync, readFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
const root = process.argv[2] || '_templates/video';
const stages = ['00_source','01_voice','02_transcript','03_cues','04_scene','05_render'];
let errors = [];
for (const s of stages) {
  if (!existsSync(join(root,s))) errors.push(`missing stage folder ${s}`);
  if (existsSync(join(root,s,'CONTEXT.md'))) errors.push(`duplicated CONTEXT.md in slug stage ${s}`);
}
const manifestPath = join(root,'content.json');
if (!existsSync(manifestPath)) errors.push('missing content.json');
else {
  const m = JSON.parse(readFileSync(manifestPath,'utf8'));
  for (const k of ['slug','title','type','language','aspectRatios','currentStage','stages','sourceMedia','brandStyle','publishState']) if (!(k in m)) errors.push(`content.json missing ${k}`);
  if (m.stages?.['05_render']?.state !== 'blocked' && m.stages?.['04_scene']?.personCheck !== 'pass') errors.push('Stage 05 unblocked before Stage 04 person-check pass');
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`validate ok: ${root}`);
