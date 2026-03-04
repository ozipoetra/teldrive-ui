import React, { memo, useMemo, useState, useRef, useCallback } from "react";
import { useClickHandler } from "./ClickableWrapper-hooks";
import { focusVisibleClasses } from "@/components/file-browser-core/util/classes";
import clsx from "clsx";

export interface MouseClickEvent {
  altKey: boolean;
  ctrlKey: boolean;
  shiftKey: boolean;
}
export type MouseClickEventHandler = (event: MouseClickEvent) => void;

export type ClickableWrapperProps = {
  as?: React.ElementType;
  onSingleClick?: MouseClickEventHandler;
  onDoubleClick?: MouseClickEventHandler;
  selected?: boolean;
  className?: string;
  children?: React.ReactNode;
  [key: string]: any;
};

export const ClickableWrapper = memo(
  ({
    children,
    as,
    onSingleClick,
    onDoubleClick,
    selected,
    className,
    ...otherProps
  }: ClickableWrapperProps) => {
    const handleClick = useClickHandler(onSingleClick, onDoubleClick);
    const [isHovered, setIsHovered] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const [isFocusVisible, setIsFocusVisible] = useState(false);

    const Component = as || "div";

    return (
      <Component
        {...otherProps}
        data-hover={isHovered ? "true" : undefined}
        data-focus={isFocused ? "true" : undefined}
        data-focus-visible={isFocusVisible ? "true" : undefined}
        data-selected={selected ? "true" : undefined}
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={(e: React.FocusEvent) => {
          setIsFocused(true);
          // Detect keyboard focus
          if (e.target.matches(":focus-visible")) setIsFocusVisible(true);
        }}
        onBlur={() => {
          setIsFocused(false);
          setIsFocusVisible(false);
        }}
        tabIndex={0}
        className={clsx(
          ...focusVisibleClasses,
          "transition-colors",
          "data-[selected=true]:!bg-secondary-container/60",
          className,
        )}
      >
        {children}
      </Component>
    );
  },
);
