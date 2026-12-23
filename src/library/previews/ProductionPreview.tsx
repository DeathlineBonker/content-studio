import React from "react";
import {AbsoluteFill,Sequence} from "remotion";
import {libraryTheme as t} from "../theme/tokens";
import {BrowserFrame,CursorSpotlight,ClickRipple} from "../screen-recording/core";
import {TalkingHeadLayout,QuotePull} from "../raw-video/core";
import {CodeReveal,Terminal,ApiCard} from "../code-terminal/core";
import {AiChatStream,AgentTaskCard,ApprovalCard,DashboardCard} from "../product-demo/core";
import {BarChart,CountUp,ProgressBar,RankingList} from "../data-viz/core";
import {Audiogram} from "../audio-visual/core";
import {ShortsHook,ShortsProgress,FollowCta} from "../social-shorts/core";
const bg:React.CSSProperties={background:`radial-gradient(circle at 22% 18%,#17345f 0%,${t.background} 58%)`,fontFamily:t.fontFamily,color:t.text};
export const LibraryProductionPreview:React.FC=()=><AbsoluteFill style={bg}>
<Sequence durationInFrames={60}><div style={{position:"absolute",inset:0,padding:110}}><BrowserFrame title="content-studio / Stage 04"><div style={{fontSize:58,fontWeight:850}}>Scene preview</div><div style={{color:t.muted,fontSize:36,marginTop:18}}>Contact sheet ready for person check.</div></BrowserFrame><CursorSpotlight x={1180} y={520} label="Check"/><ClickRipple x={1210} y={550}/></div></Sequence>
<Sequence from={60} durationInFrames={60}><TalkingHeadLayout name="James" role="AI-native system orchestrator"><QuotePull quote="One recording becomes a system."/></TalkingHeadLayout></Sequence>
<Sequence from={120} durationInFrames={60}><div style={{position:"absolute",inset:0,padding:100,display:"grid",gridTemplateColumns:"1.15fr .85fr",gap:40}}><CodeReveal lines={["const scene = compose(cues);","await preview(scene);","stopForPersonCheck();"]}/><div style={{display:"flex",flexDirection:"column",gap:28}}><Terminal command="npm run validate" output={["typecheck pass","lint pass"]}/><ApiCard method="POST" path="/render" status="200"/></div></div></Sequence>
<Sequence from={180} durationInFrames={60}><div style={{position:"absolute",inset:0,padding:100,display:"grid",gridTemplateColumns:"1fr 1fr",gap:44}}><AiChatStream prompt="Build Stage 04" answer="Scene ready. Waiting for your pass."/><div style={{display:"flex",flexDirection:"column",gap:26}}><AgentTaskCard title="Stage 04 scene" status="READY"/><ApprovalCard title="Pass Stage 04?"/><DashboardCard label="Members" value="1.000" delta="+24% this week"/></div></div></Sequence>
<Sequence from={240} durationInFrames={60}><div style={{position:"absolute",inset:0,padding:100,display:"grid",gridTemplateColumns:"1.1fr .9fr",gap:60}}><BarChart data={[{label:"W1",value:24},{label:"W2",value:48},{label:"W3",value:76},{label:"W4",value:100}]}/><div><CountUp value={1000}/><div style={{marginTop:36}}><ProgressBar label="90-day target" value={72}/></div><div style={{marginTop:36}}><RankingList items={["Activate","Refer","Publish"]}/></div></div></div></Sequence>
<Sequence from={300} durationInFrames={60}><div style={{position:"absolute",inset:0,padding:110,display:"grid",gridTemplateColumns:"1.1fr .9fr",gap:50,alignItems:"center"}}><Audiogram title="Weekly episode"/><div style={{position:"relative",height:760,border:`1px solid ${t.border}`,borderRadius:36,overflow:"hidden",backgroundColor:t.surface}}><ShortsHook text="Stop starting from zero"/><div style={{position:"absolute",left:0,right:0,bottom:90,display:"flex",justifyContent:"center"}}><FollowCta label="Follow the quest"/></div><ShortsProgress/></div></div></Sequence>
</AbsoluteFill>;
