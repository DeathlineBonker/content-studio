export type LibraryCategory =
  | "theme" | "motion" | "backgrounds" | "typography" | "captions"
  | "layouts" | "diagrams" | "data-viz" | "media-frames"
  | "screen-recording" | "raw-video" | "code-terminal" | "product-demo"
  | "social-shorts" | "transitions" | "overlays" | "audio-visual"
  | "maps" | "three-d" | "scenes" | "templates";

export type ComponentStatus = "candidate" | "preview-pass" | "ready" | "rejected";
export type AspectRatio = "16:9" | "9:16" | "1:1" | "4:5";
export type RenderCost = "low" | "medium" | "high";

export interface LibraryComponentMeta {
  id: string;
  name: string;
  category: LibraryCategory;
  status: ComponentStatus;
  source: string;
  sourceUrl: string;
  license: string;
  importedAt: string;
  dependencies: string[];
  aspectRatios: AspectRatio[];
  deterministic: boolean;
  renderCost: RenderCost;
  previewCompositionId: string;
  notes?: string;
}
