import React from "react";
import {AbsoluteFill,Sequence} from "remotion";
import {HookScene,ProblemScene,ExplanationScene,DemoScene,ProofScene,ComparisonScene,ProcessScene,RecapScene,EndScene,ChapterScene,ShortsScene,ProgressScene} from "../templates/core";
export const LibraryTemplatePreview:React.FC=()=><AbsoluteFill>
<Sequence durationInFrames={45}><HookScene title="One recording. One system." subtitle="A weekly content engine" caption="One recording should become a system."/></Sequence>
<Sequence from={45} durationInFrames={45}><ProblemScene problem="Starting from zero every week" caption="The problem is starting from zero."/></Sequence>
<Sequence from={90} durationInFrames={45}><ExplanationScene title="The repository holds the recipe" points={["Voice","Transcript","Cues","Scene","Render"]}/></Sequence>
<Sequence from={135} durationInFrames={45}><DemoScene title="AI operator" prompt="Build Stage 04" answer="Scene ready. Waiting for person check."/></Sequence>
<Sequence from={180} durationInFrames={45}><ProofScene label="Members" value="1.000" delta="+24% this week"/></Sequence>
<Sequence from={225} durationInFrames={45}><ComparisonScene before="Storyboard cards" after="Continuous motion"/></Sequence>
<Sequence from={270} durationInFrames={45}><ProcessScene title="Five locked stages" steps={["Voice","Transcript","Cues","Scene","Render"]} activeIndex={3}/></Sequence>
<Sequence from={315} durationInFrames={45}><RecapScene title="Repeat without starting over" items={["Checked components","Stage gates","Person check"]}/></Sequence>
<Sequence from={360} durationInFrames={45}><ChapterScene number="04" title="Scene" files={["04_scene","Scene.tsx","contact-sheet.png","check.md"]}/></Sequence>
<Sequence from={405} durationInFrames={45}><ProgressScene title="Library ready" value={86}/></Sequence>
<Sequence from={450} durationInFrames={45}><ShortsScene hook="Stop starting from zero" caption="One episode becomes focused Shorts." cta="Follow the quest"/></Sequence>
<Sequence from={495} durationInFrames={45}><EndScene title="Build the system once" cta="Then repeat it every week"/></Sequence>
</AbsoluteFill>;
