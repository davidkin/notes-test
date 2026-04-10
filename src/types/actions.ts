// All the things you can do with notes. TypeScript knows which payload
// goes with which action, so you can't accidentally send the wrong data.

import type { Note, NoteColor, Position, Size } from './note';

export type NotesAction =
  | { type: 'ADD_NOTE'; payload: { position: Position; size: Size; color: NoteColor } }
  | { type: 'DELETE_NOTE'; payload: { id: string } }
  | { type: 'MOVE_NOTE'; payload: { id: string; position: Position } }
  | { type: 'RESIZE_NOTE'; payload: { id: string; size: Size } }
  | { type: 'UPDATE_TEXT'; payload: { id: string; text: string } }
  | { type: 'BRING_TO_FRONT'; payload: { id: string } }
  | { type: 'CHANGE_COLOR'; payload: { id: string; color: NoteColor } }
  | { type: 'LOAD_NOTES'; payload: { notes: Note[]; nextZIndex: number } };
