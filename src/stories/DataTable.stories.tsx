import type { Meta, StoryObj } from "@storybook/react";
import { DataTable } from "../components/DataTable";
import type { ColumnDef } from "../components/DataTable";

const meta: Meta<typeof DataTable> = {
  title: "Components/DataTable",
  component: DataTable,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof DataTable>;

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: "active" | "inactive";
  joined: string;
}

const USERS: User[] = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  name: ["Alice Chen", "Bob Martin", "Clara West", "David Kim", "Eva Torres"][i % 5]!,
  email: `user${i + 1}@axiomui.dev`,
  role: ["Admin", "Editor", "Viewer"][i % 3]!,
  status: i % 4 === 0 ? "inactive" : "active",
  joined: `2024-${String((i % 12) + 1).padStart(2, "0")}-01`,
}));

const columns: ColumnDef<User>[] = [
  { key: "id", header: "ID", sortable: true, width: "60px" },
  { key: "name", header: "Name", sortable: true },
  { key: "email", header: "Email", sortable: true },
  { key: "role", header: "Role", sortable: true },
  {
    key: "status",
    header: "Status",
    sortable: true,
    render: (val) => (
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          fontSize: "12px",
          fontWeight: 500,
          padding: "2px 8px",
          borderRadius: "9999px",
          backgroundColor: val === "active" ? "rgba(22,163,74,0.1)" : "rgba(107,114,128,0.1)",
          color: val === "active" ? "var(--ax-color-success)" : "var(--ax-color-text-muted)",
        }}
      >
        {String(val)}
      </span>
    ),
  },
  { key: "joined", header: "Joined", sortable: true },
];

export const Default: Story = {
  render: () => <DataTable data={USERS} columns={columns} pageSize={8} rowKey="id" />,
};

export const Loading: Story = {
  render: () => <DataTable data={[]} columns={columns} loading />,
};

export const Empty: Story = {
  render: () => (
    <DataTable
      data={[]}
      columns={columns}
      emptyMessage="No users found. Try adjusting your filters."
    />
  ),
};
