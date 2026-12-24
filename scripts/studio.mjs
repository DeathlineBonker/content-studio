// Satu command surface ICM: status|speak|transcribe|cues|stills|render <slug>
// Workflow GitHub Actions adalah wrapper tipis command ini; compute di sana.
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {findQuote, generate} from './cues.mjs';

const STAGES = ['00_source', '01_voice', '02_transcript', '03_cues', '04_scene', '05_render'];
const [command, slug, ...rest] = process.argv.slice(2);
const usage = 'usage: node scripts/studio.mjs status|speak|transcribe|cues|stills|render <slug> [args]';
if (!command || !slug || !/^[a-z0-9][a-z0-9-]*$/.test(slug)) {
  console.error(usage);
  process.exit(2);
}
const root = join('videos', slug);
if (!existsSync(root)) {
  console.error(`video folder not found: ${root}`);
  process.exit(1);
}
const run = (cmd, args) => execFileSync(cmd, args, {stdio: 'inherit'});
const content = () => JSON.parse(readFileSync(join(root, 'content.json'), 'utf8'));
const gate = (stage) => content().stages?.[stage]?.personCheck;

try {
  if (command === 'status') {
    // Status is what exists: file per stage, plus gate tercatat.
    console.log(root);
    for (const stage of STAGES) {
      const dir = join(root, stage);
      const files = existsSync(dir)
        ? readdirSync(dir).filter((f) => statSync(join(dir, f)).isFile()).sort()
        : [];
      console.log(`${stage}: ${files.length ? files.join(', ') : '(kosong)'}`);
    }
    if (existsSync(join(root, 'content.json'))) {
      const m = content();
      console.log(`currentStage: ${m.currentStage}`);
      for (const stage of STAGES) {
        const s = m.stages?.[stage];
        if (s) console.log(`gate ${stage}: state=${s.state} personCheck=${s.personCheck}`);
      }
    }
  } else if (command === 'speak') {
    const dir = join(root, '01_voice');
    const text = join(dir, 'performance.txt');
    if (!existsSync(text)) throw new Error(`missing ${text} (teks persis yang diucapkan)`);
    const voice = process.env.VOICE || 'en-US-ChristopherNeural';
    const rate = process.env.VOICE_RATE || '-5%';
    const pitch = process.env.VOICE_PITCH || '-2Hz';
    const media = join(dir, 'voice.mp3');
    run('edge-tts', ['--voice', voice, `--rate=${rate}`, `--pitch=${pitch}`, '--file', text, '--write-media', media]);
    const probe = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration,size', '-of', 'default=noprint_wrappers=1', media], {encoding: 'utf8'});
    writeFileSync(join(dir, 'voice-probe.txt'), probe);
    const sha = createHash('sha256').update(readFileSync(media)).digest('hex');
    writeFileSync(join(dir, 'voice.sha256'), `${sha}  voice.mp3\n`);
    console.log(`voice written: ${media} (${voice} rate=${rate} pitch=${pitch})`);
    console.log(probe.trim());
  } else if (command === 'transcribe') {
    const [language = 'en', model = 'base'] = rest;
    run('python3', ['scripts/transcribe.py', slug, language, model]);
  } else if (command === 'cues') {
    if (rest[0] === '--find') {
      const words = JSON.parse(readFileSync(join(root, '02_transcript/words.json'), 'utf8')).words;
      console.log(JSON.stringify(findQuote(words, rest[1] || '')));
    } else {
      const data = generate(root);
      const out = JSON.stringify(data, null, 2) + '\n';
      const path = join(root, '03_cues/cues.json');
      if (rest[0] === '--check') {
        if (!existsSync(path) || readFileSync(path, 'utf8') !== out) {
          throw new Error(`cues.json stale: regenerate with node scripts/studio.mjs cues ${slug}`);
        }
        console.log(`cues ok: ${data.length} beats, all quotes matched`);
      } else {
        writeFileSync(path, out);
      }
      for (const b of data) console.log(`${b.start.toFixed(2)}-${b.end.toFixed(2)} ${b.id} "${b.quote}"`);
    }
  } else if (command === 'stills') {
    const composition = rest[0];
    if (!composition) throw new Error('usage: studio.mjs stills <slug> <composition>');
    if (gate('03_cues') !== 'pass') throw new Error('Stage04 blocked: Stage03 person check belum pass tercatat');
    const cues = JSON.parse(readFileSync(join(root, '03_cues/cues.json'), 'utf8'));
    const dir = join(root, '04_scene/stills');
    mkdirSync(dir, {recursive: true});
    const fps = 30;
    const stills = cues.map((cue, i) => {
      const frame = Math.max(0, Math.floor(((cue.start + cue.end) / 2) * fps));
      const file = join(dir, `beat-${String(i + 1).padStart(2, '0')}-${cue.id.replaceAll('.', '-')}.png`);
      run('npx', ['remotion', 'still', 'src/index.ts', composition, file, `--frame=${frame}`]);
      return file;
    });
    const cols = Math.min(3, stills.length);
    const rows = Math.ceil(stills.length / cols);
    run('ffmpeg', ['-y', ...stills.flatMap((f) => ['-i', f]),
      '-filter_complex', `${stills.map((_, i) => `[${i}]scale=640:360[s${i}]`).join(';')};${stills.map((_, i) => `[s${i}]`).join('')}xstack=inputs=${stills.length}:layout=${stills.map((_, i) => `${(i % cols) * 640}_${Math.floor(i / cols) * 360}`).join('|')}[out]`,
      '-map', '[out]', '-frames:v', '1', join(root, '04_scene/contact-sheet.png')]);
    console.log(`stills: ${stills.length} beats, contact sheet ${join(root, '04_scene/contact-sheet.png')} (${cols}x${rows})`);
  } else if (command === 'render') {
    const composition = rest[0];
    if (!composition) throw new Error('usage: studio.mjs render <slug> <composition> [still_frames] [thumbnail_frame]');
    if (gate('04_scene') !== 'pass') throw new Error('Stage05 forbidden: Stage04 person check belum pass tercatat');
    const stillFrames = (rest[1] || '30,120,180,255,330,405').split(',').map((f) => f.trim()).filter(Boolean);
    const thumbnailFrame = rest[2] || '30';
    mkdirSync(join('public/videos', slug), {recursive: true});
    mkdirSync('out/sheets', {recursive: true});
    const voice = ['voice.wav', 'voice.mp3'].find((f) => existsSync(join(root, '01_voice', f)));
    if (!voice) throw new Error(`voice file not found in ${join(root, '01_voice')}`);
    writeFileSync(join('public/videos', slug, voice), readFileSync(join(root, '01_voice', voice)));
    run('npx', ['remotion', 'render', composition, `out/${slug}.mp4`]);
    stillFrames.forEach((frame, i) => {
      run('npx', ['remotion', 'still', composition, `out/sheets/still-${String(i + 1).padStart(2, '0')}.png`, `--frame=${frame}`]);
    });
    run('ffmpeg', ['-y', ...stillFrames.flatMap((_, i) => ['-i', `out/sheets/still-${String(i + 1).padStart(2, '0')}.png`]),
      '-filter_complex', `${stillFrames.map((_, i) => `[${i}]`).join('')}concat=n=${stillFrames.length}:v=1:a=0[t];[t]tile=3x2`,
      '-frames:v', '1', 'out/contact-sheet.png']);
    run('npx', ['remotion', 'still', composition, 'out/thumbnail.png', `--frame=${thumbnailFrame}`]);
    run('ffmpeg', ['-y', '-i', `out/${slug}.mp4`, '-vf', 'scale=-2:540', '-c:v', 'libx264', '-pix_fmt', 'yuv420p',
      '-c:a', 'aac', '-movflags', '+faststart', `out/${slug}-phone.mp4`]);
    if (existsSync(join(root, '05_render/DESCRIPTION.md'))) {
      writeFileSync('out/DESCRIPTION.md', readFileSync(join(root, '05_render/DESCRIPTION.md')));
    }
    for (const name of [slug, `${slug}-phone`]) {
      const probe = execFileSync('ffprobe', ['-v', 'error', '-show_format', '-show_streams', '-of', 'json', `out/${name}.mp4`], {encoding: 'utf8'});
      writeFileSync(`out/ffprobe${name === slug ? '' : '-phone'}.json`, probe);
      console.log(probe);
    }
  } else {
    console.error(usage);
    process.exit(2);
  }
} catch (error) {
  console.error(error.message || String(error));
  process.exit(1);
}
