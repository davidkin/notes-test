import type { Size } from './types/note';

export const MIN_NOTE_WIDTH = 150;
export const MIN_NOTE_HEIGHT = 100;

export const DEFAULT_NOTE_SIZE: Size = {
  width: 240,
  height: 200,
};

export const STORAGE_KEY = 'sticky-notes-state';

export const STORAGE_DEBOUNCE_MS = 300;
