// Gate mekanis saja: quote match, beat/quote grammar, Stage05 terkunci
// sebelum Stage04 pass. Bukan penilai taste; itu person check.
import {existsSync, readFileSync} from 'node:fs';
import {join} from 'node:path';
import {generate, parseCues} from './cues.mjs';

const root = process.argv[2];
if (!root) {
  console.error('usage: node scripts/validate.mjs <video-root>');
  process.exit(2);
}
const errors = [];
const manifestPath = join(root, 'content.json');
let manifest = null;
if (!existsSync(manifestPath)) errors.push('missing content.json');
else {
  try {
    manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  } catch {
    errors.push('content.json bukan JSON valid');
  }
}
if (manifest) {
  const stage04 = manifest.stages?.['04_scene'];
  const stage05 = manifest.stages?.['05_render'];
  if (stage04?.personCheck !== 'pass' && !['blocked', 'forbidden'].includes(stage05?.state)) {
    errors.push('Stage05 tidak terkunci sebelum Stage04 pass');
  }
  const stage03 = manifest.stages?.['03_cues'];
  if (manifest.currentStage === '03_cues' && stage03?.personCheck !== 'pass' && stage04?.state !== 'blocked') {
    errors.push('Stage04 tidak blocked sebelum Stage03 pass');
  }
}
const cuesPath = join(root, '03_cues/cues.md');
const wordsPath = join(root, '02_transcript/words.json');
if (existsSync(cuesPath) && existsSync(wordsPath)) {
  try {
    const beats = parseCues(readFileSync(cuesPath, 'utf8'));
    for (const beat of beats) {
      const words = beat.quote.trim().split(/\s+/).length;
      if (words < 3 || words > 6) errors.push(`cue ${beat.id}: quote ${words} kata, harus 3-6`);
    }
    const timed = generate(root); // quote tidak ketemu = throw
    for (const beat of timed) {
      const duration = beat.end - beat.start;
      if (duration < 3 || duration > 8) {
        errors.push(`cue ${beat.id}: beat ${duration.toFixed(2)}s, harus 3-8s`);
      }
    }
    const want = JSON.stringify(timed, null, 2) + '\n';
    const jsonPath = join(root, '03_cues/cues.json');
    if (!existsSync(jsonPath) || readFileSync(jsonPath, 'utf8') !== want) {
      errors.push('cues.json stale/bukan generated');
    }
  } catch (error) {
    errors.push(error.message);
  }
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`validate ok: ${root}`);
