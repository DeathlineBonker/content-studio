import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {colors, typography} from "../../../src/library/brand/ilhamsafari/tokens";
import {LivingDesk} from "../../../src/library/brand/ilhamsafari/objects/LivingDesk";
import {HumanHand} from "../../../src/library/brand/ilhamsafari/objects/HumanHand";
import {MachineArm} from "../../../src/library/brand/ilhamsafari/objects/MachineArm";
import {InkThread} from "../../../src/library/brand/ilhamsafari/objects/InkThread";
import {FoldStage} from "../../../src/library/brand/ilhamsafari/objects/FoldStage";
import {BrassGate} from "../../../src/library/brand/ilhamsafari/objects/BrassGate";
import {EmbossPlate} from "../../../src/library/brand/ilhamsafari/objects/EmbossPlate";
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
  panelOpen: pe(t, 1.6, 3.4),
  machineGlow: pe(t, 2.2, 4.0),
});

const sectionSystem = (t: number) => ({
  lineDraw: pe(t, cue("system").start + 0.2, 7.7),
  railGlow: pe(t, 7.2, 8.44),
});

const sectionMachine = (t: number) => ({
  armReach: pe(t, 8.6, 9.8),
  armX: lerp(660, 1160, pe(t, 9.8, 12.5)),
  armGrip: Math.abs(Math.sin(Math.max(0, t - 9.8) * 2.4)) * p(t, 9.8, 10.4) * (1 - p(t, 12.4, 13)),
  notchLit: [0, 1, 2, 3, 4].map((i) => pe(t, 9.9 + i * 0.55, 10.4 + i * 0.55)),
});

const sectionChain = (t: number) => ({
  inkUp: pe(t, 13.1, 14.3),
  inkWrite: pe(t, 13.7, 17.3),
});

const sectionChainScene = (t: number) => ({
  foldIn: pe(t, 17.8, 19.6),
  stageGlow: pe(t, 18.8, 20.2),
});

const sectionGate = (t: number) => ({
  templateIn: pe(t, 22.35, 23.3),
  templateAway: pe(t, 23.15, 24.15),
  gateLamp: pe(t, 23.45, 24.05),
  gateOpen: pe(t, 24.0, 24.9),
});

const sectionClosing = (t: number) => ({
  foldBack: pe(t, 25.6, 27.2),
  plateGlide: pe(t, 25.8, 27.4),
  lineFade: pe(t, 25.8, 27.2),
  handLeave: pe(t, 26.6, 28.7),
});

/* Kamera kontinu: macro → follow garis → cutaway → naik tinta → orbit
   panggung → hold gerbang → pull-back. [t, scale, focusX, focusY, rot] */
const CAMERA = [
  [0, 1.3, 580, 510, -0.6],
  [2, 1.2, 700, 540, 0],
  [4, 1.1, 860, 560, 0],
  [8.44, 1.05, 980, 575, 0.3],
  [10.6, 1.16, 950, 660, 0],
  [13, 1.1, 930, 590, 0],
  [15.2, 1.14, 920, 545, -0.5],
  [17.54, 1.08, 985, 540, 0],
  [19.6, 1.15, 1010, 525, -1.8],
  [22.2, 1.12, 1060, 530, 1.4],
  [23.6, 1.14, 1130, 540, 0.5],
  [25.24, 1.06, 1040, 535, 0],
  [27.2, 0.98, 960, 540, 0],
  [29.28, 0.94, 960, 550, 0],
];

/* Tangan yang sama sepanjang video. [t, x, y, rot, curl, opacity] */
const HAND = [
  [0, 340, 300, -8, 0.45, 1],
  [1.4, 320, 320, -6, 0.55, 1],
  [2.2, 450, 260, -4, 0.3, 1],
  [3.6, 540, 300, -2, 0.28, 1],
  [4.4, 470, 545, -7, 0.42, 1],
  [7.7, 1620, 445, -5, 0.42, 1],
  [8.2, 1480, 90, -3, 0.3, 1],
  [8.9, 720, 110, -3, 0.35, 1],
  [9.8, 690, 380, -4, 0.55, 1],
  [12.5, 1490, 335, -3, 0.55, 1],
  [13.4, 1430, 270, -6, 0.22, 1],
  [17.2, 1450, 320, -5, 0.2, 1],
  [18.2, 720, 220, 2, 0.18, 1],
  [21.6, 1310, 205, 5, 0.18, 1],
  [22.6, 1660, 260, 8, 0.45, 1],
  [24.4, 1840, 500, 14, 0.65, 1],
  [25.3, 1560, 210, 4, 0.35, 1],
  [26.6, 1300, 170, 0, 0.3, 1],
  [28.2, 1520, 60, 6, 0.26, 1],
  [29.28, 1700, -180, 10, 0.24, 0],
];

const NOTCHES: [number, number][] = [
  [625, 631],
  [835, 621],
  [1045, 597],
  [1255, 567],
  [1462, 541],
];

/** Lembaran template generik mengkilap — antagonis beat gate, dilipat pergi. */
const GenericSheet: React.FC<{inn: number; away: number}> = ({inn, away}) => {
  const x = lerp(2160, 1645, inn) + away * 560;
  const y = lerp(320, 420, inn) + away * 360;
  const rot = lerp(9, -3, inn) + away * 38;
  const squash = 1 - away * 0.55;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${squash * 0.52} 0.52)`} opacity={inn * 0.96}>
      <defs>
        <linearGradient id="generic-gloss" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#EFEEE9" />
          <stop offset="0.45" stopColor="#E2E0D8" />
          <stop offset="0.55" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#CFCBC0" />
        </linearGradient>
      </defs>
      <ellipse cx={10} cy={215} rx={215} ry={26} fill="#7A6A4E" opacity={0.28} />
      <rect x={-205} y={-200} width={410} height={400} rx={18} fill="url(#generic-gloss)" stroke="#B8B2A4" strokeWidth={2} />
      <rect x={-205} y={-200} width={410} height={86} rx={18} fill="#8A8D90" />
      <circle cx={-150} cy={-157} r={24} fill="#FFFFFF" opacity={0.9} />
      {[-70, -18, 34, 86].map((yy, i) => (
        <rect key={yy} x={-160} y={yy} width={320 - i * 52} height={20} rx={10} fill="#B9BDC2" opacity={0.85} />
      ))}
      <rect x={-160} y={140} width={150} height={42} rx={21} fill="#8A8D90" />
      <path d="M-205 -200 L60 -200 L-120 200 L-205 200 Z" fill="#FFFFFF" opacity={0.35} />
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
  const plateToStage = pe(t, 17.7, 19.2);
  const plateX = lerp(lerp(285, 1010, plateToStage), 960, closing.plateGlide);
  const plateY = lerp(lerp(452, 690, plateToStage), 468, closing.plateGlide) - (1 - opening.plateIn) * 130;
  const plateScale = lerp(lerp(1.05, 0.62, plateToStage), 1.55, closing.plateGlide);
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
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <g transform={`translate(960 540) scale(${camScale}) rotate(${camRot}) translate(${-camX} ${-camY})`}>
          <LivingDesk panelOpen={opening.panelOpen} machineGlow={machineGlow} />

          {/* plat IS yang sama, opening dan closing */}
          <g transform={`translate(${plateX} ${plateY}) scale(${plateScale})`} opacity={opening.plateIn}>
            <EmbossPlate size={196} press={platePress} />
          </g>

          {/* panggung mini lipat dari kertas bertinta yang sama */}
          <g
            transform={`translate(${lerp(1010, 960, closing.foldBack)} ${lerp(738, 640, closing.foldBack)}) scale(${lerp(1, 0.3, closing.foldBack)})`}
            opacity={1 - closing.foldBack * 0.85}
          >
            <FoldStage fold={fold} glow={chainScene.stageGlow} />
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
            opacity={0.28 + system.railGlow * 0.4 - closing.lineFade * 0.45}
          />
          <path
            d="M420 660 C 700 600, 900 640, 1150 575 S 1480 520, 1620 545"
            fill="none"
            stroke={closing.lineFade > 0.6 ? colors.hairline : colors.sage}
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
            transform={`translate(${machine.armX} ${lerp(1150, 1006, pe(t, 8.44, 9.6)) + pe(t, 13, 14.2) * 125 + closing.foldBack * 150}) scale(0.8)`}
            opacity={pe(t, 8.44, 9.1) * (1 - pe(t, 13, 13.9)) * Math.max(0, 1 - closing.foldBack * 1.7)}
          >
            <MachineArm reach={machine.armReach} grip={machine.armGrip} lamp={machineGlow} />
          </g>

          {/* gerbang kuningan di mulut panggung */}
          <g transform="translate(1512 748) scale(1.02)" opacity={pe(t, 19.8, 21.2) * Math.max(0, 1 - closing.foldBack * 1.7)}>
            <BrassGate open={gate.gateOpen} lamp={gate.gateLamp} />
          </g>

          <GenericSheet inn={gate.templateIn} away={gate.templateAway} />

          {/* tangan manusia yang sama, hidup lintas beat */}
          <g transform={`translate(${handX} ${handY}) rotate(${handRot}) scale(0.6)`} opacity={handOpacity}>
            <HumanHand curl={handCurl} pencil={pencil} pose={t < 4 ? 'hold' : t < 8.44 ? 'point' : t < 13 ? 'hold' : t < 17.54 ? 'open' : t < 22.2 ? 'open' : t < 25.24 ? 'push' : 'open'} />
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
