# TODO App

A simple and interactive task management application for creating, viewing, editing, and deleting tasks.

## Tech Stack

- **React 19** with **TypeScript** for type-safe UI components
- **Vite** for fast development and production builds
- **Tailwind CSS** for utility-first styling

## Getting Started

### Prerequisites

- Node.js (v18 or later recommended)
- npm

### Installation

```bash
npm install
```

### Running the Dev Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### Other Scripts

```bash
npm run build    # Type-check and build for production
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

## Features

### Create

Add new tasks using the input form at the top of the app. Empty or whitespace-only entries are prevented.

### Read

All tasks are displayed in a list with a header showing how many tasks have been completed out of the total (e.g., "2 of 5 completed"). An empty state message is shown when no tasks exist.

### Update

- **Toggle completion** — Click the checkbox to mark a task as done. Completed tasks are shown with a strikethrough.
- **Edit text** — Click the edit button to modify a task's text inline. Press Enter to save or Escape to cancel.

### Delete

Remove a task by clicking its delete button. Edit and delete controls appear on hover.
