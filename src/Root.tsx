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
   berdampingan — bukti parameter mengubah geometri, bukan gambar diam. */
const SHEET_CELLS: [string, (v: number) => React.ReactNode][] = [
  ["LivingDesk panel", (v) => <g transform="translate(-660 -430) scale(0.36)"><LivingDesk panelOpen={v} machineGlow={v} /></g>],
  ["HumanHand curl", (v) => <g transform="translate(0 40) scale(0.34)"><HumanHand curl={v} pencil pose="hold" /></g>],
  ["MachineArm reach/grip", (v) => <g transform="translate(0 150) scale(0.3)"><MachineArm reach={v} grip={v} lamp={v} /></g>],
  ["InkThread write", (v) => <g transform="translate(-330 -260) scale(0.3)"><InkThread progress={Math.max(0.15, v)} write={v} /></g>],
  ["FoldStage fold", (v) => <g transform="translate(0 130) scale(0.34)"><FoldStage fold={v} glow={v} /></g>],
  ["BrassGate open", (v) => <g transform="translate(0 160) scale(0.42)"><BrassGate open={v} lamp={v} /></g>],
  ["EmbossPlate press", (v) => <g transform="translate(0 0)"><EmbossPlate size={150} press={v} /></g>],
  ["DeskBooks open", (v) => <g transform="translate(0 120) scale(0.42)"><DeskBooks open={v} /></g>],
  ["InkBottle dip", (v) => <g transform="translate(0 130) scale(0.62)"><InkBottle level={0.35 + v * 0.5} dip={v} /></g>],
  ["GenericSheet foldAway", (v) => <g transform="translate(0 0) scale(0.42)"><GenericSheet foldAway={v} gloss={0.8} /></g>],
];
const BrandComponentSheet: React.FC = () => (
  <div style={{width: 1920, height: 1080, background: "#E9E1D0", position: "relative"}}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      {SHEET_CELLS.map(([label, render], i) => {
        const cx = (i % 5) * 384 + 192;
        const cy = Math.floor(i / 5) * 540 + 270;
        return (
          <g key={label}>
            <rect x={cx - 184} y={cy - 262} width={368} height={524} fill="#F6F0E1" stroke="#D8CCB2" strokeWidth={2} />
            {[0, 0.5, 1].map((v, j) => (
              <g key={v} transform={`translate(${cx - 118 + j * 118} ${cy - 30}) scale(0.62)`}>
                {render(v)}
                <text x={0} y={215} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize={25} fill="#5E5953">{v}</text>
              </g>
            ))}
            <text x={cx} y={cy + 238} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize={23} letterSpacing={1} fill="#3F5244">{label}</text>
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
