import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Modal } from "../components/Modal";

describe("Modal", () => {
  it("does not render when closed", () => {
    render(<Modal open={false} onClose={vi.fn()} title="Test Modal" />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders when open", () => {
    render(<Modal open onClose={vi.fn()} title="Test Modal" />);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("renders title and description", () => {
    render(
      <Modal open onClose={vi.fn()} title="Hello" description="World">
        Content
      </Modal>
    );
    expect(screen.getByText("Hello")).toBeInTheDocument();
    expect(screen.getByText("World")).toBeInTheDocument();
    expect(screen.getByText("Content")).toBeInTheDocument();
  });

  it("calls onClose when close button is clicked", () => {
    const onClose = vi.fn();
    render(<Modal open onClose={onClose} title="Modal" />);
    fireEvent.click(screen.getByLabelText(/close dialog/i));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("calls onClose when Escape key is pressed", () => {
    const onClose = vi.fn();
    render(<Modal open onClose={onClose} title="Modal" />);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("does not call onClose on Escape when closeOnEscape is false", () => {
    const onClose = vi.fn();
    render(<Modal open onClose={onClose} title="Modal" closeOnEscape={false} />);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).not.toHaveBeenCalled();
  });

  it("has correct ARIA attributes", () => {
    render(<Modal open onClose={vi.fn()} title="Accessible Modal" />);
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveAttribute("aria-labelledby");
  });

  it("renders footer when provided", () => {
    render(
      <Modal open onClose={vi.fn()} footer={<button>OK</button>}>
        Body
      </Modal>
    );
    expect(screen.getByRole("button", { name: /ok/i })).toBeInTheDocument();
  });
});
