import React from "react";
import {FadeRise} from "../motion/core";
import {libraryTheme as t} from "../theme/tokens";

const panel: React.CSSProperties = {backgroundColor: t.surface, border: `1px solid ${t.border}`, borderRadius: t.radius, padding: 44, color: t.text, fontFamily: t.fontFamily};
export const SplitLayout: React.FC<{left: React.ReactNode; right: React.ReactNode}> = ({left, right}) => <div style={{position: "absolute", inset: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36, padding: 110}}><FadeRise><div style={{...panel, height: "100%"}}>{left}</div></FadeRise><FadeRise delay={10}><div style={{...panel, height: "100%"}}>{right}</div></FadeRise></div>;
export const StackLayout: React.FC<{items: string[]}> = ({items}) => <div style={{display: "flex", flexDirection: "column", gap: 22, fontFamily: t.fontFamily}}>{items.map((item, i) => <FadeRise key={item} delay={i * 8}><div style={{...panel, fontSize: 42, fontWeight: 750}}>{item}</div></FadeRise>)}</div>;
export const ComparisonLayout: React.FC<{before: string; after: string}> = ({before, after}) => <SplitLayout left={<><div style={{color: t.danger, fontSize: 32, fontWeight: 800}}>BEFORE</div><div style={{fontSize: 58, fontWeight: 800, marginTop: 24}}>{before}</div></>} right={<><div style={{color: t.accent2, fontSize: 32, fontWeight: 800}}>AFTER</div><div style={{fontSize: 58, fontWeight: 800, marginTop: 24}}>{after}</div></>} />;
