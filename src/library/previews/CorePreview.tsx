import React from "react";
import {AbsoluteFill, Sequence} from "remotion";
import {libraryTheme as t} from "../theme/tokens";
import {TitleCard, KineticWords, LowerThird, ChapterCard} from "../typography/core";
import {SentenceCaption, KaraokeCaption} from "../captions/core";
import {ComparisonLayout, StackLayout} from "../layouts/core";
import {Pipeline, FolderTree} from "../diagrams/core";
import {Callout, HighlightRing, ArrowAnnotation, Badge} from "../overlays/core";

const bg: React.CSSProperties = {background: `radial-gradient(circle at 25% 20%, #17345f 0%, ${t.background} 58%)`, fontFamily: t.fontFamily, color: t.text};
export const LibraryCorePreview: React.FC = () => (
  <AbsoluteFill style={bg}>
    <Sequence durationInFrames={60}><TitleCard title="Component Library" subtitle="24 checked core components" /><SentenceCaption text="Stage 04 composes from ready components." /></Sequence>
    <Sequence from={60} durationInFrames={60}><div style={{position: "absolute", inset: 0, padding: 130}}><KineticWords text="Voice becomes a system" /><div style={{marginTop: 90}}><Pipeline steps={["Voice", "Transcript", "Cues", "Scene", "Render"]} activeIndex={3} /></div></div><KaraokeCaption words={["Voice", "becomes", "a", "system"]} framesPerWord={12} /></Sequence>
    <Sequence from={120} durationInFrames={60}><ComparisonLayout before="Storyboard cards" after="Continuous motion" /><LowerThird name="James" role="AI-native system orchestrator" /></Sequence>
    <Sequence from={180} durationInFrames={60}><ChapterCard number="04" title="Scene" /><div style={{position: "absolute", right: 130, top: 120, width: 520}}><FolderTree items={["04_scene", "Scene.tsx", "contact-sheet.png", "check.md"]} /></div><div style={{position: "absolute", left: 140, bottom: 130, display: "flex", gap: 36, alignItems: "center"}}><HighlightRing size={150} /><ArrowAnnotation label="Person check" /><Badge label="READY" /></div></Sequence>
    <Sequence from={240} durationInFrames={60}><div style={{position: "absolute", inset: 0, padding: 120, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48}}><StackLayout items={["Theme", "Motion", "Captions", "Diagrams"]} /><Callout title="Ready means checked" body="Source, license, preview, contact sheet, typecheck, and lint are recorded before Stage 04 uses a component." /></div></Sequence>
  </AbsoluteFill>
);
