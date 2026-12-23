import React from "react";
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from "remotion";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const ease = Easing.bezier(0.16, 1, 0.3, 1);

export const FadeRise: React.FC<{children: React.ReactNode; delay?: number; distance?: number}> = ({children, delay = 0, distance = 48}) => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  return <div style={{opacity: interpolate(frame, [delay, delay + 0.55 * fps], [0, 1], {...clamp, easing: ease}), translate: `0px ${interpolate(frame, [delay, delay + 0.55 * fps], [distance, 0], {...clamp, easing: ease})}px`}}>{children}</div>;
};

export const ScalePop: React.FC<{children: React.ReactNode; delay?: number}> = ({children, delay = 0}) => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig();
  return <div style={{opacity: interpolate(frame, [delay, delay + 0.35 * fps], [0, 1], clamp), scale: interpolate(frame, [delay, delay + 0.55 * fps], [0.82, 1], {...clamp, easing: Easing.spring({damping: 16, stiffness: 160}), output: "perceptual-scale"})}}>{children}</div>;
};

export const Stagger: React.FC<{children: React.ReactNode[]; delay?: number; gap?: number}> = ({children, delay = 0, gap = 6}) => <>{children.map((child, i) => <FadeRise key={i} delay={delay + i * gap}>{child}</FadeRise>)}</>;
