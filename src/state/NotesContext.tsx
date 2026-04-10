// This is where the app's state lives. We use useReducer instead of
// useState because all the state changes are well-defined actions
// (add, delete, move, etc.) and a reducer keeps them organized.

import { createContext, useReducer, useMemo, type ReactNode } from 'react';
import type { NotesState } from '../types/note';
import type { NotesAction } from '../types/actions';
import { notesReducer, initialState } from './notesReducer';

interface NotesContextValue {
  state: NotesState;
  dispatch: React.Dispatch<NotesAction>;
}

export const NotesContext = createContext<NotesContextValue | null>(null);

export function NotesProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(notesReducer, initialState);
  // Memoize to avoid unnecessary re-renders — without this, every render
  // of the provider would create a new object and trigger all consumers
  const value = useMemo(() => ({ state, dispatch }), [state]);

  return (
    <NotesContext.Provider value={value}>
      {children}
    </NotesContext.Provider>
  );
}
