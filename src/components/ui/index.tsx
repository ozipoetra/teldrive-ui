/**
 * Custom UI components replacing @tw-material/react
 * Built with plain Tailwind CSS v4 + React 19
 */

import {
  type ButtonHTMLAttributes,
  type ChangeEvent,
  type ComponentPropsWithRef,
  type FC,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type TextareaHTMLAttributes,
  createContext,
  forwardRef,
  memo,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import clsx from "clsx";

// ─── Button ────────────────────────────────────────────────────────────────────

export type ButtonVariant = "filled" | "filledTonal" | "text" | "outlined";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isIconOnly?: boolean;
  isLoading?: boolean;
  isDisabled?: boolean;
  startContent?: ReactNode;
  endContent?: ReactNode;
  fullWidth?: boolean;
  as?: any;
  disableRipple?: boolean;
  /** For router Link compatibility */
  [key: string]: any;
}

const buttonVariantClasses: Record<ButtonVariant, string> = {
  filled:
    "bg-primary text-on-primary hover:bg-primary/90 active:bg-primary/80",
  filledTonal:
    "bg-secondary-container text-on-secondary-container hover:bg-secondary-container/80 active:bg-secondary-container/70",
  text: "bg-transparent text-current hover:bg-on-surface/8 active:bg-on-surface/12",
  outlined:
    "bg-transparent border border-outline text-primary hover:bg-primary/8 active:bg-primary/12",
};

const buttonSizeClasses: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-sm gap-1.5",
  md: "h-10 px-4 text-sm gap-2",
  lg: "h-12 px-6 text-base gap-2",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "text",
      size = "md",
      isIconOnly = false,
      isLoading = false,
      isDisabled = false,
      startContent,
      endContent,
      fullWidth = false,
      children,
      className,
      as: Component = "button",
      disableRipple: _,
      onPress,
      onClick,
      type = "button",
      ...rest
    },
    ref,
  ) => {
    const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
      if (isDisabled || isLoading) return;
      onClick?.(e);
      (onPress as any)?.(e);
    };

    return (
      <Component
        ref={ref}
        type={Component === "button" ? type : undefined}
        disabled={isDisabled || isLoading}
        className={clsx(
          "inline-flex items-center justify-center font-medium rounded-full transition-colors duration-150 select-none cursor-pointer outline-none",
          "focus-visible:ring-2 focus-visible:ring-primary/50",
          "disabled:opacity-50 disabled:pointer-events-none",
          buttonVariantClasses[variant],
          isIconOnly
            ? size === "sm"
              ? "size-8 min-w-8 p-0"
              : size === "lg"
                ? "size-12 min-w-12 p-0"
                : "size-10 min-w-10 p-0"
            : buttonSizeClasses[size],
          fullWidth && "w-full",
          className,
        )}
        onClick={handleClick}
        {...rest}
      >
        {isLoading ? (
          <Spinner size="sm" className="text-current" />
        ) : (
          startContent
        )}
        {!isIconOnly && children && (
          <span className="flex items-center gap-inherit">{children}</span>
        )}
        {isIconOnly && !isLoading && children}
        {!isLoading && endContent}
      </Component>
    );
  },
);
Button.displayName = "Button";

// ─── Spinner ───────────────────────────────────────────────────────────────────

export interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const Spinner: FC<SpinnerProps> = ({ size = "md", className }) => {
  const sizeClass = size === "sm" ? "size-4" : size === "lg" ? "size-8" : "size-6";
  return (
    <svg
      className={clsx("animate-spin text-primary", sizeClass, className)}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-label="Loading"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
};

// ─── Input ─────────────────────────────────────────────────────────────────────

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "onChange"> {
  label?: string;
  labelPlacement?: "outside" | "inside";
  variant?: "flat" | "bordered" | "underlined";
  size?: "sm" | "md" | "lg";
  isInvalid?: boolean;
  errorMessage?: string;
  startContent?: ReactNode;
  endContent?: ReactNode;
  isRequired?: boolean;
  isDisabled?: boolean;
  isClearable?: boolean;
  fullWidth?: boolean;
  classNames?: {
    base?: string;
    inputWrapper?: string;
    input?: string;
    label?: string;
  };
  onValueChange?: (value: string) => void;
  onClear?: () => void;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  enterKeyHint?: "search" | "enter" | "done" | "go" | "next" | "previous" | "send";
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      labelPlacement = "inside",
      variant = "flat",
      size = "md",
      isInvalid,
      errorMessage,
      startContent,
      endContent,
      isRequired,
      isDisabled,
      isClearable,
      fullWidth,
      classNames,
      onValueChange,
      onClear,
      onChange,
      className,
      value,
      ...rest
    },
    ref,
  ) => {
    const id = useId();

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      onChange?.(e);
      onValueChange?.(e.target.value);
    };

    const wrapperBase = clsx(
      "flex items-center gap-2 rounded-xl transition-colors px-3",
      size === "sm" ? "h-8" : size === "lg" ? "h-14" : "h-10",
      variant === "bordered"
        ? clsx(
            "border bg-transparent",
            isInvalid
              ? "border-error focus-within:border-error"
              : "border-outline-variant focus-within:border-primary",
          )
        : variant === "flat"
          ? clsx(
              "bg-surface-container",
              isInvalid ? "bg-error-container/10" : "hover:bg-surface-container-high focus-within:bg-surface-container-high",
            )
          : "border-b border-outline-variant rounded-none bg-transparent focus-within:border-primary",
      classNames?.inputWrapper,
    );

    return (
      <div className={clsx("flex flex-col gap-1", fullWidth && "w-full", className, classNames?.base)}>
        {label && labelPlacement === "outside" && (
          <label
            htmlFor={id}
            className={clsx(
              "text-sm font-medium text-on-surface-variant",
              isRequired && "after:content-['*'] after:text-error after:ml-0.5",
              classNames?.label,
            )}
          >
            {label}
          </label>
        )}
        <div className={wrapperBase}>
          {startContent && <div className="shrink-0 flex items-center">{startContent}</div>}
          <input
            id={id}
            ref={ref}
            disabled={isDisabled}
            required={isRequired}
            value={value}
            onChange={handleChange}
            className={clsx(
              "flex-1 bg-transparent outline-none text-on-surface placeholder:text-on-surface-variant/60",
              size === "sm" ? "text-sm" : size === "lg" ? "text-base" : "text-sm",
              classNames?.input,
            )}
            {...rest}
          />
          {isClearable && value && (
            <button
              type="button"
              onClick={() => {
                onClear?.();
                onValueChange?.("");
              }}
              className="shrink-0 size-4 flex items-center justify-center rounded-full bg-on-surface/20 hover:bg-on-surface/30 transition-colors"
            >
              <svg className="size-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          )}
          {endContent && <div className="shrink-0 flex items-center">{endContent}</div>}
        </div>
        {isInvalid && errorMessage && (
          <p className="text-xs text-error px-1">{errorMessage}</p>
        )}
      </div>
    );
  },
);
Input.displayName = "Input";

// ─── Textarea ──────────────────────────────────────────────────────────────────

export interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "onChange"> {
  label?: string;
  variant?: "flat" | "bordered";
  isInvalid?: boolean;
  errorMessage?: string;
  isDisabled?: boolean;
  disableAutosize?: boolean;
  classNames?: {
    base?: string;
    inputWrapper?: string;
    input?: string;
  };
  onValueChange?: (value: string) => void;
  onChange?: (e: ChangeEvent<HTMLTextAreaElement>) => void;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, variant = "flat", isInvalid, errorMessage, isDisabled, classNames, onValueChange, onChange, className, ...rest }, ref) => {
    const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
      onChange?.(e);
      onValueChange?.(e.target.value);
    };

    return (
      <div className={clsx("flex flex-col gap-1", className, classNames?.base)}>
        {label && <label className="text-sm font-medium text-on-surface-variant">{label}</label>}
        <div
          className={clsx(
            "rounded-xl transition-colors",
            variant === "bordered"
              ? "border border-outline-variant focus-within:border-primary"
              : "bg-surface-container hover:bg-surface-container-high focus-within:bg-surface-container-high",
            classNames?.inputWrapper,
          )}
        >
          <textarea
            ref={ref}
            disabled={isDisabled}
            onChange={handleChange}
            className={clsx(
              "w-full bg-transparent outline-none text-on-surface placeholder:text-on-surface-variant/60 p-3 resize-none",
              classNames?.input,
            )}
            {...rest}
          />
        </div>
        {isInvalid && errorMessage && <p className="text-xs text-error px-1">{errorMessage}</p>}
      </div>
    );
  },
);
Textarea.displayName = "Textarea";

// ─── Switch ────────────────────────────────────────────────────────────────────

export interface SwitchProps {
  isSelected?: boolean;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  size?: "sm" | "md" | "lg";
  isDisabled?: boolean;
  name?: string;
  children?: ReactNode;
  className?: string;
}

export const Switch: FC<SwitchProps> = ({
  isSelected,
  onChange,
  size = "md",
  isDisabled,
  name,
  children,
  className,
}) => {
  const trackSize =
    size === "sm" ? "w-8 h-4" : size === "lg" ? "w-14 h-7" : "w-11 h-6";
  const thumbSize =
    size === "sm" ? "size-3" : size === "lg" ? "size-5" : "size-4";
  const thumbTranslate =
    size === "sm" ? "translate-x-4" : size === "lg" ? "translate-x-7" : "translate-x-5";

  return (
    <label className={clsx("inline-flex items-center gap-2 cursor-pointer", isDisabled && "opacity-50 pointer-events-none", className)}>
      <input
        type="checkbox"
        checked={isSelected}
        onChange={onChange}
        name={name}
        disabled={isDisabled}
        className="sr-only"
      />
      <div
        className={clsx(
          "relative rounded-full transition-colors duration-200 flex items-center p-0.5",
          trackSize,
          isSelected ? "bg-primary" : "bg-surface-variant",
        )}
      >
        <div
          className={clsx(
            "rounded-full bg-white shadow transition-transform duration-200",
            thumbSize,
            isSelected ? thumbTranslate : "translate-x-0",
          )}
        />
      </div>
      {children && <span className="text-sm text-on-surface">{children}</span>}
    </label>
  );
};

// ─── Modal ─────────────────────────────────────────────────────────────────────

export interface ModalProps {
  isOpen: boolean;
  onClose?: () => void;
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "full";
  placement?: "center" | "top" | "bottom";
  backdrop?: "opaque" | "blur" | "transparent";
  hideCloseButton?: boolean;
  classNames?: {
    wrapper?: string;
    base?: string;
    backdrop?: string;
  };
  children?: ReactNode;
  "aria-labelledby"?: string;
}

const modalSizeClasses: Record<string, string> = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  "3xl": "max-w-3xl",
  "4xl": "max-w-4xl",
  "5xl": "max-w-5xl",
  full: "max-w-full h-full m-0 rounded-none",
};

export const Modal: FC<ModalProps> = ({
  isOpen,
  onClose,
  size = "md",
  backdrop = "opaque",
  hideCloseButton,
  classNames,
  children,
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") onClose?.();
    };
    if (isOpen) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className={clsx(
        "fixed inset-0 z-50 flex items-center justify-center p-4",
        classNames?.wrapper,
      )}
    >
      <div
        className={clsx(
          "absolute inset-0",
          backdrop === "blur" ? "backdrop-blur-sm bg-black/40" : backdrop === "transparent" ? "" : "bg-black/50",
          classNames?.backdrop,
        )}
        onClick={onClose}
      />
      <div
        className={clsx(
          "relative z-10 w-full bg-surface rounded-2xl shadow-2xl",
          modalSizeClasses[size] || modalSizeClasses.md,
          classNames?.base,
        )}
      >
        {!hideCloseButton && (
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 size-8 flex items-center justify-center rounded-full hover:bg-on-surface/10 transition-colors text-on-surface-variant"
          >
            <svg className="size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
        {children}
      </div>
    </div>
  );
};

export const ModalContent: FC<{ children?: ReactNode | ((onClose: () => void) => ReactNode) }> = ({
  children,
}) => <>{typeof children === "function" ? children(() => {}) : children}</>;

export const ModalHeader: FC<HTMLAttributes<HTMLDivElement>> = ({ className, ...props }) => (
  <div className={clsx("flex items-center px-6 pt-5 pb-2 text-lg font-semibold text-on-surface", className)} {...props} />
);

export const ModalBody: FC<HTMLAttributes<HTMLDivElement> & { as?: any }> = ({
  className,
  as: Component = "div",
  ...props
}) => (
  <Component className={clsx("px-6 py-3 text-on-surface", className)} {...props} />
);

export const ModalFooter: FC<HTMLAttributes<HTMLDivElement>> = ({ className, ...props }) => (
  <div className={clsx("flex items-center justify-end gap-2 px-6 pt-2 pb-5", className)} {...props} />
);

// ─── Dropdown ──────────────────────────────────────────────────────────────────

const DropdownContext = createContext<{
  isOpen: boolean;
  setIsOpen: (v: boolean) => void;
}>({ isOpen: false, setIsOpen: () => {} });

export interface DropdownProps {
  children: ReactNode;
  classNames?: { content?: string };
}

export const Dropdown: FC<DropdownProps> = ({ children, classNames: _classNames }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: globalThis.MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isOpen]);

  return (
    <DropdownContext.Provider value={{ isOpen, setIsOpen }}>
      <div ref={ref} className="relative inline-block">
        {children}
      </div>
    </DropdownContext.Provider>
  );
};

export const DropdownTrigger: FC<{ children: ReactNode }> = ({ children }) => {
  const { setIsOpen, isOpen } = useContext(DropdownContext);
  return (
    <div onClick={() => setIsOpen(!isOpen)} className="contents">
      {children}
    </div>
  );
};

export interface DropdownMenuProps {
  children: ReactNode;
  "aria-label"?: string;
  onAction?: (key: string) => void;
  classNames?: { base?: string };
  itemClasses?: {
    base?: string;
    title?: string;
    startContent?: string;
    endContent?: string;
  };
}

export const DropdownMenu: FC<DropdownMenuProps> = ({
  children,
  "aria-label": ariaLabel,
  onAction,
  classNames,
}) => {
  const { isOpen, setIsOpen } = useContext(DropdownContext);
  if (!isOpen) return null;

  return (
    <div
      role="menu"
      aria-label={ariaLabel}
      className={clsx(
        "absolute right-0 top-full mt-2 z-50 min-w-40 bg-surface-container-high border border-outline-variant/30 rounded-2xl shadow-2xl py-1 overflow-hidden",
        classNames?.base,
      )}
    >
      {children}
    </div>
  );
};

export interface DropdownItemProps {
  key?: string;
  children?: ReactNode;
  className?: string;
  startContent?: ReactNode;
  endContent?: ReactNode;
  onPress?: () => void;
  onClick?: () => void;
  textValue?: string;
}

export const DropdownItem: FC<DropdownItemProps> = ({
  children,
  className,
  startContent,
  endContent,
  onPress,
  onClick,
}) => {
  const { setIsOpen } = useContext(DropdownContext);

  const handleClick = () => {
    onPress?.();
    onClick?.();
    setIsOpen(false);
  };

  return (
    <button
      type="button"
      role="menuitem"
      onClick={handleClick}
      className={clsx(
        "w-full flex items-center gap-3 px-4 py-2.5 text-left text-sm text-on-surface hover:bg-on-surface/10 transition-colors",
        className,
      )}
    >
      {startContent && <span className="text-on-surface-variant shrink-0">{startContent}</span>}
      <span className="flex-1 font-medium">{children}</span>
      {endContent && <span className="text-on-surface-variant shrink-0">{endContent}</span>}
    </button>
  );
};

// ─── Avatar ────────────────────────────────────────────────────────────────────

export interface AvatarProps {
  src?: string;
  size?: "sm" | "md" | "lg";
  showFallback?: boolean;
  as?: any;
  className?: string;
  [key: string]: any;
}

export const Avatar: FC<AvatarProps> = ({
  src,
  size = "md",
  showFallback: _showFallback,
  as: Component = "div",
  className,
  ...rest
}) => {
  const [failed, setFailed] = useState(false);
  const sizeClass = size === "sm" ? "size-8" : size === "lg" ? "size-12" : "size-10";

  return (
    <Component
      className={clsx(
        "rounded-full overflow-hidden bg-secondary-container flex items-center justify-center shrink-0",
        sizeClass,
        className,
      )}
      {...rest}
    >
      {src && !failed ? (
        <img
          src={src}
          alt="avatar"
          className="size-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <svg className="size-1/2 text-on-secondary-container" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
        </svg>
      )}
    </Component>
  );
};

// ─── Popover ───────────────────────────────────────────────────────────────────

export interface PopoverProps {
  children: ReactNode;
  placement?: "bottom" | "bottom-start" | "bottom-end" | "top" | "left-start";
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  triggerScaleOnOpen?: boolean;
  offset?: number;
  classNames?: { base?: string; content?: string };
  triggerRef?: React.RefObject<HTMLElement>;
}

const PopoverContext = createContext<{
  isOpen: boolean;
  setIsOpen: (v: boolean) => void;
}>({ isOpen: false, setIsOpen: () => {} });

export const Popover: FC<PopoverProps> = ({
  children,
  isOpen: controlledOpen,
  onOpenChange,
  classNames: _classNames,
  triggerRef: _triggerRef,
}) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : internalOpen;

  const setIsOpen = useCallback(
    (v: boolean) => {
      if (!isControlled) setInternalOpen(v);
      onOpenChange?.(v);
    },
    [isControlled, onOpenChange],
  );

  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClick = (e: globalThis.MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isOpen, setIsOpen]);

  return (
    <PopoverContext.Provider value={{ isOpen, setIsOpen }}>
      <div ref={ref} className="relative inline-flex">
        {children}
      </div>
    </PopoverContext.Provider>
  );
};

// FreeSoloPopover variant — renders content at fixed position anchored to triggerRef
export const FreeSoloPopover: FC<PopoverProps & { children?: ReactNode }> = ({
  children,
  isOpen,
  onOpenChange,
  classNames,
  triggerRef,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: globalThis.MouseEvent) => {
      if (
        ref.current &&
        !ref.current.contains(e.target as Node) &&
        triggerRef?.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        onOpenChange?.(false);
      }
    };
    if (isOpen) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isOpen, onOpenChange, triggerRef]);

  if (!isOpen) return null;

  return (
    <div
      ref={ref}
      className={clsx(
        "fixed top-16 right-4 z-50",
        "max-w-md max-h-[80vh] rounded-2xl bg-surface-container-high border border-outline-variant/30 shadow-2xl overflow-hidden",
        classNames?.content,
      )}
    >
      {children}
    </div>
  );
};

export const PopoverTrigger: FC<{ children: ReactNode }> = ({ children }) => {
  const { setIsOpen, isOpen } = useContext(PopoverContext);
  return (
    <div onClick={() => setIsOpen(!isOpen)} className="contents">
      {children}
    </div>
  );
};

export const PopoverContent: FC<{ children?: ReactNode; className?: string }> = ({
  children,
  className,
}) => {
  const { isOpen } = useContext(PopoverContext);
  if (!isOpen) return null;

  return (
    <div
      className={clsx(
        "absolute top-full left-0 mt-2 z-50 rounded-2xl bg-surface-container-high border border-outline-variant/30 shadow-2xl p-3",
        className,
      )}
    >
      {children}
    </div>
  );
};

// ─── Radio / RadioGroup ────────────────────────────────────────────────────────

const RadioGroupContext = createContext<{
  value: string;
  onChange: (v: string) => void;
}>({ value: "", onChange: () => {} });

export interface RadioGroupProps {
  value?: string;
  onValueChange?: (v: string) => void;
  children?: ReactNode;
  orientation?: "horizontal" | "vertical";
  classNames?: { wrapper?: string; label?: string };
  "aria-label"?: string;
  name?: string;
  onChange?: any;
}

export const RadioGroup: FC<RadioGroupProps> = ({
  value = "",
  onValueChange,
  onChange,
  children,
  orientation = "vertical",
  classNames,
}) => {
  const handleChange = (v: string) => {
    onValueChange?.(v);
    onChange?.({ target: { value: v } });
  };

  return (
    <RadioGroupContext.Provider value={{ value, onChange: handleChange }}>
      <div
        className={clsx(
          "flex gap-3",
          orientation === "horizontal" ? "flex-row flex-wrap" : "flex-col",
          classNames?.wrapper,
        )}
      >
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
};

export interface RadioProps {
  value: string;
  children?: ReactNode;
  classNames?: { label?: string; wrapper?: string };
}

export const Radio: FC<RadioProps> = ({ value, children, classNames }) => {
  const ctx = useContext(RadioGroupContext);
  const isSelected = ctx.value === value;

  return (
    <label className={clsx("inline-flex items-center gap-2 cursor-pointer", classNames?.wrapper)}>
      <input
        type="radio"
        checked={isSelected}
        onChange={() => ctx.onChange(value)}
        className="sr-only"
      />
      <div
        className={clsx(
          "size-4 rounded-full border-2 flex items-center justify-center transition-colors",
          isSelected ? "border-primary" : "border-outline",
        )}
      >
        {isSelected && <div className="size-2 rounded-full bg-primary" />}
      </div>
      <span className={clsx("text-sm text-on-surface", classNames?.label)}>{children}</span>
    </label>
  );
};

// ─── Checkbox / CheckboxGroup ──────────────────────────────────────────────────

const CheckboxGroupContext = createContext<{
  value: string[];
  onChange: (v: string[]) => void;
}>({ value: [], onChange: () => {} });

export interface CheckboxGroupProps {
  value?: string[];
  onChange?: (v: string[]) => void;
  children?: ReactNode;
  orientation?: "horizontal" | "vertical";
  classNames?: { wrapper?: string };
  name?: string;
}

export const CheckboxGroup: FC<CheckboxGroupProps> = ({
  value = [],
  onChange,
  children,
  orientation = "vertical",
  classNames,
}) => {
  return (
    <CheckboxGroupContext.Provider value={{ value, onChange: onChange ?? (() => {}) }}>
      <div
        className={clsx(
          "flex gap-2",
          orientation === "horizontal" ? "flex-row flex-wrap" : "flex-col",
          classNames?.wrapper,
        )}
      >
        {children}
      </div>
    </CheckboxGroupContext.Provider>
  );
};

export interface CheckboxProps {
  value?: string;
  isSelected?: boolean;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  children?: ReactNode;
  className?: string;
  name?: string;
}

export const Checkbox: FC<CheckboxProps> = ({
  value,
  isSelected: controlledSelected,
  onChange,
  children,
  className,
  name,
}) => {
  const ctx = useContext(CheckboxGroupContext);
  const inGroup = ctx.value !== undefined && value !== undefined;
  const isSelected = inGroup ? ctx.value.includes(value!) : controlledSelected ?? false;

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (inGroup && value) {
      const next = e.target.checked
        ? [...ctx.value, value]
        : ctx.value.filter((v) => v !== value);
      ctx.onChange(next);
    }
    onChange?.(e);
  };

  return (
    <label className={clsx("inline-flex items-center gap-2 cursor-pointer", className)}>
      <input
        type="checkbox"
        checked={isSelected}
        onChange={handleChange}
        value={value}
        name={name}
        className="sr-only"
      />
      <div
        className={clsx(
          "size-4 rounded border-2 flex items-center justify-center transition-colors",
          isSelected ? "border-primary bg-primary" : "border-outline bg-transparent",
        )}
      >
        {isSelected && (
          <svg className="size-3 text-on-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        )}
      </div>
      <span className="text-sm text-on-surface">{children}</span>
    </label>
  );
};

// ─── Select ────────────────────────────────────────────────────────────────────

export interface SelectItemProps {
  key?: string;
  value?: string;
  children?: ReactNode;
}

export const SelectItem: FC<SelectItemProps> = ({ children }) => <>{children}</>;

export interface SelectProps {
  "aria-label"?: string;
  size?: "sm" | "md" | "lg";
  variant?: "flat" | "bordered";
  isInvalid?: boolean;
  errorMessage?: string;
  defaultSelectedKeys?: string[];
  items?: { value: any; label: string }[];
  onSelectionChange?: (keys: Set<string>) => void;
  isDisabled?: boolean;
  children?: (item: any) => ReactNode;
  classNames?: {
    trigger?: string;
    popoverContent?: string;
    listbox?: string;
  };
  listboxProps?: { itemClasses?: { base?: string; title?: string } };
  scrollShadowProps?: any;
}

export const Select: FC<SelectProps> = ({
  "aria-label": ariaLabel,
  size = "md",
  isInvalid,
  errorMessage,
  defaultSelectedKeys,
  items = [],
  onSelectionChange,
  isDisabled,
  classNames,
  listboxProps,
}) => {
  const [selected, setSelected] = useState<string>(defaultSelectedKeys?.[0] ?? "");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handle = (e: globalThis.MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    if (open) document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, [open]);

  const selectedItem = items.find((i) => String(i.value) === selected);

  const handleSelect = (value: string) => {
    setSelected(value);
    onSelectionChange?.(new Set([value]));
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        disabled={isDisabled}
        onClick={() => setOpen(!open)}
        aria-label={ariaLabel}
        className={clsx(
          "w-full flex items-center justify-between gap-2 rounded-xl px-3 transition-colors",
          size === "sm" ? "h-8 text-sm" : size === "lg" ? "h-14 text-base" : "h-10 text-sm",
          "bg-surface-container hover:bg-surface-container-high border-none",
          isInvalid && "border border-error",
          isDisabled && "opacity-50 pointer-events-none",
          classNames?.trigger,
        )}
      >
        <span className="text-on-surface">{selectedItem?.label ?? "Select..."}</span>
        <svg className={clsx("size-4 text-on-surface-variant transition-transform", open && "rotate-180")} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div
          className={clsx(
            "absolute left-0 top-full mt-1 z-50 w-full rounded-[24px] bg-surface-container-high border border-outline-variant/30 shadow-2xl py-1 overflow-hidden",
            classNames?.popoverContent,
          )}
        >
          {items.map((item) => (
            <button
              key={String(item.value)}
              type="button"
              onClick={() => handleSelect(String(item.value))}
              className={clsx(
                "w-full text-left px-4 py-2.5 text-sm font-medium text-on-surface hover:bg-on-surface/10 transition-colors",
                listboxProps?.itemClasses?.base,
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
      {isInvalid && errorMessage && <p className="text-xs text-error px-1 mt-1">{errorMessage}</p>}
    </div>
  );
};

// ─── Divider ───────────────────────────────────────────────────────────────────

export interface DividerProps {
  orientation?: "horizontal" | "vertical";
  className?: string;
}

export const Divider: FC<DividerProps> = ({ orientation = "horizontal", className }) => (
  <div
    className={clsx(
      "bg-outline-variant/30",
      orientation === "vertical" ? "w-px self-stretch" : "h-px w-full",
      className,
    )}
  />
);

// ─── Chip ──────────────────────────────────────────────────────────────────────

export interface ChipProps {
  children?: ReactNode;
  variant?: "bordered" | "filled" | "flat";
  startContent?: ReactNode;
  classNames?: { base?: string; content?: string };
  [key: string]: any;
}

export const Chip: FC<ChipProps> = ({
  children,
  variant = "flat",
  startContent,
  classNames,
  ...rest
}) => (
  <div
    className={clsx(
      "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium",
      variant === "bordered" ? "border border-outline" : "bg-surface-container-high",
      classNames?.base,
    )}
    {...rest}
  >
    {startContent}
    <span className={classNames?.content}>{children}</span>
  </div>
);

// ─── Listbox / ListboxItem ─────────────────────────────────────────────────────

export interface ListboxProps {
  children?: ReactNode;
  "aria-label"?: string;
  items?: any[];
  className?: string;
  onAction?: (key: string) => void;
  isVirtualized?: boolean;
}

export const Listbox: FC<ListboxProps> = ({
  children,
  "aria-label": ariaLabel,
  className,
}) => (
  <ul role="listbox" aria-label={ariaLabel} className={clsx("flex flex-col", className)}>
    {children}
  </ul>
);

export interface ListboxItemProps {
  key?: string;
  children?: ReactNode;
  className?: string;
  textValue?: string;
  hideSelectedIcon?: boolean;
  onClick?: () => void;
}

export const ListboxItem: FC<ListboxItemProps> = ({
  children,
  className,
  onClick,
}) => (
  <li
    role="option"
    onClick={onClick}
    aria-selected={false}
    className={clsx(
      "rounded-xl hover:bg-on-surface/10 px-4 py-2.5 transition-colors cursor-pointer",
      className,
    )}
  >
    {children}
  </li>
);

// ─── Slider ────────────────────────────────────────────────────────────────────

export interface SliderProps {
  value?: number | number[];
  minValue?: number;
  maxValue?: number;
  step?: number;
  size?: "sm" | "md" | "lg";
  onChange?: (value: number | number[]) => void;
  onChangeEnd?: (value: number | number[]) => void;
  "aria-label"?: string;
  disableThumbScale?: boolean;
  classNames?: { base?: string; thumb?: string; track?: string };
}

export const Slider = forwardRef<HTMLDivElement, SliderProps>(
  ({
    value = 0,
    minValue = 0,
    maxValue = 100,
    step = 1,
    onChange,
    onChangeEnd,
    "aria-label": ariaLabel,
    classNames,
  }, ref) => {
    const numValue = Array.isArray(value) ? value[0] : value;
    const percentage = ((numValue - minValue) / (maxValue - minValue)) * 100;

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      const v = Number(e.target.value);
      onChange?.(v);
    };

    const handleChangeEnd = (e: ChangeEvent<HTMLInputElement>) => {
      const v = Number(e.target.value);
      onChangeEnd?.(v);
    };

    return (
      <div ref={ref} className={clsx("relative w-full", classNames?.base)}>
        <div className="relative h-2 rounded-full bg-secondary-container/40">
          <div
            className="absolute left-0 top-0 h-full rounded-full bg-primary"
            style={{ width: `${percentage}%` }}
          />
        </div>
        <input
          type="range"
          min={minValue}
          max={maxValue}
          step={step}
          value={numValue}
          aria-label={ariaLabel}
          onChange={handleChange}
          onMouseUp={handleChangeEnd}
          onTouchEnd={handleChangeEnd}
          className="absolute inset-0 w-full opacity-0 cursor-pointer h-2"
        />
      </div>
    );
  },
);
Slider.displayName = "Slider";

// ─── VisuallyHidden ────────────────────────────────────────────────────────────

export const VisuallyHidden: FC<{ children: ReactNode }> = ({ children }) => (
  <span className="sr-only">{children}</span>
);

// ─── useCheckbox hook (for FilterChip compatibility) ──────────────────────────

export function useCheckbox(props: {
  value?: string;
  children?: ReactNode;
  isSelected?: boolean;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
}) {
  const ctx = useContext(CheckboxGroupContext);
  const { value, children, onChange } = props;
  const inGroup = value !== undefined;
  const isSelected = inGroup ? ctx.value.includes(value!) : props.isSelected ?? false;

  const getInputProps = () => ({
    type: "checkbox" as const,
    checked: isSelected,
    onChange: (e: ChangeEvent<HTMLInputElement>) => {
      if (inGroup && value) {
        const next = e.target.checked
          ? [...ctx.value, value]
          : ctx.value.filter((v) => v !== value);
        ctx.onChange(next);
      }
      onChange?.(e);
    },
    value,
  });

  const getBaseProps = () => ({ className: "cursor-pointer" });
  const getLabelProps = () => ({});

  return { children, isSelected, getBaseProps, getLabelProps, getInputProps };
}

// ─── tv (tailwind variants stub) ──────────────────────────────────────────────

export function tv(config: {
  slots: Record<string, string>;
  variants?: Record<string, Record<string, Record<string, string>>>;
}) {
  return (variantValues: Record<string, any> = {}) => {
    const result: Record<string, () => string> = {};
    for (const [slot, base] of Object.entries(config.slots)) {
      result[slot] = () => {
        let classes = base;
        if (config.variants) {
          for (const [variantKey, variantMap] of Object.entries(config.variants)) {
            const selectedVariant = variantValues[variantKey];
            if (selectedVariant !== undefined && variantMap[selectedVariant]?.[slot]) {
              classes = clsx(classes, variantMap[selectedVariant][slot]);
            }
          }
        }
        return classes;
      };
    }
    return result as Record<string, () => string>;
  };
}
