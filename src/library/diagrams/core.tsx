import React from "react";
import {FadeRise} from "../motion/core";
import {libraryTheme as t} from "../theme/tokens";

const box: React.CSSProperties = {backgroundColor: t.surfaceRaised, border: `1px solid ${t.border}`, borderRadius: 20, padding: "28px 34px", color: t.text, fontFamily: t.fontFamily, fontSize: 36, fontWeight: 780, textAlign: "center"};
export const Pipeline: React.FC<{steps: string[]; activeIndex?: number}> = ({steps, activeIndex = 0}) => <div style={{display: "flex", alignItems: "center", gap: 22, fontFamily: t.fontFamily}}>{steps.map((step, i) => <React.Fragment key={step}><FadeRise delay={i * 8}><div style={{...box, borderColor: i === activeIndex ? t.accent2 : t.border, boxShadow: i === activeIndex ? `0 0 42px ${t.accent}55` : undefined}}>{step}</div></FadeRise>{i < steps.length - 1 ? <div style={{color: t.accent, fontSize: 44}}>→</div> : null}</React.Fragment>)}</div>;
export const FolderTree: React.FC<{items: string[]}> = ({items}) => <div style={{...box, textAlign: "left", fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace", fontSize: 34, lineHeight: 1.55}}>{items.map((item, i) => <FadeRise key={item} delay={i * 6}><div>{i === 0 ? "▾ " : "  ├─ "}{item}</div></FadeRise>)}</div>;
export const FlowNodes: React.FC<{input: string; process: string; output: string}> = ({input, process, output}) => <Pipeline steps={[input, process, output]} activeIndex={1} />;
