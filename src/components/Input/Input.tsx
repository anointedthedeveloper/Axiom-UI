import React, { forwardRef, useId } from "react";
import type { InputProps } from "./types";

const SIZE_HEIGHT: Record<string, string> = {
  sm: "32px",
  md: "40px",
  lg: "48px",
};

const SIZE_FONT: Record<string, string> = {
  sm: "13px",
  md: "14px",
  lg: "16px",
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      hint,
      leftElement,
      rightElement,
      size = "md",
      fullWidth = false,
      id: idProp,
      disabled,
      style,
      ...rest
    },
    ref
  ) => {
    const generatedId = useId();
    const id = idProp ?? generatedId;
    const errorId = `${id}-error`;
    const hintId = `${id}-hint`;

    const wrapperStyle: React.CSSProperties = {
      display: "inline-flex",
      flexDirection: "column",
      gap: "4px",
      fontFamily: "var(--ax-font-sans)",
      ...(fullWidth ? { width: "100%" } : {}),
    };

    const labelStyle: React.CSSProperties = {
      fontSize: "13px",
      fontWeight: 500,
      color: "var(--ax-color-text)",
      lineHeight: 1.4,
    };

    const inputWrapperStyle: React.CSSProperties = {
      position: "relative",
      display: "flex",
      alignItems: "center",
      height: SIZE_HEIGHT[size],
      backgroundColor: "var(--ax-color-bg)",
      border: `1px solid ${error ? "var(--ax-color-danger)" : "var(--ax-color-border)"}`,
      borderRadius: "var(--ax-radius-md)",
      transition: "border-color var(--ax-transition-base), box-shadow var(--ax-transition-base)",
      ...(disabled ? { opacity: 0.5, cursor: "not-allowed" } : {}),
    };

    const inputStyle: React.CSSProperties = {
      flex: 1,
      height: "100%",
      border: "none",
      outline: "none",
      background: "transparent",
      fontSize: SIZE_FONT[size],
      color: "var(--ax-color-text)",
      fontFamily: "var(--ax-font-sans)",
      paddingLeft: leftElement ? "36px" : "12px",
      paddingRight: rightElement ? "36px" : "12px",
      cursor: disabled ? "not-allowed" : "text",
    };

    const adornmentStyle: React.CSSProperties = {
      position: "absolute",
      display: "flex",
      alignItems: "center",
      color: "var(--ax-color-text-muted)",
      pointerEvents: "none",
    };

    const messageStyle: React.CSSProperties = {
      fontSize: "12px",
      lineHeight: 1.4,
    };

    const describedBy = [error ? errorId : null, hint ? hintId : null]
      .filter(Boolean)
      .join(" ") || undefined;

    return (
      <div style={wrapperStyle}>
        {label && (
          <label htmlFor={id} style={labelStyle}>
            {label}
          </label>
        )}
        <div
          style={inputWrapperStyle}
          onFocus={(e) => {
            (e.currentTarget as HTMLDivElement).style.borderColor = error
              ? "var(--ax-color-danger)"
              : "var(--ax-color-primary)";
            (e.currentTarget as HTMLDivElement).style.boxShadow = error
              ? "0 0 0 3px rgba(220,38,38,0.15)"
              : "0 0 0 3px rgba(37,99,235,0.15)";
          }}
          onBlur={(e) => {
            (e.currentTarget as HTMLDivElement).style.borderColor = error
              ? "var(--ax-color-danger)"
              : "var(--ax-color-border)";
            (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
          }}
        >
          {leftElement && (
            <span style={{ ...adornmentStyle, left: "10px" }}>{leftElement}</span>
          )}
          <input
            ref={ref}
            id={id}
            disabled={disabled}
            aria-invalid={!!error}
            aria-describedby={describedBy}
            style={{ ...inputStyle, ...style }}
            {...rest}
          />
          {rightElement && (
            <span style={{ ...adornmentStyle, right: "10px" }}>{rightElement}</span>
          )}
        </div>
        {error && (
          <span id={errorId} role="alert" style={{ ...messageStyle, color: "var(--ax-color-danger)" }}>
            {error}
          </span>
        )}
        {hint && !error && (
          <span id={hintId} style={{ ...messageStyle, color: "var(--ax-color-text-muted)" }}>
            {hint}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
