import React from "react";
import {interpolate, useCurrentFrame} from "remotion";
import {FadeRise, ScalePop} from "../motion/core";
import {libraryTheme as t} from "../theme/tokens";

export const Callout: React.FC<{title: string; body: string}> = ({title, body}) => <FadeRise><div style={{backgroundColor: t.surface, border: `1px solid ${t.border}`, borderLeft: `8px solid ${t.accent}`, borderRadius: 20, padding: 34, color: t.text, fontFamily: t.fontFamily}}><div style={{fontSize: 42, fontWeight: 820}}>{title}</div><div style={{fontSize: 31, color: t.muted, marginTop: 10, lineHeight: 1.35}}>{body}</div></div></FadeRise>;
export const HighlightRing: React.FC<{size?: number}> = ({size = 260}) => { const frame = useCurrentFrame(); return <div style={{width: size, height: size, borderRadius: "50%", border: `8px solid ${t.accent2}`, boxShadow: `0 0 48px ${t.accent2}66`, scale: interpolate(frame, [0, 18], [0.75, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp", output: "perceptual-scale"})}} />; };
export const ArrowAnnotation: React.FC<{label: string}> = ({label}) => <FadeRise><div style={{display: "flex", alignItems: "center", gap: 18, color: t.text, fontFamily: t.fontFamily}}><div style={{fontSize: 72, color: t.accent2}}>↗</div><div style={{fontSize: 38, fontWeight: 780}}>{label}</div></div></FadeRise>;
export const Badge: React.FC<{label: string}> = ({label}) => <ScalePop><div style={{display: "inline-flex", backgroundColor: t.accent, color: "white", borderRadius: 999, padding: "14px 26px", fontFamily: t.fontFamily, fontSize: 30, fontWeight: 850}}>{label}</div></ScalePop>;
