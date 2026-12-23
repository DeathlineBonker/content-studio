import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  Clapperboard,
  FolderGit2,
  Mic,
  MonitorPlay,
  Repeat2,
  Scissors,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import {CaptionBar, ProgressSteps, TitleCard, studioTheme} from "../../../src/components";
import {fadeIn, fadeOut, riseIn} from "../../../src/effects";

export const CONTENT_ENGINE_30S_FRAMES = 900;

const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, 900], [0, 180]);
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at ${18 + drift / 12}% 18%, #1d3a73 0, transparent 36%), radial-gradient(circle at 86% 82%, #123b35 0, transparent 32%), ${studioTheme.background}`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.15,
          backgroundImage:
            "linear-gradient(#ffffff22 1px, transparent 1px), linear-gradient(90deg, #ffffff22 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          translate: `${-drift / 3}px ${-drift / 5}px`,
        }}
      />
    </AbsoluteFill>
  );
};

const Card: React.FC<{
  Icon: LucideIcon;
  title: string;
  body: string;
  start: number;
  color: string;
}> = ({Icon, title, body, start, color}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = spring({frame: frame - start, fps, config: {damping: 15, stiffness: 120}});
  return (
    <div
      style={{
        width: 430,
        minHeight: 300,
        padding: 36,
        borderRadius: 28,
        backgroundColor: "rgba(20,26,43,.9)",
        border: `1px solid ${studioTheme.border}`,
        opacity: pop,
        translate: `0px ${(1 - pop) * 54}px`,
        fontFamily: studioTheme.fontFamily,
      }}
    >
      <Icon size={64} color={color} strokeWidth={1.5} />
      <div style={{marginTop: 28, fontSize: 42, lineHeight: 1.1, color: studioTheme.text, fontWeight: 850}}>
        {title}
      </div>
      <div style={{marginTop: 16, fontSize: 29, lineHeight: 1.35, color: studioTheme.muted, fontWeight: 600}}>
        {body}
      </div>
    </div>
  );
};

const Section: React.FC<{
  eyebrow: string;
  title: string;
  caption: string;
  children: React.ReactNode;
}> = ({eyebrow, title, caption, children}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{padding: "92px 120px", fontFamily: studioTheme.fontFamily}}>
      <div style={{opacity: fadeIn(frame, 0, 16), translate: `0px ${riseIn(frame, 0)}px`}}>
        <div style={{fontSize: 29, color: studioTheme.accent, fontWeight: 850, letterSpacing: "0.15em"}}>
          {eyebrow}
        </div>
        <div style={{marginTop: 16, maxWidth: 1450, fontSize: 72, lineHeight: 1.05, color: studioTheme.text, fontWeight: 880}}>
          {title}
        </div>
      </div>
      <div style={{marginTop: 70, display: "flex", gap: 30}}>{children}</div>
      <CaptionBar text={caption} startFrame={34} />
    </AbsoluteFill>
  );
};

export const ContentEngine30sScene: React.FC = () => {
  const frame = useCurrentFrame();
  const hookOpacity = fadeOut(frame, 164, 16);
  const repoOpacity = fadeIn(frame, 720, 18);

  return (
    <AbsoluteFill>
      <Sequence from={45} durationInFrames={789}>
        <Audio src={staticFile("videos/2026-12-23-content-engine-30s/voice.mp3")} />
      </Sequence>
      <Background />

      <Sequence durationInFrames={180}>
        <div style={{position: "absolute", inset: 0, opacity: hookOpacity}}>
          <TitleCard
            title="One Recording. A Whole Content System."
            subtitle="A 30-second experiment in repeatable production"
          />
          <div style={{position: "absolute", top: 104, right: 128, opacity: fadeIn(frame, 24)}}>
            <Sparkles size={88} color="#ffd166" strokeWidth={1.4} />
          </div>
        </div>
      </Sequence>

      <Sequence from={180} durationInFrames={210}>
        <Section
          eyebrow="START WITH WHAT YOU HAVE"
          title="Voice, screen, or raw footage"
          caption="Start with a clear voice, a screen recording, or raw footage."
        >
          <Card Icon={Mic} title="Your voice" body="The spoken idea drives the timing." start={18} color="#5b8cff" />
          <Card Icon={MonitorPlay} title="Screen record" body="Show the real work, step by step." start={36} color="#37d99a" />
          <Card Icon={Clapperboard} title="Raw video" body="Edit the strongest moments into a story." start={54} color="#ffd166" />
        </Section>
      </Sequence>

      <Sequence from={390} durationInFrames={150}>
        <Section
          eyebrow="ADD EMPHASIS"
          title="Motion makes the idea visible"
          caption="Add motion graphics where the idea needs emphasis."
        >
          <Card Icon={Sparkles} title="Diagrams" body="Turn invisible systems into clear visuals." start={18} color="#ffd166" />
          <Card Icon={Scissors} title="Focused cuts" body="Remove friction. Keep the signal." start={38} color="#5b8cff" />
          <Card Icon={Repeat2} title="Reusable scenes" body="Every episode makes the next one faster." start={58} color="#37d99a" />
        </Section>
      </Sequence>

      <Sequence from={540} durationInFrames={180}>
        <Section
          eyebrow="ONE EPISODE, MANY OUTPUTS"
          title="Long-form first. Shorts from the strongest moments."
          caption="Turn one weekly episode into long-form video and focused shorts."
        >
          <Card Icon={MonitorPlay} title="30–60 minutes" body="The complete weekly episode." start={18} color="#5b8cff" />
          <Card Icon={Scissors} title="Focused shorts" body="Hooks, demos, and conclusions." start={38} color="#37d99a" />
          <Card Icon={Repeat2} title="Publish package" body="Captions, thumbnail, chapters, and files." start={58} color="#ffd166" />
        </Section>
      </Sequence>

      <Sequence from={720} durationInFrames={180}>
        <AbsoluteFill
          style={{
            padding: "110px 140px",
            opacity: repoOpacity,
            fontFamily: studioTheme.fontFamily,
            justifyContent: "center",
          }}
        >
          <FolderGit2 size={92} color="#37d99a" strokeWidth={1.4} />
          <div style={{marginTop: 42, maxWidth: 1500, fontSize: 82, lineHeight: 1.05, color: studioTheme.text, fontWeight: 880}}>
            The repository holds the recipe.
          </div>
          <div style={{marginTop: 30, maxWidth: 1350, fontSize: 42, lineHeight: 1.3, color: studioTheme.muted, fontWeight: 650}}>
            Tools, templates, and every production step—ready for the team to repeat.
          </div>
          <div style={{marginTop: 54}}>
            <ProgressSteps steps={["Record", "Edit", "Render", "Repurpose"]} activeIndex={3} />
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
