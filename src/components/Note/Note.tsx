// Each note is wrapped in React.memo so it only re-renders when
// its own data changes — not when some other note moves.

import { memo, useRef, useState, useCallback } from 'react';
import type { Note as NoteType } from '../../types/note';
import type { NotesAction } from '../../types/actions';
import { useDrag } from '../../hooks/useDrag';
import { useResize } from '../../hooks/useResize';
import styles from './Note.module.css';

interface NoteProps {
  note: NoteType;
  dispatch: React.Dispatch<NotesAction>;
  boardRef: React.RefObject<HTMLElement | null>;
  trashRef: React.RefObject<HTMLElement | null>;
  onTrashHover: (active: boolean) => void;
}

export const Note = memo(function Note({
  note,
  dispatch,
  boardRef,
  trashRef,
  onTrashHover,
}: NoteProps) {
  const noteRef = useRef<HTMLDivElement>(null);
  // Text lives in local state while editing. We only push it to the
  // global state on blur — otherwise every keystroke would re-render all notes.
  const [localText, setLocalText] = useState(note.text);

  const handleDragEnd = useCallback(
    (pos: { x: number; y: number }, droppedOnTrash: boolean) => {
      if (droppedOnTrash) {
        dispatch({ type: 'DELETE_NOTE', payload: { id: note.id } });
      } else {
        dispatch({ type: 'MOVE_NOTE', payload: { id: note.id, position: pos } });
      }
    },
    [dispatch, note.id]
  );

  const handleDragMove = useCallback(
    (overTrash: boolean) => {
      onTrashHover(overTrash);
    },
    [onTrashHover]
  );

  const { handlePointerDown: handleDragPointerDown, isDragging } = useDrag({
    elementRef: noteRef,
    boardRef,
    trashRef,
    onDragEnd: handleDragEnd,
    onDragMove: handleDragMove,
    initialPosition: note.position,
  });

  const handleResizeEnd = useCallback(
    (size: { width: number; height: number }) => {
      dispatch({ type: 'RESIZE_NOTE', payload: { id: note.id, size } });
    },
    [dispatch, note.id]
  );

  const { handlePointerDown: handleResizePointerDown } = useResize({
    elementRef: noteRef,
    onResizeEnd: handleResizeEnd,
    initialSize: note.size,
  });

  const handlePointerDown = () => {
    dispatch({ type: 'BRING_TO_FRONT', payload: { id: note.id } });
  };

  const handleBlur = () => {
    if (localText !== note.text) {
      dispatch({ type: 'UPDATE_TEXT', payload: { id: note.id, text: localText } });
    }
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch({ type: 'DELETE_NOTE', payload: { id: note.id } });
  };

  return (
    <div
      ref={noteRef}
      className={`${styles.note} ${isDragging ? styles.dragging : ''}`}
      style={{
        left: note.position.x,
        top: note.position.y,
        width: note.size.width,
        height: note.size.height,
        zIndex: note.zIndex,
      }}
      onPointerDown={handlePointerDown}
    >
      <div
        className={styles.header}
        style={{ backgroundColor: note.color }}
        onPointerDown={handleDragPointerDown}
      >
        <span />
        <div className={styles.headerActions}>
          <button
            className={styles.closeButton}
            onClick={handleDelete}
            onPointerDown={(e) => e.stopPropagation()}
            title="Delete note"
          >
            ×
          </button>
        </div>
      </div>

      <div className={styles.content} style={{ backgroundColor: `${note.color}AA` }}>
        <textarea
          className={styles.textarea}
          value={localText}
          onChange={(e) => setLocalText(e.target.value)}
          onBlur={handleBlur}
          placeholder="Type here..."
          onPointerDown={(e) => e.stopPropagation()}
        />
      </div>

      <div
        className={styles.resizeHandle}
        onPointerDown={handleResizePointerDown}
      />
    </div>
  );
});
