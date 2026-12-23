import type {LibraryComponentMeta} from "./types";

/**
 * Checked component registry. Batch A intentionally starts empty:
 * upstream components become entries only after license, preview, and QC.
 */
export const libraryRegistry: LibraryComponentMeta[] = [];

export const readyComponents = libraryRegistry.filter(
  (component) => component.status === "ready",
);
