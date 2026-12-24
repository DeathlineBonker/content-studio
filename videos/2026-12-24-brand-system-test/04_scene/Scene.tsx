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
  [0, 1.24, 640, 525, -0.6],
  [4, 1.13, 860, 560, 0],
  [8.44, 1.06, 960, 580, 0.3],
  [13, 1.09, 960, 590, 0],
  [17.54, 1.06, 980, 560, 0],
  [19.9, 1.12, 1000, 550, -1.4],
  [22.2, 1.1, 1030, 550, 0.8],
  [25.24, 1.02, 1000, 545, 0],
  [29.28, 0.94, 960, 550, 0],
];

/* Tangan yang sama sepanjang video, skala tetap 0.58.
   [t, x, y, rot, curl, opacity] — titik asal komponen di telapak;
   ujung grafit = asal + (-40, +175) pada skala ini. */
const HAND = [
  [0, 390, 315, -6, 0.55, 1],      // ujung pensil di tepi atas plat (350,490)
  [1.5, 398, 325, -6, 0.78, 1],    // menekan plat, kontak terjaga
  [2.6, 452, 392, -5, 0.42, 1],    // lepas menuju awal garis
  [4.0, 460, 485, -5, 0.5, 1],     // ujung pensil tepat di awal garis (420,660)
  [5.6, 860, 443, -4, 0.5, 1],     // menggambar: ujung di (820,618) di atas garis
  [7.0, 1280, 390, -3, 0.5, 1],    // ujung di (1240,565)
  [7.7, 1530, 360, -3, 0.5, 1],    // garis selesai, ujung di (1490,535)
  [9.0, 680, 373, -4, 0.7, 1],     // kembali menahan takik 1: ujung di lampu (640,548)
  [9.9, 680, 373, -4, 0.78, 1],
  [10.55, 875, 359, -3, 0.78, 1],  // takik 2 (835,534), arm menjepit di belakangnya
  [11.35, 1055, 339, -3, 0.78, 1], // takik 3 (1015,514)
  [12.15, 1295, 295, -3, 0.78, 1], // takik 4 (1255,470)
  [12.9, 1505, 271, -4, 0.72, 1],  // takik 5 (1465,446)
  [14.2, 1330, 330, -5, 0.34, 1],  // memeriksa ujung tinta (1290,505)
  [16.8, 1260, 350, -5, 0.3, 1],   // ujung di baris tinta terakhir (1220,525)
  [18.6, 700, 210, 2, 0.32, 1],    // memeriksa sayap kiri panggung (660,385)
  [19.9, 1190, 122, 3, 0.32, 1],   // ujung pensil di lengkung atas panggung (1150,297)
  [20.6, 1400, 210, 5, 0.32, 1],   // sayap kanan panggung (1360,385)
  [22.2, 1470, 215, 4, 0.5, 1],    // menunggu di tepi meja, lembaran generik masuk
  [23.3, 1560, 215, 6, 0.7, 1],    // ujung pensil menahan tepi kiri lembaran (1520,390)
  [24.4, 1800, 370, 10, 0.62, 1],  // mendorong lembaran melipat pergi ke kanan-bawah
  [25.6, 1500, 180, 4, 0.34, 1],   // mundur, gerbang terbuka di belakang
  [27.0, 1420, 130, 0, 0.3, 1],
  [28.2, 1600, 40, 6, 0.28, 1],    // meninggalkan frame
  [29.28, 1820, -240, 10, 0.26, 0],
];

const NOTCHES: [number, number][] = [
  [640, 632], [835, 618], [1015, 598], [1255, 554], [1465, 530],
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
  const sClosing = cue("closing").start; // dipakai glide plat closing

  // Beat 1 opening: plat diletakkan, panel terangkat, mesin menyala
  const platePress = pe(t, 1.1, 1.9); // hanya saat tangan menekan plat
  const panelOpen = pe(t, sOpening + 1.9, 3.7) * (1 - pe(t, 26.4, 28.4) * 0.55);
  const machineGlow = pe(t, 2.1, 4.0) * (0.92 + Math.sin(t * 2.1) * 0.08);

  // Beat 2 system: garis arah digambar, menjadi rel cahaya
  const lineDraw = pe(t, sSystem + 0.15, 7.7);
  const railGlow = pe(t, 7.1, sMachine);
  const lineFade = Math.max(pe(t, sScene + 0.3, 19.5) * (1 - pe(t, 25.6, 27.6)), pe(t, 25.8, 27.4)); // memudar saat kertas melipat, hairline di closing

  // Beat 3 system.machine: arm bangun hanya di beat ini, menjepit tiap
  // takik SETELAH tangan menahannya + lampu menyala, lalu mundur ke
  // ruang mesin. Posisi [t,x,y]: gripper (offset lokal x0.78) tepat di takik.
  const armRise = pe(t, sMachine, sMachine + 1.1);
  const [armX, armY] = track(t, [
    [sMachine, 947, 1460],
    [9.7, 947, 1119],
    [10.55, 1142, 1105],
    [11.35, 1322, 1085],
    [12.15, 1562, 1041],
    [12.9, 1772, 1017],
    [14.0, 1772, 1400],
    [29.28, 1772, 1400],
  ]);
  const armOpacity = armRise * (1 - pe(t, 13.3, 14.3));
  const armReach = 0.45 + pe(t, sMachine + 0.3, 9.7) * 0.45 - pe(t, 13.0, 14.0) * 0.35;
  const gripCenters = [9.85, 10.7, 11.5, 12.3, 13.0];
  const armGrip = Math.max(...gripCenters.map((c) => clamp01(1 - Math.abs(t - c) / 0.42)));
  const notchLit = NOTCHES.map((_, i) => pe(t, 9.35 + i * 0.8, 9.7 + i * 0.8));
  const notchBuilt = NOTCHES.map((_, i) => pe(t, 9.9 + i * 0.8, 10.45 + i * 0.8));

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
  const inkFade = Math.pow(1 - fold, 1.6) * (1 - pe(t, 25.6, 27.2) * 0.94); // hilang saat melipat + closing bersih

  // Beat 6 gate: lembaran generik masuk + dilipat pergi; gerbang membuka
  const sheetIn = pe(t, sGate + 0.15, sGate + 1.1);
  const sheetAway = pe(t, 23.35, 24.3);
  const sheetX = lerp(2320, 1680, sheetIn) + sheetAway * 560;
  const sheetY = lerp(320, 390, sheetIn) + sheetAway * 300;
  const gateRise = pe(t, 21.7, 23.0) * (1 - pe(t, 25.8, 27.2));
  const gateLamp = pe(t, 22.9, 23.35);
  const gateOpen = pe(t, 23.3, 24.1); // sudah terbuka jelas di midpoint beat 23,72

  // Satu plat IS ukuran TETAP 196: margin -> lantai panggung (busur
  // mengikuti lipatan) -> tengah closing. Tidak menyusut/teleport.
  const plateToStage = pe(t, 16.9, 19.2);
  const plateGlide = pe(t, sClosing + 0.8, 28.1);
  const plateArc = Math.sin(plateToStage * Math.PI) * 64 + Math.sin(plateGlide * Math.PI) * 44;
  const plateX = lerp(lerp(330, 1010, plateToStage), 960, plateGlide);
  const plateY = lerp(lerp(560, 735, plateToStage), 500, plateGlide) - plateArc;
  const plateRot = Math.sin(plateToStage * Math.PI) * -4 + Math.sin(plateGlide * Math.PI) * 3;

  const [camScale, camX, camY, camRot] = track(t, CAMERA);
  const [handX, handY, handRot, handCurl, handOpacity] = track(t, HAND);

  // Caption: segmen aktif; di gap tahan caption terakhir (tidak fade hilang)
  const nowMs = t * 1000;
  const caption =
    CAPTIONS.find((c) => nowMs >= c.startMs && nowMs < c.endMs) ??
    [...CAPTIONS].reverse().find((c) => nowMs >= c.endMs);

  return (
    <AbsoluteFill style={{background: "#E9E1D0", overflow: "hidden"}}>
      <Audio src={staticFile("videos/2026-12-24-brand-system-test/voice.mp3")} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <g transform={`translate(960 540) scale(${camScale}) rotate(${camRot}) translate(${-camX} ${-camY})`}>
          <LivingDesk panelOpen={panelOpen} machineGlow={machineGlow} />

          {/* props meja yang sama sepanjang video */}
          <g transform="translate(298 432) scale(0.62)">
            <DeskBooks open={booksOpen} />
          </g>
          <g transform="translate(1662 502) scale(0.7)">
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
              opacity={lineDraw * (1 - pe(t, 13.2, 14.6) * 0.55) * (1 - foldIn * 0.92)}>
              <GateNotch lit={notchLit[i]} built={notchBuilt[i]} />
            </g>
          ))}

          {/* benang tinta menulis transcript di kertas yang sama */}
          {inkUp > 0 ? (
            <InkThread progress={inkUp} write={inkWrite} fade={Math.max(0, inkFade)} />
          ) : null}

          {/* lengan mesin: hanya bangun di beat system.machine */}
          <g transform={`translate(${armX} ${armY}) scale(0.78)`} opacity={armOpacity}>
            <MachineArm reach={armReach} grip={armGrip} lamp={railGlow} />
          </g>

          {/* gerbang kuningan di mulut panggung */}
          <g transform={`translate(1280 ${lerp(1180, 800, gateRise)}) scale(0.74)`}
            opacity={gateRise}>
            <BrassGate open={gateOpen} lamp={gateLamp} />
          </g>

          {/* lembaran template generik (antagonis) */}
          <g transform={`translate(${sheetX} ${sheetY}) rotate(${lerp(9, -3, sheetIn)}) scale(0.92)`}
            opacity={sheetIn}>
            <GenericSheet foldAway={sheetAway} gloss={0.75} />
          </g>

          {/* SATU plat IS: opening margin, lantai panggung, closing tengah */}
          <g transform={`translate(${plateX} ${plateY}) rotate(${plateRot})`}>
            <EmbossPlate size={196} press={platePress} />
          </g>

          {/* tangan manusia yang sama, skala tetap, hidup lintas beat */}
          <g transform={`translate(${handX} ${handY}) rotate(${handRot}) scale(0.58)`}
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
          opacity: 1,
        }}>
          <div style={{
            fontFamily: typography.body, fontSize: 46, lineHeight: 1.25,
            color: "#F4F0E8", background: "rgba(28,26,24,0.95)",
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
