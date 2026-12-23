import React from "react";
import {libraryTheme as t} from "../theme/tokens";
import {FadeRise} from "../motion/core";
import {LowerThird} from "../typography/core";
export const TalkingHeadLayout:React.FC<{name:string;role:string;children:React.ReactNode}>=({name,role,children})=><div style={{position:"absolute",inset:0,backgroundColor:t.background}}><div style={{position:"absolute",inset:70,borderRadius:32,overflow:"hidden",border:`1px solid ${t.border}`,background:`linear-gradient(135deg,${t.surfaceRaised},${t.surface})`,display:"flex",alignItems:"center",justifyContent:"center",color:t.muted,fontFamily:t.fontFamily,fontSize:42}}>{children}</div><LowerThird name={name} role={role}/></div>;
export const QuotePull:React.FC<{quote:string}>=({quote})=><FadeRise><div style={{fontFamily:t.fontFamily,color:t.text,fontSize:68,fontWeight:820,lineHeight:1.12,borderLeft:`10px solid ${t.accent2}`,paddingLeft:36}}>“{quote}”</div></FadeRise>;
export const VerticalSafeGuides:React.FC=()=><div style={{position:"absolute",inset:0,border:`4px dashed ${t.warning}`,borderRadius:28,pointerEvents:"none"}}><div style={{position:"absolute",top:36,left:36,color:t.warning,fontFamily:t.fontFamily,fontSize:28,fontWeight:800}}>9:16 SAFE AREA</div></div>;
