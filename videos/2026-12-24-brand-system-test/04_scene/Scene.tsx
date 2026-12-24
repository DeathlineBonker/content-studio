
import React from "react";
import {AbsoluteFill,interpolate,useCurrentFrame,useVideoConfig} from "remotion";
export const BRAND_SYSTEM_FRAMES=911;
const caps=[[0,1.32,"Warm paper calm."],[2,3.32,"Machine underneath."],[4,12.18,"This is how we build content now, human direction first, AI execution second, every stage checked before it moves."],[13,14.66,"Voice becomes transcript."],[15.52,17.54,"Transcript becomes cues."],[17.54,19.7,"Cues become a scene."],[19.7,22.96,"Only after the scene passes do we render."],[24,25.24,"Not generic templates."],[25.24,29.28,"A system with taste, memory, and gates."]] as const;
const stages=["00","01","02","03","04","05"];
export const BrandSystemTestScene:React.FC=()=>{const f=useCurrentFrame();const {fps}=useVideoConfig();const t=f/fps;const cap=caps.find(c=>t>=c[0]&&t<c[1])?.[2]??"";const plate=interpolate(t,[1.6,2.4],[520,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});const gate=Math.min(5,Math.max(0,Math.floor((t-4)/1.4)));const morph=interpolate(t,[13,19.7],[0,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});const reject=interpolate(t,[24,25.2],[0,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
return <AbsoluteFill style={{background:"#FBF9F5",color:"#1C1A18",fontFamily:"Georgia,serif",padding:90}}>
<div style={{display:"flex",justifyContent:"space-between",letterSpacing:8,fontSize:28}}><span>IS</span><span>ILHAMSAFARI</span></div>
<div style={{height:2,background:"#E3DDD3",margin:"48px 0"}}/>
<div style={{fontSize:92,lineHeight:1.05,maxWidth:1200}}>{t<4?"Warm paper calm.":t<13?"Human direction. AI execution.":t<20?"Voice → transcript → cues → scene":t<24?"Scene passes. Then render.":"Taste. Memory. Gates."}</div>
<div style={{display:"flex",gap:18,marginTop:70}}>{stages.map((s,i)=><div key={s} style={{width:150,height:110,border:"1px solid #E3DDD3",background:i<=gate?"#3F5244":"#F4F0E8",color:i<=gate?"#FBF9F5":"#5E5953",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"monospace",fontSize:34}}>{s}{i<=gate?" ✓":""}</div>)}</div>
<div style={{position:"absolute",left:90,right:90,bottom:190,height:150,background:"#181816",color:"#7C9282",transform:`translateY(${plate}px)`,padding:34,fontFamily:"monospace",fontSize:28}}>machine underneath · waveform {Math.round(morph*100)}% → scene {reject>0?"· generic rejected":""}</div>
<div style={{position:"absolute",left:90,right:90,bottom:60,textAlign:"center",fontSize:42,color:"#5E5953"}}>{cap}</div>
</AbsoluteFill>};
