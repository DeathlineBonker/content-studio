import React from "react";
import {AbsoluteFill, staticFile, useCurrentFrame} from "remotion";
import {Audio} from "@remotion/media";
import {colors, typography} from "../../../src/library/brand/ilhamsafari/tokens";
import {LivingDesk} from "../../../src/library/brand/ilhamsafari/objects/LivingDesk";
import {InkThread} from "../../../src/library/brand/ilhamsafari/objects/InkThread";
// Asset-first: complex objects are reusable illustrated assets verified in
// _shared/gallery/asset-sheet.png; scene code only assembles/animates them.
import handPencil from "../../../_shared/assets/ilhamsafari/hand-pencil.png";
import handOpen from "../../../_shared/assets/ilhamsafari/hand-open.png";
import machineArm from "../../../_shared/assets/ilhamsafari/machine-arm.png";
import brassGate from "../../../_shared/assets/ilhamsafari/brass-gate.png";
import paperStage from "../../../_shared/assets/ilhamsafari/paper-stage.png";
import isPlate from "../../../_shared/assets/ilhamsafari/is-plate.png";
import booksAsset from "../../../_shared/assets/ilhamsafari/books.png";
import inkBottle from "../../../_shared/assets/ilhamsafari/ink-bottle.png";
import genericSheet from "../../../_shared/assets/ilhamsafari/generic-sheet.png";
// Timing dibaca dari cues.json generated Stage03; caption dari transcript
// actual Stage02 (koreksi AI/cues sudah di captions.json). Jangan hardcode.
import cuesData from "../03_cues/cues.json";
import captionsData from "../02_transcript/captions.json";

type Cue = {id: string; start: number; end: number};
type Caption = {text: string; startMs: number; endMs: number};
const CUES = cuesData as Cue[];
const CAPTIONS = captionsData as Caption[];
const FPS = 30;
const END = CUES[CUES.length - 1].end;
export const BRAND_SYSTEM_FRAMES = Math.ceil(END * FPS) + 12;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const p = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
const ease = (v: number) => v * v * (3 - 2 * v);
const pe = (t: number, a: number, b: number) => ease(p(t, a, b));
const lerp = (a: number, b: number, v: number) => a + (b - a) * v;

/** Interpolasi keyframe kontinu [t, ...nilai] dengan smoothstep antar titik. */
const track = (t: number, keys: number[][]): number[] => {
  if (t <= keys[0][0]) return keys[0].slice(1);
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) {
      const v = ease((t - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0]));
      return keys[i].slice(1).map((end, j) => lerp(keys[i - 1][j + 1], end, v));
    }
  }
  return keys[keys.length - 1].slice(1);
};

const cue = (id: string): Cue => CUES.find((c) => c.id === id) ?? CUES[0];

/* ---- Section per beat (satu dunia, objek yang sama hidup lintas beat) ---- */

const sectionOpening = (t: number) => ({
  plateIn: pe(t, 0.25, 1.5),
  platePress: pe(t, 1.2, 1.9),
  panelOpen: pe(t, 1.2, 2.8),
  machineGlow: pe(t, 2.2, 4.0),
});

const sectionSystem = (t: number) => ({
  lineDraw: pe(t, cue("system").start + 0.2, 7.7),
  railGlow: pe(t, 7.2, 8.44),
});

const sectionMachine = (t: number) => ({
  armReach: pe(t, 8.6, 9.8),
  armX: lerp(660, 1420, pe(t, 9.8, 12.5)),
  armGrip: Math.abs(Math.sin(Math.max(0, t - 9.8) * 2.4)) * p(t, 9.8, 10.4) * (1 - p(t, 12.4, 13)),
  notchLit: [0, 1, 2, 3, 4].map((i) => pe(t, 9.9 + i * 0.55, 10.4 + i * 0.55)),
});

const sectionChain = (t: number) => ({
  inkUp: pe(t, 13.1, 14.3),
  inkWrite: pe(t, 13.2, 19.4),
});

const sectionChainScene = (t: number) => ({
  foldIn: pe(t, 17.8, 21.0),
  stageGlow: pe(t, 18.8, 20.2),
});

const sectionGate = (t: number) => ({
  templateIn: pe(t, 22.35, 23.3),
  templateAway: pe(t, 23.6, 24.5),
  gateLamp: pe(t, 23.45, 24.05),
  gateOpen: pe(t, 23.9, 24.7),
});

const sectionClosing = (t: number) => ({
  foldBack: pe(t, 25.6, 27.6),
  plateGlide: pe(t, 26.0, 28.2),
  lineFade: pe(t, 25.8, 27.2),
  handLeave: pe(t, 26.6, 28.7),
});

/* Kamera kontinu: macro → follow garis → cutaway → naik tinta → orbit
   panggung → hold gerbang → pull-back. [t, scale, focusX, focusY, rot] */
const CAMERA = [
  [0, 1.68, 500, 480, -0.8],
  [2, 1.48, 620, 520, 0],
  [4, 1.24, 820, 560, 0],
  [8.44, 1.12, 960, 580, 0.4],
  [10.6, 1.42, 900, 690, 0],
  [13, 1.2, 920, 600, 0],
  [15.2, 1.3, 900, 545, -0.6],
  [17.54, 1.16, 970, 540, 0],
  [19.6, 1.38, 1010, 515, -2.6],
  [22.2, 1.28, 1080, 525, 1.8],
  [23.6, 1.36, 1150, 535, 0.6],
  [25.24, 1.14, 1040, 535, 0],
  [27.2, 0.96, 960, 540, 0],
  [29.28, 0.9, 960, 550, 0],
];

/* Tangan yang sama sepanjang video. [t, x, y, rot, curl, opacity] */
const HAND = [
  [0, 340, 300, -8, 0.45, 1],
  [1.4, 320, 320, -6, 0.55, 1],
  [2.2, 450, 260, -4, 0.3, 1],
  [3.6, 540, 300, -2, 0.28, 1],
  [4.4, 470, 545, -7, 0.42, 1],
  [7.7, 1620, 445, -5, 0.42, 1],
  [8.2, 1480, 225, -3, 0.3, 1],
  [8.9, 760, 245, -3, 0.35, 1],
  [9.8, 690, 380, -4, 0.55, 1],
  [12.5, 1490, 335, -3, 0.55, 1],
  [13.4, 1430, 270, -6, 0.22, 1],
  [17.2, 1450, 320, -5, 0.2, 1],
  [18.2, 720, 220, 2, 0.18, 1],
  [21.6, 1310, 205, 5, 0.18, 1],
  [22.6, 1500, 300, 4, 0.45, 1],
  [23.7, 1580, 380, 6, 0.55, 1],
  [24.4, 1720, 520, 10, 0.65, 1],
  [25.3, 1560, 210, 4, 0.35, 1],
  [26.6, 1300, 170, 0, 0.3, 1],
  [27.3, 1500, 120, 6, 0.28, 1],
  [28.5, 1720, -140, 10, 0.24, 0],
  [29.28, 1700, -180, 10, 0.24, 0],
];

const NOTCHES: [number, number][] = [
  [625, 631],
  [835, 621],
  [1045, 597],
  [1255, 567],
  [1462, 541],
];

/** Lembaran template generik — asset, dilipat pergi tangan. */
const GenericSheet: React.FC<{inn: number; away: number}> = ({inn, away}) => {
  const x = lerp(2160, 1645, inn) + away * 560;
  const y = lerp(320, 420, inn) + away * 360;
  const rot = lerp(9, -3, inn) + away * 38;
  const squash = 1 - away * 0.55;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${squash} 1)`} opacity={inn * 0.98}>
      <image href={genericSheet} x={-190} y={-150} width={380} height={300} />
    </g>
  );
};

export const BrandSystemTestScene: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;

  const opening = sectionOpening(t);
  const system = sectionSystem(t);
  const machine = sectionMachine(t);
  const chain = sectionChain(t);
  const chainScene = sectionChainScene(t);
  const gate = sectionGate(t);
  const closing = sectionClosing(t);

  const fold = chainScene.foldIn * (1 - closing.foldBack);
  const inkFade = Math.max(0, 1 - chainScene.foldIn * 1.45) * (1 - closing.foldBack * 0.92);
  const machinePulse = 0.92 + Math.sin(t * 2.1) * 0.08;
  const machineGlow = opening.machineGlow * machinePulse;

  const [camScale, camX, camY, camRot] = track(t, CAMERA);
  const [handX, handY, handRot, handCurl, handOpacity] = track(t, HAND);
  const pencil = t >= cue("system").start && t < cue("system.machine").start;

  /* Plat IS satu-satunya: margin opening → meluncur jadi plat closing. */
  const plateToStage = pe(t, 16.8, 19.4);
  const plateX = lerp(lerp(285, 1010, plateToStage), 960, closing.plateGlide);
  const plateY = lerp(lerp(452, 698, plateToStage), 468, closing.plateGlide) - (1 - opening.plateIn) * 130;
  const plateScale = lerp(lerp(1.05, 0.55, plateToStage), 1.9, closing.plateGlide);
  const platePress = Math.max(opening.platePress, pe(t, 27.9, 28.4));

  const nowMs = t * 1000;
  const caption =
    CAPTIONS.find((c) => nowMs >= c.startMs && nowMs < c.endMs) ??
    [...CAPTIONS].reverse().find((c) => nowMs >= c.endMs && nowMs < c.endMs + 1400);
  const capOpacity = caption
    ? Math.max(0.92, Math.min(p(nowMs, caption.startMs, caption.startMs + 90), 1))
    : 0;

  return (
    <AbsoluteFill style={{background: "#E9E1D0", overflow: "hidden"}}>
      {/* Stage01 voice; studio.mjs copies it to public/videos/<slug>/voice.mp3 */}
      <Audio src={staticFile("videos/2026-12-24-brand-system-test/voice.mp3")} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <g transform={`translate(960 540) scale(${camScale}) rotate(${camRot}) translate(${-camX} ${-camY})`}>
          <LivingDesk panelOpen={opening.panelOpen} machineGlow={machineGlow} />
          <image href={booksAsset} x={95} y={150} width={430} height={320} />
          <image href={inkBottle} x={1565} y={285} width={140} height={190} />

          {/* panggung mini lipat dari kertas bertinta yang sama */}
          <g opacity={1 - fold} transform={`translate(1010 560) rotate(-1) scale(1 ${1 - fold * 0.5})`}>
            <image href={genericSheet} x={-410} y={-190} width={820} height={380} />
          </g>
          <g
            transform={`translate(${lerp(1010, 960, closing.foldBack)} ${lerp(738, 640, closing.foldBack)}) scale(${lerp(1, 0.3, closing.foldBack)})`}
            opacity={fold * (1 - closing.foldBack * 0.85)}
          >
            <image href={paperStage} x={-430} y={-560} width={860} height={560} />
          </g>

          {/* plat IS yang sama, opening dan closing */}
          <g transform={`translate(${plateX} ${plateY}) scale(${plateScale})`} opacity={opening.plateIn}>
            <image href={isPlate} x={-110} y={-110} width={220} height={220} />
          </g>

          {/* benang tinta + transcript di atas lembar yang akan melipat */}
          <InkThread progress={chain.inkUp} write={chain.inkWrite} fade={Math.max(0, inkFade)} />

          {/* garis arah sage → rel cahaya */}
          <path
            d="M420 660 C 700 600, 900 640, 1150 575 S 1480 520, 1620 545"
            fill="none"
            stroke={colors.sage}
            strokeWidth={15}
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={100}
            strokeDashoffset={100 * (1 - system.lineDraw)}
            opacity={(0.28 + system.railGlow * 0.4 - closing.lineFade * 0.45) * (1 - pe(t, 13, 14) * 0.85)}
          />
          <path
            d="M420 660 C 700 600, 900 640, 1150 575 S 1480 520, 1620 545"
            fill="none"
            stroke={colors.sage} opacity={1 - closing.lineFade * 0.75}
            strokeWidth={6.5 - closing.lineFade * 4}
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={100}
            strokeDashoffset={100 * (1 - system.lineDraw)}
          />

          {/* takik gerbang kecil + blok yang dibangun mesin di sepanjang garis */}
          {NOTCHES.map(([x, y], i) => {
            const lit = machine.notchLit[i];
            const built = pe(t, 10.1 + i * 0.55, 10.7 + i * 0.55);
            return (
              <g key={i} opacity={system.lineDraw * (1 - pe(t, 13, 14.5) * 0.78) * (1 - closing.foldBack * 0.7)}>
                <rect x={x - 7} y={y - 62} width={14} height={66} rx={5} fill="#8A6A3C" />
                <circle cx={x} cy={y - 78} r={26} fill="#A9C6B0" opacity={0.45 * lit} />
                <circle cx={x} cy={y - 78} r={12} fill={lit > 0.4 ? "#A9C6B0" : "#5E6B5F"} stroke="#8A6A3C" strokeWidth={4} />
                <g transform={`translate(${x + 26} ${y - 6}) scale(${built})`}>
                  <rect x={-32} y={-52} width={64} height={52} rx={3} fill="#F3ECDB" stroke="#C9B98F" strokeWidth={3} />
                  <rect x={-32} y={-52} width={64} height={15} fill={colors.sage} opacity={0.85} />
                </g>
              </g>
            );
          })}

          {/* lengan mesin di bawah meja, mengikuti garis, tidak mendahului */}
          <g
            transform={`translate(${lerp(machine.armX, 720, pe(t, 12.6, 13.8))} ${lerp(1150, 1006, pe(t, 8.44, 9.6)) + pe(t, 12.6, 14.2) * 400 + closing.foldBack * 60}) scale(${lerp(0.8, 0.5, pe(t, 12.6, 13.8))})`}
            opacity={pe(t, 8.44, 8.7)}
          >
<image href={machineArm} x={-230} y={-500} width={460} height={500} transform={`rotate(${-4 + machine.armGrip * 5} 0 0)`} />
          </g>

          {/* gerbang kuningan di mulut panggung */}
          <g transform={`translate(1310 ${748 + (1 - pe(t, 21.6, 23.0)) * 920 + closing.foldBack * 920}) scale(1.02)`}>
<defs>
              <clipPath id="gate-left"><rect x={-200} y={-520} width={200} height={520} /></clipPath>
              <clipPath id="gate-right"><rect x={0} y={-520} width={200} height={520} /></clipPath>
            </defs>
            <g transform={`translate(${-gate.gateOpen * 95} 0)`} clipPath="url(#gate-left)">
              <image href={brassGate} x={-200} y={-520} width={400} height={520} />
            </g>
            <g transform={`translate(${gate.gateOpen * 95} 0)`} clipPath="url(#gate-right)">
              <image href={brassGate} x={-200} y={-520} width={400} height={520} />
            </g>
            <circle cx={0} cy={-492} r={70} fill="#A9C6B0" opacity={gate.gateLamp * 0.35} />
            <path d="M0 -420 L430 -300 L430 -40 L0 0 Z" fill="#FFE9BE" opacity={gate.gateOpen * 0.28} />
          </g>

          <GenericSheet inn={gate.templateIn} away={gate.templateAway} />

          {/* tangan manusia yang sama, hidup lintas beat */}
          <g transform={`translate(${handX} ${handY}) rotate(${handRot}) scale(0.78)`} opacity={handOpacity}>
<image href={handOpen} x={-300} y={-330} width={600} height={490} opacity={pencil ? 0 : 1} />
            <image href={handPencil} x={-270} y={-360} width={540} height={535} opacity={pencil ? 1 : 0} />
          </g>
        </g>
      </svg>

      {/* caption sinkron voice, koreksi AI/cues; bukan headline */}
      {caption ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 40,
            display: "flex",
            justifyContent: "center",
            opacity: capOpacity,
            transform: `translateY(${(1 - capOpacity) * 12}px)`,
          }}
        >
          <div
            style={{
              fontFamily: typography.body,
              fontSize: 52,
              color: colors.soot,
              background: "rgba(251,249,245,0.96)",
              borderTop: `3px solid ${colors.sage}`,
              padding: "14px 38px 18px",
              boxShadow: "0 14px 34px rgba(60,48,30,0.22)",
              letterSpacing: 0.2,
            }}
          >
            {caption.text}
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

