import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BarChart3, Boxes, Rocket, Sparkles, Workflow} from 'lucide-react';
import {Callout, CaptionBar, ProgressSteps, StageCard, TitleCard, studioTheme} from './components';
import {fadeIn, fadeOut, riseIn} from './effects';

const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, 360], [0, 120]);
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at ${20 + drift / 10}% 20%, #1d3a73 0, transparent 34%), radial-gradient(circle at 85% 80%, #123b35 0, transparent 30%), ${studioTheme.background}`}}>
      <div style={{position: 'absolute', inset: 0, opacity: 0.16, backgroundImage: 'linear-gradient(#ffffff22 1px, transparent 1px), linear-gradient(90deg, #ffffff22 1px, transparent 1px)', backgroundSize: '72px 72px', translate: `${-drift / 3}px ${-drift / 5}px`}} />
    </AbsoluteFill>
  );
};

const Metric: React.FC<{label: string; value: string; start: number; color: string}> = ({label, value, start, color}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = spring({frame: frame - start, fps, config: {damping: 14, stiffness: 120}});
  return (
    <div style={{width: 360, padding: 34, borderRadius: 26, backgroundColor: 'rgba(20,26,43,.88)', border: `1px solid ${studioTheme.border}`, opacity: pop, scale: `${0.86 + pop * 0.14}`, fontFamily: studioTheme.fontFamily}}>
      <div style={{fontSize: 30, color: studioTheme.muted, fontWeight: 650}}>{label}</div>
      <div style={{marginTop: 10, fontSize: 82, color, fontWeight: 850, letterSpacing: '-0.04em'}}>{value}</div>
    </div>
  );
};

export const SampleEnglish: React.FC = () => {
  const frame = useCurrentFrame();
  const titleOpacity = fadeOut(frame, 82, 14);
  const cardsOpacity = fadeIn(frame, 96, 16) * fadeOut(frame, 218, 14);
  const finalOpacity = fadeIn(frame, 232, 18);
  const bar = interpolate(frame, [132, 205], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  return (
    <AbsoluteFill>
      <Audio src={staticFile("videos/2026-12-23-sample-english/voice.mp3")} />
      <Background />
      <Sequence durationInFrames={104}>
        <div style={{position: 'absolute', inset: 0, opacity: titleOpacity}}>
          <TitleCard title="Build Once. Reuse Everywhere." subtitle="A random English sample made with Remotion components" />
          <div style={{position: 'absolute', top: 110, right: 130, opacity: fadeIn(frame, 24), translate: `0px ${riseIn(frame, 24)}px`}}>
            <Sparkles size={86} color="#ffd166" strokeWidth={1.4} />
          </div>
        </div>
      </Sequence>

      <Sequence from={96} durationInFrames={140}>
        <div style={{position: 'absolute', inset: 0, padding: '92px 120px', opacity: cardsOpacity, fontFamily: studioTheme.fontFamily}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <div>
              <div style={{fontSize: 30, color: studioTheme.accent, fontWeight: 800, letterSpacing: '0.14em'}}>COMPONENT SYSTEM</div>
              <div style={{marginTop: 14, fontSize: 68, color: studioTheme.text, fontWeight: 850}}>Templates turn ideas into scenes</div>
            </div>
            <ProgressSteps steps={['Research', 'Compose', 'Render']} activeIndex={1} />
          </div>
          <div style={{marginTop: 72, display: 'flex', gap: 28}}>
            <StageCard number="01" label="Templates" Icon={Boxes} startFrame={8} />
            <StageCard number="02" label="Workflow" Icon={Workflow} startFrame={24} />
            <StageCard number="03" label="Launch" Icon={Rocket} startFrame={40} />
          </div>
          <div style={{marginTop: 54, width: 1040}}>
            <Callout title="No blank canvas" body="Start from proven scenes, swap the words, keep the motion system." startFrame={52} />
            <div style={{marginTop: 30, height: 18, borderRadius: 999, backgroundColor: '#232c44', overflow: 'hidden'}}>
              <div style={{height: '100%', width: `${bar * 100}%`, borderRadius: 999, background: 'linear-gradient(90deg,#5b8cff,#37d99a)'}} />
            </div>
          </div>
          <CaptionBar text="Reusable components make every new video faster than the last." startFrame={62} />
        </div>
      </Sequence>

      <Sequence from={232} durationInFrames={218}>
        <div style={{position: 'absolute', inset: 0, padding: '100px 130px', opacity: finalOpacity, fontFamily: studioTheme.fontFamily}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
            <BarChart3 size={64} color="#37d99a" />
            <div style={{fontSize: 72, color: studioTheme.text, fontWeight: 850}}>The recipe is working</div>
          </div>
          <div style={{marginTop: 80, display: 'flex', gap: 30}}>
            <Metric label="Scenes reused" value="24" start={18} color="#5b8cff" />
            <Metric label="Minutes saved" value="180" start={34} color="#37d99a" />
            <Metric label="Blank pages" value="0" start={50} color="#ffd166" />
          </div>
          <div style={{marginTop: 86, fontSize: 44, color: studioTheme.muted, fontWeight: 650}}>Research the library. Pick the parts. Render the story.</div>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};
