import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import type {LucideIcon} from 'lucide-react';

export const studioTheme = {
  background: '#0a0f1e',
  surface: '#141a2b',
  border: '#232c44',
  text: '#f5f7fa',
  muted: '#8b93a7',
  accent: '#5b8cff',
  fontFamily:
    "system-ui, 'Segoe UI', -apple-system, Roboto, 'Helvetica Neue', Arial, sans-serif",
} as const;

const useEnter = (startFrame: number, duration = 14) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [startFrame, startFrame + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
};

export const TitleCard: React.FC<{title: string; subtitle?: string; startFrame?: number}> = ({
  title,
  subtitle,
  startFrame = 0,
}) => {
  const enter = useEnter(startFrame, 18);
  return (
    <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: enter, fontFamily: studioTheme.fontFamily, color: studioTheme.text, textAlign: 'center', padding: '5%'}}>
      <div style={{fontSize: 96, fontWeight: 800, letterSpacing: '-0.02em'}}>{title}</div>
      {subtitle ? <div style={{marginTop: 24, fontSize: 42, color: studioTheme.muted}}>{subtitle}</div> : null}
    </div>
  );
};

export const StageCard: React.FC<{number: string; label: string; Icon: LucideIcon; startFrame: number}> = ({
  number,
  label,
  Icon,
  startFrame,
}) => {
  const enter = useEnter(startFrame);
  return (
    <div style={{width: 320, height: 170, opacity: enter, translate: `0px ${(1 - enter) * 44}px`, backgroundColor: studioTheme.surface, border: `1px solid ${studioTheme.border}`, borderRadius: 18, display: 'flex', alignItems: 'center', gap: 18, padding: '0 24px', fontFamily: studioTheme.fontFamily}}>
      <Icon size={52} color={studioTheme.accent} strokeWidth={1.5} />
      <div>
        <div style={{fontSize: 22, fontWeight: 600, color: studioTheme.muted}}>{number}</div>
        <div style={{fontSize: 34, fontWeight: 700, color: studioTheme.text}}>{label}</div>
      </div>
    </div>
  );
};

export const CaptionBar: React.FC<{text: string; startFrame: number}> = ({text, startFrame}) => {
  const enter = useEnter(startFrame, 8);
  return (
    <div style={{position: 'absolute', left: '8%', right: '8%', bottom: 96, display: 'flex', justifyContent: 'center', opacity: enter, fontFamily: studioTheme.fontFamily}}>
      <div style={{maxWidth: 1400, textAlign: 'center', fontSize: 42, lineHeight: 1.25, fontWeight: 650, color: studioTheme.text, backgroundColor: 'rgba(10,15,30,0.72)', borderRadius: 16, padding: '16px 24px'}}>{text}</div>
    </div>
  );
};

export const Callout: React.FC<{title: string; body: string; startFrame: number}> = ({title, body, startFrame}) => {
  const enter = useEnter(startFrame);
  return (
    <div style={{opacity: enter, translate: `0px ${(1 - enter) * 28}px`, backgroundColor: studioTheme.surface, border: `1px solid ${studioTheme.border}`, borderLeft: `8px solid ${studioTheme.accent}`, borderRadius: 18, padding: 32, fontFamily: studioTheme.fontFamily, color: studioTheme.text}}>
      <div style={{fontSize: 40, fontWeight: 750}}>{title}</div>
      <div style={{marginTop: 12, fontSize: 30, lineHeight: 1.35, color: studioTheme.muted}}>{body}</div>
    </div>
  );
};

export const ProgressSteps: React.FC<{steps: string[]; activeIndex: number}> = ({steps, activeIndex}) => (
  <div style={{display: 'flex', gap: 14, fontFamily: studioTheme.fontFamily}}>
    {steps.map((step, index) => (
      <div key={step} style={{padding: '12px 18px', borderRadius: 999, border: `1px solid ${studioTheme.border}`, backgroundColor: index <= activeIndex ? studioTheme.accent : studioTheme.surface, color: studioTheme.text, fontSize: 24, fontWeight: 650}}>
        {step}
      </div>
    ))}
  </div>
);
