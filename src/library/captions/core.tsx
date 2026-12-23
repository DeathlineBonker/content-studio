import React from "react";
import {useCurrentFrame} from "remotion";
import {libraryTheme as t} from "../theme/tokens";

const wrap: React.CSSProperties = {position: "absolute", left: "10%", right: "10%", bottom: 84, display: "flex", justifyContent: "center", fontFamily: t.fontFamily};
const pill: React.CSSProperties = {backgroundColor: "rgba(3,8,18,0.78)", border: `1px solid ${t.border}`, borderRadius: 18, padding: "18px 28px", color: t.text, fontSize: 44, lineHeight: 1.25, fontWeight: 700, textAlign: "center"};
export const SentenceCaption: React.FC<{text: string}> = ({text}) => <div style={wrap}><div style={pill}>{text}</div></div>;
export const WordHighlightCaption: React.FC<{words: string[]; activeIndex: number}> = ({words, activeIndex}) => <div style={wrap}><div style={pill}>{words.map((w, i) => <span key={i} style={{color: i === activeIndex ? t.accent2 : t.text}}>{w}{i < words.length - 1 ? " " : ""}</span>)}</div></div>;
export const KaraokeCaption: React.FC<{words: string[]; startFrame?: number; framesPerWord?: number}> = ({words, startFrame = 0, framesPerWord = 12}) => { const frame = useCurrentFrame(); const active = Math.floor((frame - startFrame) / framesPerWord); return <WordHighlightCaption words={words} activeIndex={active} />; };
