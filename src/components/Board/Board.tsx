import { useRef, useState, useCallback } from 'react';
import { useNotes } from '../../state/useNotes';
import { Note } from '../Note/Note';
import { TrashZone } from '../TrashZone/TrashZone';
import { Toolbar } from '../Toolbar/Toolbar';
import { usePersistence } from '../../hooks/usePersistence';
import { DEFAULT_NOTE_SIZE } from '../../constants';
import type { NoteColor, Size } from '../../types/note';
import { NOTE_COLORS } from '../../types/note';
import styles from './Board.module.css';

export function Board() {
  const { state, dispatch } = useNotes();
  const boardRef = useRef<HTMLDivElement>(null);
  const trashRef = useRef<HTMLDivElement>(null);
  const [trashActive, setTrashActive] = useState(false);
  const [selectedColor, setSelectedColor] = useState<NoteColor>(NOTE_COLORS[0]);

  usePersistence(state, dispatch);

  const createNote = useCallback(
    (x: number, y: number, size: Size) => {
      dispatch({
        type: 'ADD_NOTE',
        payload: {
          position: { x, y },
          size,
          color: selectedColor,
        },
      });
    },
    [dispatch, selectedColor]
  );

  const handleDoubleClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target !== boardRef.current) return;
      const rect = boardRef.current!.getBoundingClientRect();
      createNote(
        e.clientX - rect.left - DEFAULT_NOTE_SIZE.width / 2,
        e.clientY - rect.top - DEFAULT_NOTE_SIZE.height / 2,
        DEFAULT_NOTE_SIZE
      );
    },
    [createNote]
  );

  const handleAddNote = useCallback(
    (size: Size) => {
      const board = boardRef.current;
      if (!board) return;
      const rect = board.getBoundingClientRect();
      createNote(
        rect.width / 2 - size.width / 2 + Math.random() * 60 - 30,
        rect.height / 2 - size.height / 2 + Math.random() * 60 - 30,
        size
      );
    },
    [createNote]
  );

  const handleTrashHover = (active: boolean) => {
    setTrashActive(active);
  };

  return (
    <div
      ref={boardRef}
      className={styles.board}
      onDoubleClick={handleDoubleClick}
    >
      <Toolbar
        selectedColor={selectedColor}
        onColorSelect={setSelectedColor}
        onAddNote={handleAddNote}
        boardRef={boardRef}
      />

      {state.notes.length === 0 && (
        <div className={styles.guide}>
          <span className={styles.guideTitle}>Getting started</span>
          <ul className={styles.guideSteps}>
            <li className={styles.guideStep}>
              <span className={styles.guideIcon}>+</span>
              Click "+ Add Note" to create a note with custom size (W × H)
            </li>
            <li className={styles.guideStep}>
              <span className={styles.guideIcon}>⇱</span>
              Double-click the board to place a note at default size ({DEFAULT_NOTE_SIZE.width}×{DEFAULT_NOTE_SIZE.height})
            </li>
            <li className={styles.guideStep}>
              <span className={styles.guideIcon}>🎨</span>
              Pick a color in the toolbar before creating (optional)
            </li>
            <li className={styles.guideStep}>
              <span className={styles.guideIcon}>✋</span>
              Drag the colored header to move a note
            </li>
            <li className={styles.guideStep}>
              <span className={styles.guideIcon}>◢</span>
              Drag the bottom-right corner to resize
            </li>
            <li className={styles.guideStep}>
              <span className={styles.guideIcon}>🗑</span>
              Drag to trash or click × to delete
            </li>
          </ul>
        </div>
      )}

      {state.notes.map((note) => (
        <Note
          key={note.id}
          note={note}
          dispatch={dispatch}
          boardRef={boardRef}
          trashRef={trashRef}
          onTrashHover={handleTrashHover}
        />
      ))}

      <TrashZone ref={trashRef} isActive={trashActive} />
    </div>
  );
}
