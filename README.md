# Sticky Notes

I built this as a take-home task — a sticky notes board where you can create, move, resize, and delete notes. No libraries for the UI, just React and TypeScript. I wanted to keep things simple but still make the interactions feel smooth.

## What it can do

### Core (all 4 implemented)

1. **Create a note** — set the size in the toolbar, or just double-click the board
2. **Resize** — grab the little handle in the bottom-right corner
3. **Move** — drag the colored header bar
4. **Delete** — drag a note to the trash zone, or click the × button

### Bonus (4 of 5)

- **Edit text** — click the note body and start typing. It saves when you click away
- **Bring to front** — click any note and it pops to the top
- **Auto-save** — notes persist in localStorage, so they survive refreshes
- **Colors** — 6 color options in the toolbar
- **REST API** — I could use json-server or create a local Promise file for all methods GET, POST, PUT, PATCH, DELETE but decided to fit into the frames of the timeline

## Running it

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173/`

Production build:

```bash
npm run build
npm run preview
```

## How it works

### The main idea

Everything follows a simple loop — user does something, we dispatch an action, reducer updates the state, React re-renders:

```
User action (click, drag, type)
        │
        ▼
dispatch({ type: 'MOVE_NOTE', payload: ... })
        │
        ▼
Reducer returns new state
        │
        ├──▶ React re-renders what changed
        │
        └──▶ localStorage saves (after 300ms delay)
```

### Why dragging is different

I couldn't use the same approach for dragging — updating React state 60 times per second makes things janky. So instead, during a drag I move the note directly in the DOM using CSS `transform`. React doesn't know the note moved until you let go:

```
pointerdown — remember where we started
    │
    ▼
pointermove — update element.style.transform directly (skip React)
    │
    ▼
pointerup — dispatch(MOVE_NOTE) — React catches up
```

This keeps dragging smooth at 60fps.

## What's where

### Components

| | |
|---|---|
| `Board` | The canvas. Renders everything, handles double-click to create notes |
| `Note` | One sticky note — draggable, resizable, editable, deletable |
| `TrashZone` | The trash area at the bottom. Turns red when you hover a note over it |
| `Toolbar` | Size inputs, color picker, "Add Note" button |

### Hooks

| | |
|---|---|
| `useDrag` | The drag logic — pointer tracking, DOM updates, trash detection |
| `useResize` | Same approach as drag, but for width/height |
| `usePersistence` | Loads from localStorage on start, saves when things change |

### State management

| | |
|---|---|
| `notesReducer` | Handles all the actions — add, delete, move, resize, edit, etc. |
| `NotesContext` | React Context that makes state available everywhere |
| `useNotes` | Helper hook to read state and dispatch actions |

### Utils

| | |
|---|---|
| `geometry.ts` | Rectangle overlap check for trash zone detection |
| `id.ts` | Generates unique IDs for notes |

## Testing

I wrote up 34 manual test cases in [TEST_CASES.md](TEST_CASES.md). They cover all the core features, bonus features, and some edge cases I thought were worth checking.

## Stack

- React 19 + TypeScript
- Vite
- CSS Modules
- Pointer Events API
