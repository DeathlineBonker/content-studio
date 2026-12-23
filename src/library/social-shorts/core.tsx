import React from "react";
import {interpolate,useCurrentFrame,useVideoConfig} from "remotion";
import {libraryTheme as t} from "../theme/tokens";
import {FadeRise,ScalePop} from "../motion/core";
export const ShortsHook:React.FC<{text:string}>=({text})=><div style={{position:"absolute",left:70,right:70,top:150,textAlign:"center",fontFamily:t.fontFamily}}><ScalePop><div style={{color:t.text,fontSize:86,fontWeight:920,lineHeight:1.03,textShadow:"0 8px 36px rgba(0,0,0,.45)"}}>{text}</div></ScalePop></div>;
export const ShortsProgress:React.FC=()=>{const f=useCurrentFrame();const{durationInFrames}=useVideoConfig();return <div style={{position:"absolute",left:0,right:0,bottom:0,height:14,backgroundColor:"rgba(255,255,255,.18)"}}><div style={{height:"100%",width:`${interpolate(f,[0,durationInFrames],[0,100],{extrapolateLeft:"clamp",extrapolateRight:"clamp"})}%`,backgroundColor:t.accent2}}/></div>};
export const FollowCta:React.FC<{label:string}>=({label})=><FadeRise><div style={{display:"inline-flex",backgroundColor:t.accent2,color:"#052e24",borderRadius:999,padding:"20px 38px",fontFamily:t.fontFamily,fontSize:40,fontWeight:920}}>{label}</div></FadeRise>;
