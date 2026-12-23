import React from "react";
import {interpolate,useCurrentFrame} from "remotion";
import {libraryTheme as t} from "../theme/tokens";
export const Waveform:React.FC<{bars?:number;activeRatio?:number}>=({bars=56,activeRatio=0.55})=>{const f=useCurrentFrame();return <div style={{display:"flex",alignItems:"center",gap:7,height:220}}>{Array.from({length:bars},(_,i)=>{const base=42+Math.abs(Math.sin(i*1.7))*130;const pulse=interpolate(f,[i*2,i*2+18],[0.55,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});return <div key={i} style={{width:12,height:base*pulse,borderRadius:999,backgroundColor:i/bars<activeRatio?t.accent2:t.border}}/>})}</div>};
export const Audiogram:React.FC<{title:string}>=({title})=><div style={{backgroundColor:t.surface,border:`1px solid ${t.border}`,borderRadius:28,padding:42,fontFamily:t.fontFamily}}><div style={{color:t.text,fontSize:44,fontWeight:850,marginBottom:28}}>{title}</div><Waveform/></div>;
