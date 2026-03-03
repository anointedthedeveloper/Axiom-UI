import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Modal } from "../components/Modal";
import { Button } from "../components/Button";

const meta: Meta<typeof Modal> = {
  title: "Components/Modal",
  component: Modal,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Modal>;

export const Default: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open Modal</Button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title="Confirm Action"
          description="Are you sure you want to proceed? This action cannot be undone."
          footer={
            <>
              <Button variant="secondary" onClick={() => setOpen(false)}>Cancel</Button>
              <Button variant="danger" onClick={() => setOpen(false)}>Delete</Button>
            </>
          }
        >
          <p style={{ color: "var(--ax-color-text-muted)", fontSize: "14px", margin: 0 }}>
            This will permanently remove all associated data including files, comments, and history.
          </p>
        </Modal>
      </>
    );
  },
};

export const Small: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open Small</Button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title="Quick Note"
          size="sm"
          footer={<Button onClick={() => setOpen(false)}>Got it</Button>}
        >
          <p style={{ color: "var(--ax-color-text-muted)", fontSize: "14px", margin: 0 }}>
            This is a compact modal for brief confirmations and notices.
          </p>
        </Modal>
      </>
    );
  },
};

export const Large: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open Large</Button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title="Terms of Service"
          size="lg"
          footer={
            <>
              <Button variant="secondary" onClick={() => setOpen(false)}>Decline</Button>
              <Button onClick={() => setOpen(false)}>Accept</Button>
            </>
          }
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <p key={i} style={{ color: "var(--ax-color-text-muted)", fontSize: "14px", lineHeight: 1.6 }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt
              ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
            </p>
          ))}
        </Modal>
      </>
    );
  },
};
