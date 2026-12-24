import { Composition } from "remotion";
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
