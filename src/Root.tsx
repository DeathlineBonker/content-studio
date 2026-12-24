import { Composition, useCurrentFrame } from "remotion";
import {LibraryCorePreview} from "./library/previews/CorePreview";
import {LibraryProductionPreview} from "./library/previews/ProductionPreview";
import {LibraryTemplatePreview} from "./library/previews/TemplatePreview";
import { MyComposition } from "./Composition";
import {BrandFoundationPreview} from "./library/brand/ilhamsafari/previews/BrandFoundationPreview";
import {BrandScenesPreview} from "./library/brand/ilhamsafari/previews/BrandScenesPreview";
import {BrandDiagramsLayoutsPreview} from "./library/brand/ilhamsafari/previews/BrandDiagramsLayoutsPreview";
import {BrandObjectsPreview} from "./library/brand/ilhamsafari/previews/BrandObjectsPreview";
import {BrandCharactersPreview} from "./library/brand/ilhamsafari/previews/BrandCharactersPreview";
import {BrandCaptionsPreview} from "./library/brand/ilhamsafari/previews/BrandCaptionsPreview";
import {BrandTypographyPreview} from "./library/brand/ilhamsafari/previews/BrandTypographyPreview";
import {BrandBackgroundsPreview} from "./library/brand/ilhamsafari/previews/BrandBackgroundsPreview";
import { SampleEnglish } from "./SampleEnglish";
import {BRAND_SYSTEM_FRAMES,BrandSystemTestScene} from "../videos/2026-12-24-brand-system-test/04_scene/Scene";
import {LivingDesk} from "./library/brand/ilhamsafari/objects/LivingDesk";
import {HumanHand} from "./library/brand/ilhamsafari/objects/HumanHand";
import {MachineArm} from "./library/brand/ilhamsafari/objects/MachineArm";
import {InkThread} from "./library/brand/ilhamsafari/objects/InkThread";
import {FoldStage} from "./library/brand/ilhamsafari/objects/FoldStage";
import {BrassGate} from "./library/brand/ilhamsafari/objects/BrassGate";
import {EmbossPlate} from "./library/brand/ilhamsafari/objects/EmbossPlate";
import {DeskBooks} from "./library/brand/ilhamsafari/objects/DeskBooks";
import {InkBottle} from "./library/brand/ilhamsafari/objects/InkBottle";
import {GenericSheet} from "./library/brand/ilhamsafari/objects/GenericSheet";

const KIT_GALLERY: [string, React.ReactNode][] = [
  ["LivingDesk", <LivingDesk panelOpen={1} machineGlow={1} />],
  ["HumanHand", <g transform="translate(880 430) scale(1.15)"><HumanHand curl={0.45} pencil /></g>],
  ["MachineArm", <g transform="translate(960 960) scale(1.05)"><MachineArm reach={0.85} grip={0.4} lamp={1} /></g>],
  ["InkThread", <InkThread progress={1} write={1} />],
  ["FoldStage", <g transform="translate(960 770)"><FoldStage fold={1} glow={1} /></g>],
  ["BrassGate", <g transform="translate(960 830) scale(1.15)"><BrassGate open={0.35} lamp={1} /></g>],
  ["EmbossPlate", <g transform="translate(960 520)"><EmbossPlate size={340} press={1} /></g>],
  ["DeskBooks", <g transform="translate(960 720) scale(1.5)"><DeskBooks open={0.8} /></g>],
  ["InkBottle", <g transform="translate(960 800) scale(1.9)"><InkBottle level={0.72} dip={0.8} /></g>],
  ["GenericSheet", <g transform="translate(960 520) scale(1.35)"><GenericSheet foldAway={0.35} gloss={0.8} /></g>],
];
const BrandKitGallery: React.FC = () => {
  const frame = useCurrentFrame();
  const i = Math.min(KIT_GALLERY.length - 1, Math.floor(frame / 30));
  return (
    <div style={{width: 1920, height: 1080, background: "#E9E1D0", position: "relative"}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        {i === 0 || i === 3 ? null : <LivingDesk panelOpen={0.6} machineGlow={0.8} />}
        {KIT_GALLERY[i][1]}
      </svg>
      <div style={{position: "absolute", left: 64, bottom: 48, fontFamily: "JetBrains Mono, monospace", fontSize: 30, letterSpacing: 3, color: "#5E5953"}}>
        {KIT_GALLERY[i][0]}
      </div>
    </div>
  );
};

/* Component sheet full-code: tiap komponen kit pada state 0 / 0.5 / 1
   berdampingan, ter-clip per sel — bukti parameter mengubah geometri.
   Layout 2 kolom x 5 baris agar komponen lebar tidak overflow/kecil. */
const SHEET_CELLS: [string, (v: number) => React.ReactNode][] = [
  ["LivingDesk panel", (v) => <g transform="scale(0.15) translate(-960 -560)"><LivingDesk panelOpen={v} machineGlow={v} /></g>],
  ["HumanHand curl", (v) => <g transform="scale(0.22) translate(-215 30)"><HumanHand curl={v} pencil pose="hold" /></g>],
  ["MachineArm reach/grip", (v) => <g transform="scale(0.18) translate(0 385)"><MachineArm reach={0.25 + v * 0.7} grip={v} lamp={v} /></g>],
  ["InkThread write", (v) => <g transform="scale(0.28) translate(-880 -690)"><InkThread progress={Math.max(0.2, v)} write={v} /></g>],
  ["FoldStage fold", (v) => <g transform="scale(0.30) translate(0 215)"><FoldStage fold={v} glow={v} /></g>],
  ["BrassGate open", (v) => <g transform="scale(0.29) translate(-40 245)"><BrassGate open={v} lamp={v} /></g>],
  ["EmbossPlate press", (v) => <g transform="scale(0.6)"><EmbossPlate size={150} press={v} /></g>],
  ["DeskBooks open", (v) => <g transform="scale(0.42) translate(0 92)"><DeskBooks open={v} /></g>],
  ["InkBottle dip", (v) => <g transform="scale(0.62) translate(-25 95)"><InkBottle level={0.18 + v * 0.72} dip={v} /></g>],
  ["GenericSheet foldAway", (v) => <g transform="scale(0.44)"><GenericSheet foldAway={v} gloss={0.8} /></g>],
];
const BrandComponentSheet: React.FC = () => (
  <div style={{width: 1920, height: 1080, background: "#E9E1D0", position: "relative"}}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <defs>
        {SHEET_CELLS.map((_, i) => [0, 1, 2].map((j) => {
          const cx = (i % 2) * 960 + 205 + j * 275;
          const cy = Math.floor(i / 2) * 216 + 112;
          return (
            <clipPath key={`${i}-${j}`} id={`sheet-clip-${i}-${j}`}>
              <rect x={cx - 132} y={cy - 78} width={264} height={156} />
            </clipPath>
          );
        }))}
      </defs>
      {SHEET_CELLS.map(([label, render], i) => {
        const x0 = (i % 2) * 960;
        const y0 = Math.floor(i / 2) * 216;
        return (
          <g key={label}>
            <rect x={x0 + 8} y={y0 + 8} width={944} height={200} fill="#F6F0E1" stroke="#D8CCB2" strokeWidth={2} />
            <text x={x0 + 28} y={y0 + 27} fontFamily="JetBrains Mono, monospace" fontSize={21} letterSpacing={1} fill="#3F5244">{label}</text>
            {[0, 0.5, 1].map((v, j) => {
              const cx = x0 + 205 + j * 275;
              const cy = y0 + 112;
              return (
                <g key={v}>
                  <rect x={cx - 132} y={cy - 78} width={264} height={156} fill="#FBF7EC" stroke="#E3DDD3" strokeWidth={1.5} />
                  <g clipPath={`url(#sheet-clip-${i}-${j})`}>
                    <g transform={`translate(${cx} ${cy})`}>{render(v)}</g>
                  </g>
                  <text x={cx} y={cy + 97} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize={22} fontWeight="bold" fill="#5E5953">{v}</text>
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  </div>
);

import {
  PilotIcmScene,
  VOICE_SECONDS,
} from "../videos/2026-12-23-pilot-icm/04_scene/Scene";
import {ONE_RECORDING_FRAMES, OneRecordingOneSystemScene} from "../videos/2026-12-23-one-recording-one-system/04_scene/Scene";
import {
  CONTENT_ENGINE_30S_FRAMES,
  ContentEngine30sScene,
} from "../videos/2026-12-23-content-engine-30s/04_scene/Scene";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
      <Composition id="BrandBackgroundsPreview" component={BrandBackgroundsPreview} durationInFrames={90} fps={30} width={1920} height={1080} />
      <Composition id="BrandTypographyPreview" component={BrandTypographyPreview} durationInFrames={90} fps={30} width={1920} height={1080} />
      <Composition id="BrandCaptionsPreview" component={BrandCaptionsPreview} durationInFrames={90} fps={30} width={1920} height={1080} />
      <Composition id="BrandCharactersPreview" component={BrandCharactersPreview} durationInFrames={90} fps={30} width={1920} height={1080} />
      <Composition id="BrandObjectsPreview" component={BrandObjectsPreview} durationInFrames={90} fps={30} width={1920} height={1080} />
      <Composition id="BrandDiagramsLayoutsPreview" component={BrandDiagramsLayoutsPreview} durationInFrames={90} fps={30} width={1920} height={1080} />
      <Composition id="BrandScenesPreview" component={BrandScenesPreview} durationInFrames={270} fps={30} width={1920} height={1080} />
      <Composition id="BrandFoundationPreview" component={BrandFoundationPreview} durationInFrames={90} fps={30} width={1920} height={1080} />
      <Composition id="LibraryTemplatePreview" component={LibraryTemplatePreview} durationInFrames={540} fps={30} width={1920} height={1080} />
      <Composition id="LibraryProductionPreview" component={LibraryProductionPreview} durationInFrames={360} fps={30} width={1920} height={1080} />
      <Composition id="LibraryCorePreview" component={LibraryCorePreview} durationInFrames={300} fps={30} width={1920} height={1080} />
      <Composition id="BrandKitGallery" component={BrandKitGallery} durationInFrames={300} fps={30} width={1920} height={1080} />
      <Composition id="BrandComponentSheet" component={BrandComponentSheet} durationInFrames={30} fps={30} width={1920} height={1080} />
      <Composition id="BrandSystemTest" component={BrandSystemTestScene} durationInFrames={BRAND_SYSTEM_FRAMES} fps={30} width={1920} height={1080} />
      <Composition
        id="SampleEnglish"
        component={SampleEnglish}
        durationInFrames={450}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ContentEngine30s"
        component={ContentEngine30sScene}
        durationInFrames={CONTENT_ENGINE_30S_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="OneRecordingOneSystem"
        component={OneRecordingOneSystemScene}
        durationInFrames={ONE_RECORDING_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="PilotIcm"
        component={PilotIcmScene}
        durationInFrames={Math.ceil(VOICE_SECONDS * 30)}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
