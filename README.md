## Aventisia Frontend Assignment — Knowledge Base UI

This project replicates the provided **Knowledge Base** UI screens using **React** + **Tailwind CSS**:

- **Screen 1**: Knowledge Base home/dashboard layout (header, sidebar, cards, footer pagination)
- **Screen 2**: Right-side **Create New Knowledge Base** modal opened via **Create New** button

### Tech Stack

- **React** (functional components + hooks)
- **Vite** (dev server + build)
- **Tailwind CSS**

### Requirements Covered

- **Primary/Secondary colors**: `#4F46E5` and `#1E1B4B` (see `tailwind.config.js`)
- **Component-based architecture**:
  - Layout: `src/components/layout/*`
  - Cards: `src/components/cards/*`
  - Modal: `src/components/modal/*`
  - Reusable UI: `src/components/common/*`
  - Static data: `src/data/*`
- **Interaction**:
  - Only **Create New** button is interactive (opens modal)
  - Sidebar/menu items are **static** (non-clickable)
  - Modal closes via **backdrop** click or **X** button

### Screenshots

**Screen 1 — Knowledge Base**

![Knowledge Base](screenshots/knowledge-base.png)

**Screen 2 — Create New modal**

![Create New modal](screenshots/create-modal.png)

### Getting Started

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

### Notes

- This is a UI-only implementation (no backend/API integration).
- UI content (cards/sidebar items) is static and driven by data in `src/data/`.

 
