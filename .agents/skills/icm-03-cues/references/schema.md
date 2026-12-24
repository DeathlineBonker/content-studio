# Stage 03 cues.json schema v2

Top level: `{schemaVersion:2, slug, fps, aspect, styleframes[], storyboardSheet, animatic, panels[]}`.
Legacy panel fields `id/start/end/quote/caption` are kept for workflow compatibility; nested fields are truth.

Per panel required: panelId, shotId, time{startS,endS,startFrame,endFrame,fps,previewFrame}, trigger{word,anchorQuote}, dialogue{spokenText,captionText,onScreenText}, purpose, thumbnail, composition{shotSize,angle,focalObject,focalAreaPct,position,layers[]}, action{startState,beats[{atS,do}],endState}, camera{move,parallax,forbidden}, components[{id,stateIn,stateOut}], assets[{id,path,license}], audio{sfx[{atS,cue,asset,license}]}, transition{in,out,overlapFrames,holdGapSec,gapBehavior}, continuity{carryIn,carryOut}, qc{stillMustShow[],forbidden[],status}.

Validator enforces: unique panelIds, monotonic frames, previewFrame inside panel, quote substring of corrected transcript, caption != onScreenText, focalAreaPct>=45, thumbnail/styleframes/sheet exist and PNG aspect matches deliverable, component IDs exist in brand registry, gap hold defined, check.md lists every panel, state Stage03 pending / Stage04 blocked / Stage05 blocked until passes recorded.
