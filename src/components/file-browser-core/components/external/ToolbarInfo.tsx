import React, { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectSelectionMode, selectSelectionSize } from "@/components/file-browser-core/redux/selectors";
import { reduxActions } from "@/components/file-browser-core/redux/reducers";
import { FbDispatch } from "@/components/file-browser-core/types/redux.types";
import { FbIconName } from "@/components/file-browser-core/util/enums";
import { Button } from "@/components/ui";
import { FbIcon } from "./FbIcon";
import clsx from "clsx";

export interface ToolbarInfoProps {
  className?: string;
}

export const ToolbarInfo = React.memo(({ className }: ToolbarInfoProps) => {
  const selectionSize = useSelector(selectSelectionSize);
  const selectionMode = useSelector(selectSelectionMode);
  const dispatch: FbDispatch = useDispatch();

  const clearSelection = useCallback(
    () => dispatch(reduxActions.clearSelection()),
    [dispatch],
  );

  const enabled = (selectionSize && selectionSize > 0) || selectionMode;

  return (
    <div
      className={clsx(
        "inline-flex items-center gap-2",
        !enabled && "text-on-surface/[0.38] pointer-events-none",
        className,
      )}
    >
      <Button
        size="sm"
        className="text-inherit"
        variant="text"
        isIconOnly
        onClick={clearSelection}
      >
        <FbIcon icon={FbIconName.cross} fixedWidth={true} />
      </Button>
      <p className="text-sm font-medium text-inherit text-nowrap w-24">
        {`${selectionSize} selected`}
      </p>
    </div>
  );
});
