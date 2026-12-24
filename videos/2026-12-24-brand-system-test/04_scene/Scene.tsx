import React from "react";
import {AbsoluteFill, staticFile, useCurrentFrame} from "remotion";
import {Audio} from "@remotion/media";
import {typography} from "../../../src/library/brand/ilhamsafari/tokens";
import {LivingDesk} from "../../../src/library/brand/ilhamsafari/objects/LivingDesk";
import {HumanHand} from "../../../src/library/brand/ilhamsafari/objects/HumanHand";
import {MachineArm} from "../../../src/library/brand/ilhamsafari/objects/MachineArm";
import {InkThread, DirectionLine} from "../../../src/library/brand/ilhamsafari/objects/InkThread";
import {FoldStage} from "../../../src/library/brand/ilhamsafari/objects/FoldStage";
import {BrassGate, GateNotch} from "../../../src/library/brand/ilhamsafari/objects/BrassGate";
import {EmbossPlate} from "../../../src/library/brand/ilhamsafari/objects/EmbossPlate";
import {DeskBooks} from "../../../src/library/brand/ilhamsafari/objects/DeskBooks";
import {InkBottle} from "../../../src/library/brand/ilhamsafari/objects/InkBottle";
import {GenericSheet} from "../../../src/library/brand/ilhamsafari/objects/GenericSheet";

// Full-code redo: nol ilustrasi binary. Semua objek adalah komponen
// SVG/React parametrik kit; scene hanya merakit + menggerakkan parameter.
// Timing dari cues.json generated Stage03; caption dari captions.json
// Stage02 (koreksi AI/cues). Jangan hardcode timing beat.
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

/** Interpolasi keyframe kontinu [t, ...nilai], smoothstep antar titik. */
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

/* Kamera kontinu: macro plat → ikuti garis → cutaway mesin → naik
   tinta → orbit panggung → hold gerbang → pull-back.
   [t, scale, focusX, focusY, rot] */
const CAMERA = [
  [0, 1.42, 560, 500, -0.8],
  [2, 1.3, 680, 530, 0],
  [4, 1.16, 860, 560, 0],
  [8.44, 1.08, 960, 580, 0.4],
  [10.6, 1.24, 920, 640, 0],
  [13, 1.14, 940, 600, 0],
  [15.2, 1.2, 930, 560, -0.6],
  [17.54, 1.1, 980, 560, 0],
  [19.6, 1.26, 1010, 540, -2.2],
  [22.2, 1.18, 1080, 550, 1.6],
  [23.6, 1.24, 1150, 560, 0.6],
  [25.24, 1.06, 1040, 550, 0],
  [27.2, 0.94, 960, 545, 0],
  [29.28, 0.9, 960, 550, 0],
];

/* Tangan yang sama sepanjang video, skala tetap 0.72.
   [t, x, y, rot, curl, opacity] — titik asal komponen di telapak;
   ujung pensil ≈ asal + (-55, +114) pada skala ini. */
const HAND = [
  [0, 300, 330, -8, 0.62, 1],      // menahan plat di margin
  [1.4, 308, 348, -6, 0.72, 1],    // menekan plat
  [2.4, 392, 300, -4, 0.4, 1],     // lepas, bergerak ke awal garis
  [4.0, 475, 546, -5, 0.5, 1],     // ujung pensil di (420,660)
  [5.6, 815, 506, -4, 0.5, 1],     // menggambar garis
  [7.0, 1205, 461, -3, 0.5, 1],
  [7.7, 1545, 436, -3, 0.5, 1],    // garis selesai di (1490,550)
  [8.6, 700, 470, -4, 0.66, 1],    // kembali menahan takik pertama
  [9.8, 700, 470, -4, 0.72, 1],
  [10.7, 910, 452, -3, 0.72, 1],   // takik berikutnya
  [11.5, 1120, 430, -3, 0.72, 1],
  [12.3, 1330, 404, -3, 0.72, 1],
  [13.0, 1500, 392, -4, 0.6, 1],
  [14.2, 1560, 300, -6, 0.3, 1],  // memeriksa tinta naik
  [17.2, 1520, 330, -5, 0.28, 1],
  [18.4, 760, 250, 2, 0.3, 1],    // memeriksa lapisan panggung
  [20.4, 1240, 232, 5, 0.3, 1],
  [22.0, 1420, 300, 4, 0.5, 1],
  [23.2, 1560, 360, 6, 0.66, 1],  // mendorong lembaran generik
  [24.4, 1720, 470, 10, 0.6, 1],   // lembaran dilipat pergi
  [25.4, 1500, 260, 4, 0.34, 1],
  [26.8, 1280, 200, 0, 0.3, 1],
  [28.0, 1520, 120, 6, 0.28, 1],  // meninggalkan frame
  [29.28, 1780, -160, 10, 0.26, 0],
];

const NOTCHES: [number, number][] = [
  [625, 631], [835, 621], [1045, 597], [1255, 567], [1462, 541],
];

export const BrandSystemTestScene: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const sOpening = cue("opening").start;
  const sSystem = cue("system").start;
  const sMachine = cue("system.machine").start;
  const sChain = cue("chain").start;
  const sScene = cue("chain.scene").start;
  const sGate = cue("gate").start;
  const sClosing = cue("closing").start;

  // Beat 1 opening: plat diletakkan, panel terangkat, mesin menyala
  const plateIn = pe(t, sOpening + 0.2, sOpening + 1.3);
  const platePress = Math.max(pe(t, 1.1, 1.8), pe(t, 27.9, 28.4));
  const panelOpen = pe(t, 1.9, 3.7) * (1 - pe(t, 26.4, 28.4) * 0.55);
  const machineGlow = pe(t, 2.1, 4.0) * (0.92 + Math.sin(t * 2.1) * 0.08);

  // Beat 2 system: garis arah digambar, menjadi rel cahaya
  const lineDraw = pe(t, sSystem + 0.15, 7.7);
  const railGlow = pe(t, 7.1, sMachine);
  const lineFade = pe(t, 25.8, 27.4);

  // Beat 3 system.machine: arm bangun hanya di beat ini, mengikuti garis
  const armRise = pe(t, sMachine, sMachine + 1.1);
  const armTravel = pe(t, sMachine + 1.2, 12.5);
  const armX = lerp(620, 1440, armTravel);
  const armY = lerp(1240, 1018, armRise) + pe(t, 12.6, 13.8) * 230 + pe(t, 25.6, 27.4) * 60;
  const armReach = pe(t, sMachine + 0.3, sMachine + 1.6) * (1 - pe(t, 12.6, 13.6) * 0.7);
  const armGrip = Math.abs(Math.sin(Math.max(0, t - 9.7) * 2.6)) * p(t, 9.7, 10.2) * (1 - p(t, 12.4, 13));
  const notchLit = NOTCHES.map((_, i) => pe(t, 9.55 + i * 0.62, 9.95 + i * 0.62));
  const notchBuilt = NOTCHES.map((_, i) => pe(t, 9.95 + i * 0.62, 10.5 + i * 0.62));

  // Beat 4 chain: benang tinta naik + menulis; buku membuka, botol riple
  const inkUp = pe(t, sChain + 0.1, sChain + 1.3);
  const inkWrite = pe(t, sChain + 0.4, sScene + 1.6);
  const booksOpen = pe(t, sChain + 0.6, sChain + 2.2) * (1 - pe(t, 25.8, 27.6));
  const bottleDip = Math.sin(clamp01(p(t, sChain + 0.4, sChain + 2.4)) * Math.PI);

  // Beat 5 chain.scene: kertas bertinta melipat jadi panggung
  const foldIn = pe(t, sScene + 0.5, 21.0);
  const foldBack = pe(t, 25.6, 27.6);
  const fold = foldIn * (1 - foldBack);
  const stageGlow = pe(t, 18.8, 20.4) * (1 - foldBack * 0.8);
  const inkFade = Math.max(0, 1 - foldIn * 1.5) * (1 - foldBack * 0.9);

  // Beat 6 gate: lembaran generik masuk + dilipat pergi; gerbang membuka
  const sheetIn = pe(t, sGate + 0.15, sGate + 1.1);
  const sheetAway = pe(t, 23.6, 24.5);
  const sheetX = lerp(2280, 1635, sheetIn) + sheetAway * 620;
  const sheetY = lerp(330, 430, sheetIn) + sheetAway * 330;
  const gateRise = pe(t, 21.7, 23.0) * (1 - pe(t, 25.8, 27.2));
  const gateLamp = pe(t, 23.45, 24.05);
  const gateOpen = pe(t, 23.9, 24.7);

  // Satu plat IS: margin → lantai panggung → plat closing tengah
  const plateToStage = pe(t, 16.9, 19.2);
  const plateGlide = pe(t, 26.0, 28.1);
  const plateX = lerp(lerp(330, 1010, plateToStage), 960, plateGlide);
  const plateY = lerp(lerp(560, 806, plateToStage), 500, plateGlide) - (1 - plateIn) * 150;
  const plateSize = lerp(lerp(196, 128, plateToStage), 318, plateGlide);

  const [camScale, camX, camY, camRot] = track(t, CAMERA);
  const [handX, handY, handRot, handCurl, handOpacity] = track(t, HAND);

  // Caption: segmen aktif; di gap tahan caption terakhir (tidak fade hilang)
  const nowMs = t * 1000;
  const caption =
    CAPTIONS.find((c) => nowMs >= c.startMs && nowMs < c.endMs) ??
    [...CAPTIONS].reverse().find((c) => nowMs >= c.endMs);
  const capIn = caption ? p(nowMs, caption.startMs, caption.startMs + 90) : 0;

  return (
    <AbsoluteFill style={{background: "#E9E1D0", overflow: "hidden"}}>
      <Audio src={staticFile("videos/2026-12-24-brand-system-test/voice.mp3")} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <g transform={`translate(960 540) scale(${camScale}) rotate(${camRot}) translate(${-camX} ${-camY})`}>
          <LivingDesk panelOpen={panelOpen} machineGlow={machineGlow} />

          {/* props meja yang sama sepanjang video */}
          <g transform="translate(302 392) scale(0.92)">
            <DeskBooks open={booksOpen} />
          </g>
          <g transform="translate(1652 468) scale(0.94)">
            <InkBottle level={0.72} dip={bottleDip} />
          </g>

          {/* kertas bertinta yang sama: lembar rata → panggung → rata lagi */}
          <g transform="translate(1010 768) scale(0.94)">
            <FoldStage fold={fold} glow={stageGlow} />
          </g>

          {/* garis arah sage + takik gerbang kecil */}
          <DirectionLine draw={lineDraw} glow={railGlow} fade={lineFade} />
          {NOTCHES.map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}
              opacity={lineDraw * (1 - pe(t, 13.2, 14.6) * 0.72) * (1 - foldBack * 0.75)}>
              <GateNotch lit={notchLit[i]} built={notchBuilt[i]} />
            </g>
          ))}

          {/* benang tinta menulis transcript di kertas yang sama */}
          {inkUp > 0 ? (
            <InkThread progress={inkUp} write={inkWrite} fade={Math.max(0, inkFade)} />
          ) : null}

          {/* lengan mesin: hanya bangun di beat system.machine */}
          <g transform={`translate(${armX} ${armY}) scale(0.52)`} opacity={armRise}>
            <MachineArm reach={armReach} grip={armGrip} lamp={railGlow} />
          </g>

          {/* gerbang kuningan di mulut panggung */}
          <g transform={`translate(1312 ${lerp(1180, 800, gateRise)}) scale(0.74)`}
            opacity={gateRise}>
            <BrassGate open={gateOpen} lamp={gateLamp} />
          </g>

          {/* lembaran template generik (antagonis) */}
          <g transform={`translate(${sheetX} ${sheetY}) rotate(${lerp(9, -3, sheetIn)}) scale(0.92)`}
            opacity={sheetIn}>
            <GenericSheet foldAway={sheetAway} gloss={0.75} />
          </g>

          {/* SATU plat IS: opening margin, lantai panggung, closing tengah */}
          <g transform={`translate(${plateX} ${plateY})`} opacity={plateIn}>
            <EmbossPlate size={plateSize} press={platePress} />
          </g>

          {/* tangan manusia yang sama, skala tetap, hidup lintas beat */}
          <g transform={`translate(${handX} ${handY}) rotate(${handRot}) scale(0.72)`}
            opacity={handOpacity}>
            <HumanHand curl={handCurl} pencil pose="hold" />
          </g>
        </g>
      </svg>

      {/* caption sinkron, terbaca, bukan headline; tanpa label QC */}
      {caption ? (
        <div style={{
          position: "absolute", left: 0, right: 0, bottom: 44,
          display: "flex", justifyContent: "center",
          opacity: 0.55 + capIn * 0.45,
        }}>
          <div style={{
            fontFamily: typography.body, fontSize: 44, lineHeight: 1.25,
            color: "#F4F0E8", background: "rgba(28,26,24,0.88)",
            padding: "14px 34px", borderRadius: 10, maxWidth: 1420,
            textAlign: "center", letterSpacing: 0.2,
            boxShadow: "0 10px 34px rgba(28,26,24,0.35)",
          }}>
            {caption.text}
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
