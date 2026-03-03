# Axiom UI

> Foundational UI primitives for modern React.

[![npm version](https://img.shields.io/npm/v/axiom-ui)](https://www.npmjs.com/package/axiom-ui)
[![license](https://img.shields.io/npm/l/axiom-ui)](./LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-first-blue)](https://www.typescriptlang.org/)

Axiom UI is a lightweight, accessible, TypeScript-first React component library. It provides production-ready primitives you can compose, extend, and ship — without fighting an opinionated framework.

---

## Features

- **React 18** — built for concurrent features and modern patterns
- **TypeScript-first** — every prop, variant, and hook is fully typed
- **Accessible** — ARIA compliant, keyboard navigable, focus-managed
- **Zero styling framework** — CSS variables, no Tailwind, no Emotion
- **Tree-shakable** — import only what you use
- **~0 peer deps** — only `react` and `react-dom`

---

## Installation

```bash
npm install axiom-ui
# or
pnpm add axiom-ui
# or
yarn add axiom-ui
```

---

## Usage

### 1. Wrap your app with `ThemeProvider`

```tsx
import { ThemeProvider } from "axiom-ui";

export function App() {
  return (
    <ThemeProvider defaultMode="system">
      <YourApp />
    </ThemeProvider>
  );
}
```

### 2. Use components

```tsx
import { Button, Input, Modal, Card, CardContent, DataTable } from "axiom-ui";

function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Input label="Email" placeholder="you@example.com" />
      <Button onClick={() => setOpen(true)}>Open Modal</Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Confirm"
        footer={<Button onClick={() => setOpen(false)}>Done</Button>}
      >
        <p>Modal content here.</p>
      </Modal>
    </>
  );
}
```

---

## Components

### Button

```tsx
<Button variant="primary" size="md" loading={false}>
  Click me
</Button>
```

| Prop        | Type                                                 | Default     |
|-------------|------------------------------------------------------|-------------|
| `variant`   | `primary \| secondary \| outline \| danger \| ghost` | `primary`   |
| `size`      | `sm \| md \| lg`                                     | `md`        |
| `loading`   | `boolean`                                            | `false`     |
| `disabled`  | `boolean`                                            | `false`     |
| `fullWidth` | `boolean`                                            | `false`     |
| `leftIcon`  | `ReactNode`                                          | —           |
| `rightIcon` | `ReactNode`                                          | —           |

Supports `forwardRef` and all native `<button>` attributes.

---

### Input

```tsx
<Input
  label="Username"
  placeholder="Enter username"
  error="Already taken."
  hint="Only letters and numbers."
/>
```

| Prop           | Type                   | Default |
|----------------|------------------------|---------|
| `label`        | `string`               | —       |
| `error`        | `string`               | —       |
| `hint`         | `string`               | —       |
| `size`         | `sm \| md \| lg`       | `md`    |
| `leftElement`  | `ReactNode`            | —       |
| `rightElement` | `ReactNode`            | —       |
| `fullWidth`    | `boolean`              | `false` |

Supports `forwardRef` and all native `<input>` attributes.

---

### Modal

```tsx
<Modal
  open={isOpen}
  onClose={close}
  title="Confirm Delete"
  description="This is irreversible."
  size="md"
  footer={<>...</>}
>
  Content
</Modal>
```

| Prop                  | Type                        | Default |
|-----------------------|-----------------------------|---------|
| `open`                | `boolean`                   | —       |
| `onClose`             | `() => void`                | —       |
| `title`               | `ReactNode`                 | —       |
| `description`         | `ReactNode`                 | —       |
| `footer`              | `ReactNode`                 | —       |
| `size`                | `sm \| md \| lg \| xl`      | `md`    |
| `closeOnOverlayClick` | `boolean`                   | `true`  |
| `closeOnEscape`       | `boolean`                   | `true`  |

Renders via React Portal. Implements focus trap and scroll lock.

---

### Card

```tsx
<Card variant="elevated">
  <CardHeader action={<Button size="sm">Edit</Button>}>
    <h3>Title</h3>
  </CardHeader>
  <CardContent>Body content</CardContent>
  <CardFooter justify="between">
    <span>Meta</span>
    <Button>Action</Button>
  </CardFooter>
</Card>
```

---

### DataTable

```tsx
const columns: ColumnDef<User>[] = [
  { key: "name", header: "Name", sortable: true },
  { key: "email", header: "Email", sortable: true },
  {
    key: "status",
    header: "Status",
    render: (val) => <Badge>{String(val)}</Badge>,
  },
];

<DataTable data={users} columns={columns} pageSize={10} rowKey="id" />
```

Supports sorting, pagination, custom cell renderers, loading and empty states.

---

## Theming

Axiom uses CSS custom properties for theming. Wrap your app with `ThemeProvider` and customize by overriding variables on `:root`.

```css
:root {
  --ax-color-primary: #7c3aed;
  --ax-color-primary-hover: #6d28d9;
  --ax-radius-md: 6px;
}
```

### Color modes

```tsx
import { useTheme } from "axiom-ui";

function ThemeToggle() {
  const { colorMode, setColorMode } = useTheme();
  return (
    <button onClick={() => setColorMode(colorMode === "dark" ? "light" : "dark")}>
      Toggle theme
    </button>
  );
}
```

Supported modes: `"light"`, `"dark"`, `"system"`.

---

## Hooks

```tsx
import { useDisclosure, useMediaQuery } from "axiom-ui";

const { isOpen, open, close, toggle } = useDisclosure();
const isMobile = useMediaQuery("(max-width: 768px)");
```

---

## Accessibility Philosophy

Every Axiom component is built with accessibility as a first-class concern:

- Semantic HTML elements are used throughout
- ARIA roles, labels, and live regions are applied where native semantics fall short
- Keyboard navigation is fully supported
- Focus is managed correctly in overlay components (Modal)
- Color contrast meets WCAG 2.1 AA standards in both light and dark themes

---

## Bundle Size Philosophy

Axiom UI is intentionally lean. It has no mandatory CSS imports, no runtime CSS-in-JS, and no icon library bundled in. Each component is independently importable, ensuring consumers only pay for what they use.

---

## Roadmap

- [ ] Select / Combobox
- [ ] Tooltip / Popover
- [ ] Toast / Notification
- [ ] Tabs
- [ ] Checkbox / Radio / Switch
- [ ] Badge / Tag
- [ ] Skeleton loader
- [ ] Command palette (⌘K)

---

## Contributing

Contributions are welcome. Please open an issue before submitting a large PR.

```bash
git clone https://github.com/anointedthedeveloper/axiom-ui.git
cd axiom-ui
npm install
npm run dev         # Watch build
npm run storybook   # Component development
npm run test        # Run tests
```

---

## License

MIT © [Anointedthdeveloper](https://github.com/anointedthedeveloper)

---

> Created by **Anointedthdeveloper**
> GitHub: [https://github.com/anointedthedeveloper](https://github.com/anointedthedeveloper)
