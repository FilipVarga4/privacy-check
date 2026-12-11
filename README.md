# PrivacyCheck — Digital Privacy & Security Audit

PrivacyCheck is a client-side web application for auditing personal digital privacy and security practices. Users can evaluate their posture across core security categories, inspect remediation guides and open-source tools, create and edit custom audit tasks, export or import backups as JSON, and persist progress automatically in `localStorage`.

## Features

- **Dashboard (`/`)**: Displays the overall weighted Security Score, category-level completion breakdown, prioritized incomplete recommendations, a progress reset control, and local JSON backup export/import.
- **Audit Checklist (`/audit`)**: Searchable, filterable, and sortable list of 16 built-in privacy and security tasks across four categories (**Accounts**, **Network**, **Devices**, **Backups**) with instant completion toggles.
- **Task Detail (`/audit/:id`)**: Detailed view explaining the underlying security risk, step-by-step instructions, recommended open-source or privacy-focused tools, and completion status.
- **Add & Edit Custom Tasks (`/add`, `/audit/:id/edit`)**: Validated `v-model` form (`TaskForm.vue`) for creating and editing custom audit controls with dynamic instruction steps and recommended tools. Custom tasks can be deleted from the checklist or detail view with confirmation.
- **Local Persistence & Portability**: Audit completion state and custom tasks are persisted automatically in `localStorage` using Vue `watch` inside Pinia, and can be exported or restored via JSON backup files.

## Tech Stack

- **Vue 3** (`<script setup>` Composition API, plain JavaScript)
- **Vue Router 4** (`createWebHashHistory()` for static hosting compatibility)
- **Pinia** (Composition API setup store with `watch`-based `localStorage` persistence)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Vite**

## Architecture

- `src/data/defaultTasks.js`: Default 16-task dataset, category constants, and impact weight definitions.
- `src/stores/auditStore.js`: Pinia store managing tasks, weighted score calculations, category breakdowns, recommended actions, custom task CRUD, JSON export/import, and `localStorage` synchronization.
- `src/router/index.js`: Hash-based router configuration (`/`, `/audit`, `/audit/:id`, `/audit/:id/edit`, `/add`).
- `src/views/`: Page-level components (`DashboardView.vue`, `AuditChecklistView.vue`, `TaskDetailView.vue`, `AddTaskView.vue`, `EditTaskView.vue`).
- `src/components/`: Reusable UI components with explicit `defineProps` and `defineEmits`:
  - `AppIcon.vue`
  - `AppNavbar.vue`
  - `ImpactBadge.vue`
  - `ScoreOverviewCard.vue`
  - `CategoryProgressCard.vue`
  - `ChecklistFilters.vue`
  - `TaskItem.vue`
  - `TaskForm.vue`
  - `DynamicListInput.vue`
  - `ConfirmDialog.vue`
  - `DataTransferPanel.vue`

## Weighted Scoring

Tasks are weighted by security impact:

- **High**: 3 points
- **Medium**: 2 points
- **Low**: 1 point

`Security Score = round((Earned Weight / Total Weight) * 100)`

## Local Development

```bash
npm install
npm run dev
```

Build for production and preview locally:

```bash
npm run build
npm run preview
```

## GitHub Pages Deployment

`vite.config.js` is configured with `base: '/privacy-check/'` and hash routing (`createWebHashHistory()`) so browser refreshes work on GitHub Pages without server-side rewrites.

Deploy the `dist/` directory to the `gh-pages` branch:

```bash
npm run build
npm run deploy
```

Live URL after deployment: `https://filipvarga4.github.io/privacy-check/`
