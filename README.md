# TaskFlow — Project & Task Management Web App

A responsive, modern **Task & Project Management Web Application** built with **React**, **Vite**, and **Vanilla CSS**. Designed for fast day-to-day project tracking with clean visual hierarchy, accessible keyboard navigation, and client-side persistence via `localStorage`.

> **Live Demo**: [https://mihikababariya305-glitch.github.io/taskflow-project-manager/](https://mihikababariya305-glitch.github.io/taskflow-project-manager/)

## Features

- **Multi-Project Workspace Sidebar**: Switch between *All Tasks* and individual projects, create/edit/delete projects with custom color labels, and monitor overall completion progress.
- **Kanban Board with Drag & Drop**: Four workflow columns (*To Do*, *In Progress*, *In Review*, *Done*) using native HTML5 drag-and-drop, visual drop-zone highlighting, touch-friendly quick-move menus, and inline quick-add inputs.
- **Sortable List View**: Compact table view with sorting by title, status, priority, or due date, plus one-click inline status cycling.
- **Delivery Timeline & Activity Log**: Chronological schedule grouping overdue, due-today, tomorrow, and upcoming deadlines alongside a timestamped activity feed tracking every create, move, edit, completion, and delete event.
- **Full Task CRUD & Subtasks**: Create, edit, duplicate, and delete tasks with descriptions, priorities, due dates, tags, assignees, and interactive subtask checklists.
- **Search, Filters & Keyboard Shortcuts**: Live search across titles, descriptions, tags, and subtasks; filter dropdowns for priority, due date, and tag; shortcuts (`N` new task, `/` search, `1`/`2`/`3` switch views, `?` shortcuts modal, `Esc` close).
- **Theme, Backup & Undo**: Persisted light/dark theme toggle, CSV task export (RFC-4180 escaped), JSON workspace backup, demo reset, and undo toast on task deletion.

## Tech Stack

- **Frontend**: React 19 (Hooks, modular functional components)
- **Build Tool**: Vite
- **Styling**: Vanilla CSS with semantic design tokens (`tokens.css`, `global.css`, `components.css`) and light/dark themes
- **Icons**: Lucide React
- **Linting**: Oxlint
- **Persistence**: Browser `localStorage` with schema validation

## Project Structure

```text
src/
├── components/
│   ├── FilterBar.jsx
│   ├── Header.jsx
│   ├── KanbanBoard.jsx
│   ├── ListView.jsx
│   ├── ProjectModal.jsx
│   ├── ShortcutsModal.jsx
│   ├── Sidebar.jsx
│   ├── SummaryStrip.jsx
│   ├── TaskCard.jsx
│   ├── TaskModal.jsx
│   ├── TimelineView.jsx
│   └── Toast.jsx
├── data/
│   └── seedData.js
├── hooks/
│   └── useTaskStore.js
├── styles/
│   ├── components.css
│   ├── global.css
│   └── tokens.css
├── utils/
│   ├── dateUtils.js
│   ├── storage.js
│   └── taskHelpers.js
├── App.jsx
└── main.jsx
```

## Run Locally

```bash
npm install
npm run dev
```

## Build & Lint

```bash
npm run lint
npm run build
```

## Key Technical Highlights

- **Centralized State Hook (`useTaskStore`)**: Keeps CRUD mutations, activity logging, undo restoration, and `localStorage` syncing cleanly separated from presentation components.
- **Responsive Mobile-First Shell**: Collapsible drawer navigation on mobile, horizontal snap scrolling for Kanban lanes on tablets/phones, and adaptive single-row top bar on desktop.
- **Zero CSS Framework Bloat**: Built entirely with CSS custom properties, Flexbox, CSS Grid, and `prefers-reduced-motion` support.
- **Accessible & Safe**: Semantic HTML landmarks, ARIA attributes (`role="dialog"`, `role="tablist"`, `aria-live="polite"`), keyboard-accessible focus states, and safe JSON/CSV escaping.
