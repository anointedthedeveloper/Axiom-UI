import React, { forwardRef } from "react";
import type { ButtonProps } from "./types";

const BASE_STYLES: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
  border: "1px solid transparent",
  fontFamily: "var(--ax-font-sans)",
  fontWeight: 500,
  cursor: "pointer",
  transition: "background-color var(--ax-transition-base), border-color var(--ax-transition-base), color var(--ax-transition-base), opacity var(--ax-transition-base)",
  outline: "none",
  position: "relative",
  whiteSpace: "nowrap",
  userSelect: "none",
  borderRadius: "var(--ax-radius-md)",
  textDecoration: "none",
};

const VARIANT_STYLES: Record<string, React.CSSProperties> = {
  primary: {
    backgroundColor: "var(--ax-color-primary)",
    color: "var(--ax-color-primary-fg)",
    borderColor: "transparent",
  },
  secondary: {
    backgroundColor: "var(--ax-color-secondary)",
    color: "var(--ax-color-secondary-fg)",
    borderColor: "var(--ax-color-border)",
  },
  outline: {
    backgroundColor: "transparent",
    color: "var(--ax-color-primary)",
    borderColor: "var(--ax-color-primary)",
  },
  danger: {
    backgroundColor: "var(--ax-color-danger)",
    color: "var(--ax-color-danger-fg)",
    borderColor: "transparent",
  },
  ghost: {
    backgroundColor: "transparent",
    color: "var(--ax-color-text)",
    borderColor: "transparent",
  },
};

const SIZE_STYLES: Record<string, React.CSSProperties> = {
  sm: { height: "32px", padding: "0 12px", fontSize: "13px" },
  md: { height: "40px", padding: "0 16px", fontSize: "14px" },
  lg: { height: "48px", padding: "0 24px", fontSize: "16px" },
};

const Spinner = () => (
  <svg
    aria-hidden="true"
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    style={{
      animation: "ax-spin 0.75s linear infinite",
    }}
  >
    <style>{`@keyframes ax-spin { to { transform: rotate(360deg); } }`}</style>
    <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeOpacity={0.25} />
    <path d="M12 3a9 9 0 019 9" />
  </svg>
);

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      disabled,
      children,
      style,
      onMouseEnter,
      onMouseLeave,
      ...rest
    },
    ref
  ) => {
    const [hovered, setHovered] = React.useState(false);

    const isDisabled = disabled || loading;

    const hoverStyle: React.CSSProperties = hovered && !isDisabled
      ? variant === "primary"
        ? { backgroundColor: "var(--ax-color-primary-hover)" }
        : variant === "danger"
        ? { backgroundColor: "var(--ax-color-danger-hover)" }
        : variant === "secondary"
        ? { backgroundColor: "var(--ax-color-secondary-hover)" }
        : variant === "outline"
        ? { backgroundColor: "var(--ax-color-primary)", color: "var(--ax-color-primary-fg)" }
        : { backgroundColor: "var(--ax-color-bg-muted)" }
      : {};

    const computedStyle: React.CSSProperties = {
      ...BASE_STYLES,
      ...VARIANT_STYLES[variant],
      ...SIZE_STYLES[size],
      ...(fullWidth ? { width: "100%" } : {}),
      ...(isDisabled ? { opacity: 0.5, cursor: "not-allowed", pointerEvents: "none" } : {}),
      ...hoverStyle,
      ...style,
    };

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        aria-disabled={isDisabled}
        aria-busy={loading}
        style={computedStyle}
        onMouseEnter={(e) => { setHovered(true); onMouseEnter?.(e); }}
        onMouseLeave={(e) => { setHovered(false); onMouseLeave?.(e); }}
        {...rest}
      >
        {loading ? <Spinner /> : leftIcon}
        {children}
        {!loading && rightIcon}
      </button>
    );
  }
);

Button.displayName = "Button";
