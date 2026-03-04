import React, { useCallback } from "react";
import { Nullable } from "tsdef";

import { selectFileActionData } from "@/components/file-browser-core/redux/selectors";
import { useParamSelector } from "@/components/file-browser-core/redux/store";
import { FbIconName, CustomVisibilityState } from "@/components/file-browser-core/util/enums";
import { useFileActionProps, useFileActionTrigger } from "@/components/file-browser-core/util/file-actions";
import { useLocalizedFileActionStrings } from "@/components/file-browser-core/util/i18n";
import { FbIcon } from "./FbIcon";
import clsx from "clsx";

type ToolbarDropdownButtonProps = {
  text: string;
  active?: boolean;
  icon?: Nullable<FbIconName | string>;
  onPress?: () => void;
  disabled?: boolean;
  iconOnly?: boolean;
  hotkey?: string;
};

export const ToolbarDropdownButton = (props: ToolbarDropdownButtonProps) => {
  const { text, active, icon, onPress, hotkey, disabled } = props;

  return (
    <button
      type="button"
      className={clsx(
        "text-inherit cursor-pointer w-full flex items-center",
        "p-2 max-h-8 rounded-lg hover:bg-on-surface/[0.08] outline-none",
        active && "text-primary",
        disabled && "opacity-40 pointer-events-none",
      )}
      onClick={onPress}
      disabled={disabled}
    >
      {icon && <FbIcon icon={icon} className="mr-2 size-4" />}
      <span className="flex-1 text-sm">{text}</span>
      {hotkey && <span className="capitalize text-xs ml-12">{hotkey}</span>}
    </button>
  );
};

type SmartToolbarDropdownButtonProps = {
  fileActionId: string;
  onClickFollowUp?: () => void;
  dropdown?: boolean;
};

export const SmartToolbarDropdownButton = (
  props: SmartToolbarDropdownButtonProps,
) => {
  const { fileActionId, onClickFollowUp, dropdown } = props;

  const action = useParamSelector(selectFileActionData, fileActionId);
  const triggerAction = useFileActionTrigger(fileActionId);
  const { icon, active, disabled } = useFileActionProps(fileActionId);
  const { buttonName } = useLocalizedFileActionStrings(action);

  const handleClick = useCallback(() => {
    triggerAction();
    onClickFollowUp?.();
  }, [triggerAction, onClickFollowUp]);

  if (!action) return null;
  const { button } = action;
  if (!button) return null;
  if (
    (action.customVisibility !== undefined &&
      action.customVisibility() === CustomVisibilityState.Hidden) ||
    (disabled && !dropdown)
  )
    return null;

  return (
    <ToolbarDropdownButton
      text={buttonName}
      icon={icon}
      iconOnly={button.iconOnly}
      onPress={handleClick}
      active={active}
      hotkey={!dropdown ? action.hotkeys?.[0] : ""}
      disabled={disabled}
    />
  );
};
