# Sticky Notes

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

## Where to look

In case it helps with the review — here's where the interesting stuff lives:

**Architecture** — I went with `useReducer` + Context. The reducer (`state/notesReducer.ts`) handles everything through typed actions (`types/actions.ts`). The idea was to keep all state changes in one place so it's easy to follow what's going on.

**Performance** — The drag hook (`hooks/useDrag.ts`) is probably the most interesting file. I'm bypassing React during movement and writing directly to the DOM via CSS `transform`. Updates are capped at 60fps with `requestAnimationFrame`. Notes are wrapped in `React.memo` so moving one doesn't re-render the rest.

**TypeScript** — Types are in `types/note.ts` and `types/actions.ts`. I used a discriminated union for actions so TypeScript narrows the payload automatically. Colors are a strict union of 6 hex values. I tried to keep typing practical rather than over-engineered.

**Code patterns** — `useDrag` and `useResize` follow the same structure (pointer capture → rAF loop → commit on pointerup). Text editing uses local state and only dispatches on blur to avoid re-rendering all notes on every keystroke.

**Usability** — Two ways to create (button + double-click), two ways to delete (× button + trash zone). There's a getting started guide on the empty board, and size validation so notes always fit on screen.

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

I put together 44 manual test cases in [TEST_CASES.md](TEST_CASES.md) — they cover creating, moving, resizing, deleting, text editing, z-index, colors, persistence, and some edge cases.

## Stack

- React 19 + TypeScript
- Vite
- CSS Modules
- Pointer Events API
