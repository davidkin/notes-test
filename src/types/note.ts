export interface Position {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export type NoteColor =
  | '#FDFD96'
  | '#FFB347'
  | '#FF6961'
  | '#77DD77'
  | '#AEC6CF'
  | '#CB99C9';

export const NOTE_COLORS: NoteColor[] = [
  '#FDFD96',
  '#FFB347',
  '#FF6961',
  '#77DD77',
  '#AEC6CF',
  '#CB99C9',
];

export interface Note {
  id: string;
  position: Position;
  size: Size;
  color: NoteColor;
  text: string;
  zIndex: number;
  createdAt: number;
  updatedAt: number;
}

export interface NotesState {
  notes: Note[];
  nextZIndex: number;
}
