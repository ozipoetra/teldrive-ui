import React, { useCallback, useMemo, useRef, useState, useEffect } from "react";
import { FileActionGroup } from "@/components/file-browser-core/types/action-menus.types";
import { useLocalizedFileActionGroup } from "@/components/file-browser-core/util/i18n";
import { ToolbarButton, ToolbarButtonProps } from "./ToolbarButton";
import { SmartToolbarDropdownButton } from "./ToolbarDropdownButton";

export type ToolbarDropdownProps = FileActionGroup;

export const ToolbarDropdown = React.memo((props: ToolbarDropdownProps) => {
  const { name, icon, fileActionIds, tooltip } = props;
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setOpen(false), []);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const menuItemComponents = useMemo(
    () =>
      fileActionIds.map((id) => (
        <SmartToolbarDropdownButton
          onClickFollowUp={close}
          fileActionId={id}
          key={`menu-item-${id}`}
          dropdown
        />
      )),
    [fileActionIds, close],
  );

  const localizedName = useLocalizedFileActionGroup(name);
  const toolbarButtonProps: ToolbarButtonProps = {
    text: localizedName,
    dropdown: true,
    tooltip,
  };
  if (icon) {
    toolbarButtonProps.icon = icon as any;
    toolbarButtonProps.iconOnly = true;
    toolbarButtonProps.text = "";
  }

  return (
    <div ref={ref} className="relative">
      <ToolbarButton
        {...toolbarButtonProps}
        onPress={() => setOpen((o) => !o)}
      />
      {open && (
        <div className="absolute top-full left-0 z-50 min-w-40 bg-surface-container text-on-surface rounded-lg shadow-md p-1 flex flex-col gap-1 mt-1">
          {menuItemComponents}
        </div>
      )}
    </div>
  );
});
