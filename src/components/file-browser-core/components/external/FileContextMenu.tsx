import React, { type ReactElement, useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { reduxActions } from "@/components/file-browser-core/redux/reducers";
import {
  selectContextMenuConfig,
  selectContextMenuItems,
} from "@/components/file-browser-core/redux/selectors";

import { useContextMenuDismisser } from "./FileContextMenu-hooks";
import { SmartToolbarDropdownButton } from "./ToolbarDropdownButton";
import type { FbDispatch } from "@/components/file-browser-core/types/redux.types";

export const FileContextMenu = React.memo(() => {
  const dispatch: FbDispatch = useDispatch();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    dispatch(reduxActions.setContextMenuMounted(true));
    return () => {
      dispatch(reduxActions.setContextMenuMounted(false));
    };
  }, [dispatch]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 475px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const contextMenuConfig = useSelector(selectContextMenuConfig);
  const contextMenuItems = useSelector(selectContextMenuItems);

  const hideContextMenu = useContextMenuDismisser();

  const contextMenuItemComponents = useMemo(() => {
    const components: ReactElement[] = [];
    for (let i = 0; i < contextMenuItems.length; ++i) {
      const item = contextMenuItems[i];
      if (typeof item === "string") {
        components.push(
          <SmartToolbarDropdownButton
            key={`context-menu-item-${item}`}
            fileActionId={item}
            onClickFollowUp={hideContextMenu}
          />,
        );
      } else {
        item.fileActionIds.map((id) =>
          components.push(
            <SmartToolbarDropdownButton
              key={`context-menu-item-${item.name}-${id}`}
              fileActionId={id}
              onClickFollowUp={hideContextMenu}
            />,
          ),
        );
      }
    }
    return components;
  }, [contextMenuItems, hideContextMenu]);

  if (!contextMenuConfig) return null;

  const { mouseX, mouseY } = contextMenuConfig;

  if (isMobile) {
    // Bottom sheet on mobile
    return (
      <>
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={hideContextMenu}
        />
        <div className="bg-surface-container-low flex flex-col rounded-t-[10px] fixed bottom-0 left-0 right-0 z-50">
          <div className="p-4 rounded-t-[10px] flex-1">
            <div className="mx-auto w-12 h-1.5 flex-shrink-0 rounded-full bg-on-surface-variant mb-4" />
            <div className="max-w-md mx-auto">{contextMenuItemComponents}</div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {/* Invisible overlay to catch outside clicks */}
      <div
        className="fixed inset-0 z-40"
        onClick={hideContextMenu}
        onContextMenu={(e) => { e.preventDefault(); hideContextMenu(); }}
      />
      <div
        className="fixed z-50 w-48 flex flex-col gap-1 bg-surface-container-low text-on-surface rounded-lg shadow-lg p-1"
        style={{ top: mouseY, left: mouseX }}
      >
        {contextMenuItemComponents}
      </div>
    </>
  );
});
