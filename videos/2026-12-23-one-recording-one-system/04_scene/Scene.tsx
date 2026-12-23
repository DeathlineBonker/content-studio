import React from "react";
import {AbsoluteFill, Easing, Interactive, interpolate, staticFile, Track, useCurrentFrame} from "remotion";
import {Audio} from "@remotion/media";
import {Camera, FileAudio, Folder, Monitor, Play, Scissors} from "lucide-react";

export const ONE_RECORDING_FRAMES = 900;
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const ease = {...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1)};
// Cue frames generated from 03_cues/cues.json; captions exact from 02_transcript.
const CAPTIONS: [number, number, string][] = [
  [2, 84, "One recording should not become one video."],
  [84, 134, "It should become a system."],
  [134, 251, "Start with a clear voice, a screen recording, or raw footage."],
  [251, 353, "Add motion graphics where the idea needs emphasis."],
  [353, 536, "Then turn one weekly episode into a long-form video and a set of focused shorts."],
  [536, 673, "The repository holds the recipe, the tools, and every production step,"],
  [673, 793, "so the team can repeat the process without starting from zero."],
];
const stages = ["01_voice", "02_transcript", "03_cues", "04_scene", "05_render"];
const p = (frame: number, a: number, b: number) => interpolate(frame, [a, b], [0, 1], ease);

const Caption: React.FC<{frame: number}> = ({frame}) => {
  const cap = CAPTIONS.find(([a, b]) => frame >= a && frame < b);
  if (!cap) return null;
  return <div style={{position:"absolute",left:180,right:180,bottom:64,textAlign:"center",fontSize:42,lineHeight:1.25,fontWeight:650,color:"#fff",textShadow:"0 3px 18px #000"}}>{cap[2]}</div>;
};

const InputSceneInner: React.FC = () => {
  const frame=useCurrentFrame();
  const move = p(frame, 70, 120);
  const sources = p(frame, 150, 210);
  return <>
    <div style={{position:"absolute",left:260,right:260,top:250,height:430,border:"2px solid #26324d",borderRadius:28,background:"#101827"}} />
    {stages.map((s,i)=><div key={s} style={{position:"absolute",left:330+i*260,top:610,width:220,height:92,borderRadius:16,border:"2px solid #33415f",background:i===0?"#17325f":"#121a2b",color:"#cbd8f5",display:"flex",alignItems:"center",justifyContent:"center",fontSize:25,fontWeight:700,opacity:p(frame,55+i*8,80+i*8)}}>{s}</div>)}
    <div style={{position:"absolute",left:interpolate(move,[0,1],[760,390]),top:interpolate(move,[0,1],[360,420]),width:190,height:190,borderRadius:24,background:"#f4f7ff",color:"#13213d",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:12,boxShadow:"0 24px 60px #0008"}}>
      <FileAudio size={72}/><div style={{fontSize:25,fontWeight:800}}>voice.mp3</div>
    </div>
    <div style={{position:"absolute",left:650,top:390,width:760,height:150,display:"flex",alignItems:"center",gap:8,opacity:sources}}>
      {Array.from({length:34}).map((_,i)=><div key={i} style={{width:12,height:34+70*Math.abs(Math.sin(i*1.7)),borderRadius:8,background:"#5b8cff"}}/>)}
    </div>
    <div style={{position:"absolute",left:700,top:285,width:300,height:170,borderRadius:18,background:"#18243c",border:"2px solid #3b4c70",display:"flex",alignItems:"center",justifyContent:"center",opacity:sources,translate:`0 ${interpolate(sources,[0,1],[-50,0])}px`}}><Monitor size={76} color="#8fb2ff"/></div>
    <div style={{position:"absolute",left:1080,top:285,width:300,height:170,borderRadius:18,background:"#18243c",border:"2px solid #3b4c70",display:"flex",alignItems:"center",justifyContent:"center",opacity:sources,translate:`0 ${interpolate(sources,[0,1],[50,0])}px`}}><Camera size={76} color="#ffb86b"/></div>
  </>;
};

const EmphasisSceneInner: React.FC = () => {
  const frame=useCurrentFrame();
  const a=p(frame,9,69);
  return <>
    <div style={{position:"absolute",left:260,right:260,top:430,height:110,borderRadius:20,background:"#142039",display:"flex",alignItems:"center",padding:"0 40px",gap:10}}>
      {Array.from({length:48}).map((_,i)=><div key={i} style={{width:14,height:28+58*Math.abs(Math.sin(i*1.3)),borderRadius:8,background:i>20&&i<29?"#ffd166":"#42557a"}}/>)}
    </div>
    <div style={{position:"absolute",left:760,top:300,width:400,height:270,border:"8px solid #ffd166",borderRadius:36,opacity:a,scale:String(interpolate(a,[0,1],[0.82,1]))}}/>
    <div style={{position:"absolute",left:850,top:210,width:220,height:120,borderRadius:18,background:"#ffd166",opacity:a,display:"flex",alignItems:"center",justifyContent:"center"}}><Play size={70} color="#17213a" fill="#17213a"/></div>
  </>;
};

const OutputsSceneInner: React.FC = () => {
  const frame=useCurrentFrame();
  const wide=p(frame,16,86); const cuts=p(frame,91,161);
  return <>
    <div style={{position:"absolute",left:interpolate(wide,[0,1],[650,300]),top:300,width:interpolate(wide,[0,1],[620,1120]),height:430,borderRadius:28,background:"#15233f",border:"3px solid #3d5a91",overflow:"hidden"}}>
      <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center"}}><Play size={120} color="#fff" fill="#fff"/></div>
      <div style={{position:"absolute",left:50,right:50,bottom:55,height:14,borderRadius:8,background:"#334a73"}}>
        {[0.22,0.48,0.74].map(x=><div key={x} style={{position:"absolute",left:`${x*100}%`,top:-8,width:6,height:30,background:"#ffd166"}}/>)}
      </div>
    </div>
    {[0,1,2].map(i=><div key={i} style={{position:"absolute",left:1450+i*145,top:300,width:125,height:360,borderRadius:22,background:"#ffd166",opacity:cuts,translate:`${interpolate(cuts,[0,1],[-180-i*40,0])}px 0`,display:"flex",alignItems:"center",justifyContent:"center"}}><Scissors size={54} color="#17213a"/></div>)}
  </>;
};

const RepositorySceneInner: React.FC = () => {
  const frame=useCurrentFrame();
  const repeat=p(frame,164,244);
  return <>
    <div style={{position:"absolute",left:250,top:230,width:980,height:520,borderRadius:30,background:"#111b2e",border:"3px solid #36507e"}}>
      <Folder size={110} color="#ffd166" style={{position:"absolute",left:45,top:35}}/>
      <div style={{position:"absolute",left:190,top:65,width:650,height:110,borderRadius:16,background:"#f4f7ff",padding:"24px 34px",boxSizing:"border-box"}}>{[0,1,2].map(i=><div key={i} style={{height:12,width:`${88-i*16}%`,borderRadius:6,background:"#9db4d8",marginBottom:14}}/>)}</div>
      {stages.map((s,i)=><div key={s} style={{position:"absolute",left:55+i*178,top:300,width:160,height:150,borderRadius:18,background:"#1a2b4c",border:"2px solid #46649b",color:"#dce8ff",display:"flex",alignItems:"center",justifyContent:"center",textAlign:"center",fontSize:24,fontWeight:750,opacity:p(frame,19+i*18,54+i*18)}}>{s}</div>)}
    </div>
    <div style={{position:"absolute",left:1320,top:300,width:360,height:380,borderRadius:28,border:"3px dashed #6f87ad",background:"#0d1626",opacity:repeat,translate:`${interpolate(repeat,[0,1],[-160,0])}px 0`,display:"flex",alignItems:"center",justifyContent:"center"}}>
      <FileAudio size={92} color="#8fb2ff"/>
    </div>
  </>;
};

const InputScene = Interactive.create({Component: InputSceneInner, layout: "absolute-fill"});
const EmphasisScene = Interactive.create({Component: EmphasisSceneInner, layout: "absolute-fill"});
const OutputsScene = Interactive.create({Component: OutputsSceneInner, layout: "absolute-fill"});
const RepositoryScene = Interactive.create({Component: RepositorySceneInner, layout: "absolute-fill"});

export const OneRecordingOneSystemScene: React.FC = () => {
  const frame=useCurrentFrame();
  return <AbsoluteFill style={{background:"radial-gradient(circle at 50% 35%, #16233f 0%, #070d1a 68%)",fontFamily:"system-ui, 'Segoe UI', Arial, sans-serif",overflow:"hidden"}}>
    <Audio src={staticFile("videos/2026-12-23-one-recording-one-system/voice.mp3")} />
    <Track name="Scenes">
      <InputScene name="input" from={0} durationInFrames={251} />
      <EmphasisScene name="emphasis" from={251} durationInFrames={113} />
      <OutputsScene name="outputs" from={364} durationInFrames={172} />
      <RepositoryScene name="repository" from={536} durationInFrames={364} />
    </Track>
    <Caption frame={frame}/>
  </AbsoluteFill>;
};
