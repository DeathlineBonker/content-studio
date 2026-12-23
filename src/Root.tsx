import { Composition } from "remotion";
import { MyComposition } from "./Composition";
import {
  PilotIcmScene,
  VOICE_SECONDS,
} from "../videos/2026-12-23-pilot-icm/04_scene/Scene";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <MyComposition />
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
