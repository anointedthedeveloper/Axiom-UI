import React, { useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import type { ModalProps } from "./types";

const FOCUSABLE_SELECTORS =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function useFocusTrap(ref: React.RefObject<HTMLElement>, active: boolean) {
  useEffect(() => {
    if (!active || !ref.current) return;
    const container = ref.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;

    const getFocusable = () => Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTORS));

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const focusable = getFocusable();
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    const firstFocusable = getFocusable()[0];
    firstFocusable?.focus();
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [active, ref]);
}

const MODAL_SIZES: Record<string, string> = {
  sm: "400px",
  md: "560px",
  lg: "720px",
  xl: "900px",
};

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = "md",
  closeOnOverlayClick = true,
  closeOnEscape = true,
}: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  useFocusTrap(dialogRef, open);

  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (closeOnEscape && e.key === "Escape") onClose();
    },
    [closeOnEscape, onClose]
  );

  useEffect(() => {
    if (!open) return;
    document.addEventListener("keydown", handleEscape);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = overflow;
    };
  }, [open, handleEscape]);

  if (!open) return null;

  const overlayStyle: React.CSSProperties = {
    position: "fixed",
    inset: 0,
    backgroundColor: "var(--ax-color-overlay)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    padding: "16px",
    backdropFilter: "blur(2px)",
  };

  const dialogStyle: React.CSSProperties = {
    backgroundColor: "var(--ax-color-bg)",
    borderRadius: "var(--ax-radius-lg)",
    boxShadow: "var(--ax-shadow-lg)",
    width: "100%",
    maxWidth: MODAL_SIZES[size],
    maxHeight: "90vh",
    display: "flex",
    flexDirection: "column",
    fontFamily: "var(--ax-font-sans)",
    border: "1px solid var(--ax-color-border)",
    position: "relative",
  };

  const headerStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    padding: "20px 24px 0",
    gap: "16px",
  };

  const titleStyle: React.CSSProperties = {
    fontSize: "18px",
    fontWeight: 600,
    color: "var(--ax-color-text)",
    lineHeight: 1.4,
    margin: 0,
  };

  const descriptionStyle: React.CSSProperties = {
    fontSize: "14px",
    color: "var(--ax-color-text-muted)",
    marginTop: "4px",
    lineHeight: 1.5,
  };

  const bodyStyle: React.CSSProperties = {
    padding: "16px 24px",
    overflowY: "auto",
    flex: 1,
  };

  const footerStyle: React.CSSProperties = {
    padding: "0 24px 20px",
    display: "flex",
    justifyContent: "flex-end",
    gap: "8px",
    marginTop: "4px",
  };

  const closeButtonStyle: React.CSSProperties = {
    background: "none",
    border: "none",
    padding: "4px",
    cursor: "pointer",
    color: "var(--ax-color-text-muted)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "var(--ax-radius-sm)",
    transition: "color var(--ax-transition-fast), background-color var(--ax-transition-fast)",
    flexShrink: 0,
  };

  const titleId = "ax-modal-title";
  const descriptionId = "ax-modal-description";

  return createPortal(
    <div
      style={overlayStyle}
      onClick={closeOnOverlayClick ? onClose : undefined}
      data-ax-overlay
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={description ? descriptionId : undefined}
        style={dialogStyle}
        onClick={(e) => e.stopPropagation()}
      >
        {(title || description) && (
          <div style={headerStyle}>
            <div>
              {title && (
                <h2 id={titleId} style={titleStyle}>
                  {title}
                </h2>
              )}
              {description && (
                <p id={descriptionId} style={descriptionStyle}>
                  {description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              style={closeButtonStyle}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "var(--ax-color-text)";
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = "var(--ax-color-bg-muted)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.color = "var(--ax-color-text-muted)";
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = "transparent";
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}
        {children && <div style={bodyStyle}>{children}</div>}
        {footer && <div style={footerStyle}>{footer}</div>}
      </div>
    </div>,
    document.body
  );
}

Modal.displayName = "Modal";
