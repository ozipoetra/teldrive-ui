import React, { memo } from "react";
import type { Nullable } from "tsdef";

import { selectFileData, selectIsFileSelected } from "@/components/file-browser-core/redux/selectors";
import { useParamSelector } from "@/components/file-browser-core/redux/store";
import { FileEntryProps } from "@/components/file-browser-core/types/file-list.types";
import { FileHelper } from "@/components/file-browser-core/util/file-helper";
import { ClickableWrapper } from "@/components/file-browser-core/components/internal/ClickableWrapper";
import { useFileClickHandlers } from "./FileEntry-hooks";
import { GridEntry } from "./GridEntry";
import { ListEntry } from "./ListEntry";
import { FileViewMode } from "@/components/file-browser-core/util/enums";
import clsx from "clsx";
import { TileEntry } from "./TileEntry";

export interface SmartFileEntryProps {
  fileId: Nullable<string>;
  displayIndex: number;
  fileViewMode: FileViewMode;
}

export const SmartFileEntry = memo(
  ({ fileId, displayIndex, fileViewMode }: SmartFileEntryProps) => {
    const file = useParamSelector(selectFileData, fileId);
    const selected = useParamSelector(selectIsFileSelected, fileId);

    const fileClickHandlers = useFileClickHandlers(file, displayIndex);
    const clickableWrapperProps = {
      className: clsx(
        "outline-none relative rounded-2xl",
        "data-[view=grid]:bg-secondary-container/20 dark:data-[view=grid]:bg-surface-container-low",
      ),
      "data-view": fileViewMode,
      selected,
      ...(FileHelper.isClickable(file) ? fileClickHandlers : undefined),
    };

    const fileEntryProps: FileEntryProps = {
      file,
      selected,
    };

    let EntryComponent: React.FC<FileEntryProps>;
    if (fileViewMode === FileViewMode.List) EntryComponent = ListEntry;
    else if (fileViewMode === FileViewMode.Grid) EntryComponent = GridEntry;
    else EntryComponent = TileEntry;

    return (
      <ClickableWrapper {...clickableWrapperProps}>
        <EntryComponent {...fileEntryProps} />
      </ClickableWrapper>
    );
  },
);
SmartFileEntry.displayName = "SmartFileEntry";
