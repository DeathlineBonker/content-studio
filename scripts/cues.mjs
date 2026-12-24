// Parser Stage03 (adaptasi kita dari command `cues` Jake): cues.md source manusia,
// cues.json generated timing. Quote tidak ketemu di words = fail keras.
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
const norm=s=>s.toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
// Koreksi person-check Stage02: eye->AI, queues->cues (transcript corrected).
const alias={eye:'ai',queues:'cues'};
export function parseCues(md){
 const beats=[];let cur=null;
 for(const line of md.split('\n')){
  const m=line.match(/^##\s+([a-z0-9]+(?:\.[a-z0-9]+)?)\s+"([^"]+)"(?:\s+\[sfx:\s*([^\]]+)\])?\s*$/i);
  if(m){cur={id:m[1],quote:m[2],...(m[3]?{sfx:m[3].trim()}:{}),visual:''};beats.push(cur);continue;}
  if(cur&&line.trim()&&!line.startsWith('#'))cur.visual=(cur.visual+' '+line.trim()).trim();
 }
 if(!beats.length)throw new Error('no cues found');
 for(const b of beats)if(!b.visual)throw new Error(`cue ${b.id} missing visual sentence`);
 return beats;
}
export function findQuote(words,quote){
 const q=norm(quote).split(' ');const w=words.map(x=>alias[norm(x.text)]||norm(x.text));
 for(let i=0;i+q.length<=w.length;i++)if(q.every((t,j)=>w[i+j]===t))return{start:words[i].startInSeconds,end:words[i+q.length-1].endInSeconds};
 throw new Error(`quote not found in transcript timing: "${quote}"`);
}
export function generate(root){
 const md=readFileSync(join(root,'03_cues/cues.md'),'utf8');
 const words=JSON.parse(readFileSync(join(root,'02_transcript/words.json'),'utf8')).words;
 const beats=parseCues(md).map(b=>({...b,...findQuote(words,b.quote)}));
 const voiceEnd=words.length?words[words.length-1].endInSeconds:0;
 return beats.map((b,i)=>({id:b.id,quote:b.quote,start:b.start,end:beats[i+1]?beats[i+1].start:Math.max(b.end,voiceEnd),...(b.sfx?{sfx:b.sfx}:{}),visual:b.visual}));
}
if(import.meta.url===`file://${process.argv[1]}`){
 const root=process.argv[2];if(!root){console.error('usage: cues.mjs <video-root> [--check|--find "phrase"]');process.exit(2)}
 try{
  if(process.argv[3]==='--find'){
   const words=JSON.parse(readFileSync(join(root,'02_transcript/words.json'),'utf8')).words;
   console.log(JSON.stringify(findQuote(words,process.argv[4])));process.exit(0);
  }
  const data=generate(root);const out=JSON.stringify(data,null,2)+'\n';const p=join(root,'03_cues/cues.json');
  if(process.argv[3]==='--check'){
   if(!existsSync(p)||readFileSync(p,'utf8')!==out){console.error('cues.json stale: regenerate with node scripts/cues.mjs '+root);process.exit(1)}
   console.log(`cues ok: ${data.length} beats, all quotes matched`);
  }else{writeFileSync(p,out);for(const b of data)console.log(`${b.start.toFixed(2)}-${b.end.toFixed(2)} ${b.id} "${b.quote}"`);}
 }catch(e){console.error(e.message);process.exit(1)}
}
