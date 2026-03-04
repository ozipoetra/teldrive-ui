import type { FileViewMode } from "@/components/file-browser-core/util/enums";

export type FileViewConfig = {
  mode: FileViewMode.Grid | FileViewMode.List | FileViewMode.Tile;
};
