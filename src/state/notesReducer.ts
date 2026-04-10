import type { NotesState } from '../types/note';
import type { NotesAction } from '../types/actions';
import { generateId } from '../utils/id';

export const initialState: NotesState = {
  notes: [],
  nextZIndex: 1,
};

// Every state change goes through here. It's a pure function —
// takes current state + action, returns new state. No side effects.
export function notesReducer(state: NotesState, action: NotesAction): NotesState {
  switch (action.type) {
    case 'ADD_NOTE': {
      const { position, size, color } = action.payload;
      const now = Date.now();
      return {
        ...state,
        notes: [
          ...state.notes,
          {
            id: generateId(),
            position,
            size,
            color,
            text: '',
            zIndex: state.nextZIndex,
            createdAt: now,
            updatedAt: now,
          },
        ],
        nextZIndex: state.nextZIndex + 1,
      };
    }

    case 'DELETE_NOTE':
      return {
        ...state,
        notes: state.notes.filter((n) => n.id !== action.payload.id),
      };

    case 'MOVE_NOTE':
      return {
        ...state,
        notes: state.notes.map((n) =>
          n.id === action.payload.id
            ? { ...n, position: action.payload.position, updatedAt: Date.now() }
            : n
        ),
      };

    case 'RESIZE_NOTE':
      return {
        ...state,
        notes: state.notes.map((n) =>
          n.id === action.payload.id
            ? { ...n, size: action.payload.size, updatedAt: Date.now() }
            : n
        ),
      };

    case 'UPDATE_TEXT':
      return {
        ...state,
        notes: state.notes.map((n) =>
          n.id === action.payload.id
            ? { ...n, text: action.payload.text, updatedAt: Date.now() }
            : n
        ),
      };

    case 'BRING_TO_FRONT':
      return {
        ...state,
        notes: state.notes.map((n) =>
          n.id === action.payload.id
            ? { ...n, zIndex: state.nextZIndex }
            : n
        ),
        nextZIndex: state.nextZIndex + 1,
      };

    case 'CHANGE_COLOR':
      return {
        ...state,
        notes: state.notes.map((n) =>
          n.id === action.payload.id
            ? { ...n, color: action.payload.color, updatedAt: Date.now() }
            : n
        ),
      };

    case 'LOAD_NOTES':
      return {
        notes: action.payload.notes,
        nextZIndex: action.payload.nextZIndex,
      };

    default:
      return state;
  }
}
