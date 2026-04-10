// Handles saving and loading notes from localStorage.
// We debounce writes so we're not hammering storage on every tiny change.

import { useEffect, useRef } from 'react';
import type { NotesState } from '../types/note';
import type { NotesAction } from '../types/actions';
import { STORAGE_KEY, STORAGE_DEBOUNCE_MS } from '../constants';

export function usePersistence(
  state: NotesState,
  dispatch: React.Dispatch<NotesAction>
) {
  // We need to know if we've already loaded data from localStorage.
  // Without this flag, the empty initial state would overwrite saved data.
  const isHydrated = useRef(false);
  const storageTimer = useRef<ReturnType<typeof setTimeout>>();

  // On first render, check if there's anything saved and load it
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as NotesState;
        if (parsed.notes && Array.isArray(parsed.notes)) {
          dispatch({
            type: 'LOAD_NOTES',
            payload: {
              notes: parsed.notes,
              nextZIndex: parsed.nextZIndex ?? 1,
            },
          });
        }
      }
    } catch {
      // Corrupted storage — start fresh
    }
    isHydrated.current = true;
  }, [dispatch]);

  // Save to localStorage whenever state changes, but wait a bit
  // in case more changes are coming (e.g. rapid note creation)
  useEffect(() => {
    if (!isHydrated.current) return;

    clearTimeout(storageTimer.current);
    storageTimer.current = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch {
        // Storage full or unavailable
      }
    }, STORAGE_DEBOUNCE_MS);

    return () => clearTimeout(storageTimer.current);
  }, [state]);
}
