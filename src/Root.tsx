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

const KIT_GALLERY: [string, React.ReactNode][] = [
  ["LivingDesk", <LivingDesk panelOpen={1} machineGlow={1} />],
  ["HumanHand", <g transform="translate(880 430) scale(1.15)"><HumanHand curl={0.45} pencil /></g>],
  ["MachineArm", <g transform="translate(960 960) scale(1.05)"><MachineArm reach={0.85} grip={0.4} lamp={1} /></g>],
  ["InkThread", <InkThread progress={1} write={1} />],
  ["FoldStage", <g transform="translate(960 770)"><FoldStage fold={1} glow={1} /></g>],
  ["BrassGate", <g transform="translate(960 830) scale(1.15)"><BrassGate open={0.35} lamp={1} /></g>],
  ["EmbossPlate", <g transform="translate(960 520)"><EmbossPlate size={340} press={1} /></g>],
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
      <Composition id="BrandKitGallery" component={BrandKitGallery} durationInFrames={210} fps={30} width={1920} height={1080} />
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
