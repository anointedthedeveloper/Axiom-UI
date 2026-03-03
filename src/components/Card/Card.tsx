import React, { forwardRef } from "react";
import type { CardProps, CardHeaderProps, CardContentProps, CardFooterProps } from "./types";

const PADDING_MAP = {
  none: "0",
  sm: "12px",
  md: "20px",
  lg: "28px",
};

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ children, variant = "elevated", padding = "md", style, ...rest }, ref) => {
    const cardStyle: React.CSSProperties = {
      backgroundColor: variant === "filled" ? "var(--ax-color-bg-subtle)" : "var(--ax-color-bg)",
      border: `1px solid ${variant === "outlined" ? "var(--ax-color-border-strong)" : "var(--ax-color-border)"}`,
      borderRadius: "var(--ax-radius-lg)",
      boxShadow: variant === "elevated" ? "var(--ax-shadow-sm)" : "none",
      fontFamily: "var(--ax-font-sans)",
      overflow: "hidden",
      padding: padding !== "none" ? PADDING_MAP[padding] : undefined,
      ...style,
    };

    return (
      <div ref={ref} style={cardStyle} {...rest}>
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ children, action, style, ...rest }, ref) => (
    <div
      ref={ref}
      style={{
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: "16px",
        padding: "20px 20px 0",
        ...style,
      }}
      {...rest}
    >
      <div style={{ flex: 1 }}>{children}</div>
      {action && <div style={{ flexShrink: 0 }}>{action}</div>}
    </div>
  )
);

CardHeader.displayName = "CardHeader";

export const CardContent = forwardRef<HTMLDivElement, CardContentProps>(
  ({ children, style, ...rest }, ref) => (
    <div
      ref={ref}
      style={{ padding: "16px 20px", ...style }}
      {...rest}
    >
      {children}
    </div>
  )
);

CardContent.displayName = "CardContent";

export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ children, justify = "end", style, ...rest }, ref) => {
    const justifyMap = {
      start: "flex-start",
      end: "flex-end",
      between: "space-between",
      center: "center",
    };

    return (
      <div
        ref={ref}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: justifyMap[justify],
          gap: "8px",
          padding: "0 20px 20px",
          borderTop: "1px solid var(--ax-color-border)",
          marginTop: "4px",
          paddingTop: "16px",
          ...style,
        }}
        {...rest}
      >
        {children}
      </div>
    );
  }
);

CardFooter.displayName = "CardFooter";
