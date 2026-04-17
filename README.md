<<<<<<< HEAD
# Kanban Board

A polished single-page Kanban board built with Next.js, React, TypeScript, and Tailwind CSS. The project focuses on a clean glassmorphism UI, responsive layout, smooth motion, and practical task-management interactions such as create, edit, search, move, delete, and timed undo.

## Project Overview

This project is a modern three-column Kanban board with a custom visual identity. It uses a victory-inspired palette built from green and blue tones, with a subtle touch of orchid purple in the accent lighting and destructive action styling.

The board is designed to feel lightweight and premium while still covering the core workflow expected in a task board:

- Create a new task with title and description
- Edit an existing task
- Delete a task
- Undo a deletion for 15 seconds
- Move tasks between workflow stages
- Search tasks by title or description
- View live task summary counts
- Use the board comfortably on desktop and mobile layouts

## Tech Stack

- Next.js 16.2.4
- React 19.2.4
- React DOM 19.2.4
- TypeScript 5
- Tailwind CSS 4
- ESLint 9
- PostCSS via `@tailwindcss/postcss`

## What Was Used

### Framework and Rendering

- `Next.js` powers the app structure and routing using the App Router.
- `app/page.tsx` renders the main board component.
- `app/layout.tsx` defines the root layout and page metadata.

### UI Logic

- `React useState` is used for local board state such as cards, form fields, editing state, search query, loading state, and undo state.
- `React useEffect` is used for:
  - Simulating the initial loading experience
  - Managing the 15-second undo timer after deletion
- `React useMemo` is used to efficiently filter cards when the search query changes.

### Styling

- `Tailwind CSS` utility classes are used throughout the board component for layout, spacing, typography, responsiveness, and interaction states.
- `app/globals.css` contains the shared custom theme styles, including:
  - Background gradients
  - Glass panel styling
  - Ambient glow layers
  - Rise and shimmer animations
  - Reduced-motion support

## Features Implemented

### 1. Three-Stage Kanban Workflow

The board is split into three status columns:

- `Pending`
- `In Progress`
- `Completed`

Each task card belongs to one of these stages and can move forward or backward through the workflow.

### 2. Create Task

Users can create a new card by filling in:

- Title
- Description

New cards are automatically added to the `Pending` column.

### 3. Edit Task

Clicking `Edit` loads the selected card into the form so the user can update the task title and description.

### 4. Delete Task

Each task includes a `Delete` action that removes it from the board after confirmation.

### 5. Undo Delete for 15 Seconds

After deletion, the board shows a temporary undo banner. This feature includes:

- A visible message showing which card was deleted
- A live countdown
- An `Undo delete` button
- Automatic expiry after 15 seconds

If the user clicks undo in time, the card is restored to its original position in the board order.

### 6. Search and Filter

The search field filters cards in real time by matching:

- Task title
- Task description

This makes it easier to find relevant tasks without changing the underlying board data.

### 7. Summary Stats

The header includes live counters for:

- Total tasks
- Tasks currently in progress
- Completed tasks

These values update automatically as the user creates, edits, moves, deletes, and restores cards.

### 8. Loading Skeleton State

The board starts with a short loading delay and shows skeleton placeholders, which improves the initial visual experience and makes the interface feel more polished.

### 9. Empty State Messaging

When a column has no cards, the interface shows a clear empty-state message instead of leaving the space blank.

### 10. Responsive Design

The layout adapts across screen sizes:

- On larger screens, the form and board are shown side by side
- On smaller screens, the layout stacks vertically for easier use

### 11. Motion and Visual Polish

The project includes subtle motion and feedback through:

- Rise-in animations
- Ambient drifting glows
- Hover elevation
- Button transitions
- Loading sheen animation

### 12. Accessibility and Comfort Considerations

The app includes:

- Clear button states
- Disabled controls when movement is not possible
- Reduced-motion fallback through `prefers-reduced-motion`
- Readable contrast in the glass UI

## Visual Design System

The current theme is built around a green-blue palette with a slight orchid influence.

### Primary Palette Direction

- Deep green base background
- Blue atmospheric gradients
- Mint green primary action styling
- Sky-blue movement action styling
- Orchid purple reserved as a light accent for destructive actions and ambient glow

### Main UI Color Intent

- `Create card` and `Undo delete` use a mint-green highlight to feel positive and action-oriented
- `Move` uses a bluish accent to suggest progress through stages
- `Delete` uses a soft purple-tinted destructive style that still stays aligned with the project identity

## File Structure

```text
app/
  globals.css          Global theme, gradients, animations, and glass styles
  layout.tsx           Root layout and metadata
  page.tsx             Entry page
  ui/
    orchid-board.tsx   Main Kanban board UI and logic
```

## How the Board Works Internally

### Card Data Shape

Each card contains:

- `id`
- `title`
- `description`
- `status`

### Supported Status Values

- `Pending`
- `In Progress`
- `Completed`

### Local State Managed in the Board

- `cards` for all task items
- `form` for the create/edit inputs
- `editingId` to know when the user is editing a card
- `query` for the search filter
- `isLoading` for the initial skeleton view
- `pendingDeletion` for storing the deleted card and undo expiry data
- `countdownTick` for refreshing the undo countdown timer

## Development

### Install Dependencies

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in the browser.

### Lint the Project

```bash
npm run lint
```

## Current Behavior Notes

- This version stores data in local component state only.
- Tasks are not persisted to a database or local storage.
- Refreshing the page resets the board back to the initial sample cards.

## Possible Future Enhancements

- Local storage or database persistence
- Drag-and-drop task movement
- Due dates and priorities
- Labels or tags
- User authentication
- Multiple boards
- Task sorting options
- Dark/light theme switching
- Keyboard shortcuts

## Summary

This project is a custom-styled Kanban board built with modern React and Next.js tooling. It combines a polished interface with useful workflow features, including card creation, editing, movement, search, deletion, and a 15-second undo safety net. The current visual direction uses a victory-inspired green and blue palette with a controlled orchid-purple accent to keep the interface distinct.
=======
# Orchid
A front end Kanban board made in Next.js to track your work progress in card format with pending in progress and completed status. it lets you update it as well. Glass morphism has been used to make it seem more attractive and color pallete has been kept muted
>>>>>>> 01dcea89c9d8dea7978ef61c861923ca44a3c098
