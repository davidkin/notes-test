import { useState } from 'react';
import { NOTE_COLORS, type NoteColor } from '../../types/note';
import type { Size } from '../../types/note';
import { DEFAULT_NOTE_SIZE, MIN_NOTE_WIDTH, MIN_NOTE_HEIGHT } from '../../constants';
import styles from './Toolbar.module.css';

// Leave space for dragging: toolbar (~60px top) + trash zone (~120px bottom) + padding
const VERTICAL_PADDING = 200;
const HORIZONTAL_PADDING = 40;

interface ToolbarProps {
  selectedColor: NoteColor;
  onColorSelect: (color: NoteColor) => void;
  onAddNote: (size: Size) => void;
  boardRef: React.RefObject<HTMLElement | null>;
}

export function Toolbar({ selectedColor, onColorSelect, onAddNote, boardRef }: ToolbarProps) {
  const [width, setWidth] = useState(String(DEFAULT_NOTE_SIZE.width));
  const [height, setHeight] = useState(String(DEFAULT_NOTE_SIZE.height));
  const [error, setError] = useState('');

  const getMaxSize = (): { maxW: number; maxH: number } => {
    const board = boardRef.current;
    if (!board) return { maxW: 984, maxH: 568 };
    const rect = board.getBoundingClientRect();
    return {
      maxW: rect.width - HORIZONTAL_PADDING,
      maxH: rect.height - VERTICAL_PADDING,
    };
  };

  const handleAdd = () => {
    const { maxW, maxH } = getMaxSize();
    const parsedW = parseInt(width, 10);
    const parsedH = parseInt(height, 10);

    if (!parsedW || !parsedH || parsedW < MIN_NOTE_WIDTH || parsedH < MIN_NOTE_HEIGHT) {
      setError(`Min: ${MIN_NOTE_WIDTH}×${MIN_NOTE_HEIGHT}`);
      return;
    }

    if (parsedW > maxW || parsedH > maxH) {
      setError(`Max: ${Math.floor(maxW)}×${Math.floor(maxH)}`);
      return;
    }

    setError('');
    onAddNote({ width: parsedW, height: parsedH });
  };

  return (
    <div className={styles.toolbar}>
      <div className={styles.sizeInputs}>
        <label className={styles.sizeLabel}>
          W
          <input
            className={styles.sizeInput}
            type="number"
            value={width}
            onChange={(e) => setWidth(e.target.value)}
            min={MIN_NOTE_WIDTH}
          />
        </label>
        <span className={styles.sizeSeparator}>×</span>
        <label className={styles.sizeLabel}>
          H
          <input
            className={styles.sizeInput}
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            min={MIN_NOTE_HEIGHT}
          />
        </label>
      </div>
      <button className={styles.addButton} onClick={handleAdd}>
        + Add Note
      </button>
      <div className={styles.divider} />
      <div className={styles.colors}>
        {NOTE_COLORS.map((color) => (
          <div
            key={color}
            className={`${styles.colorSwatch} ${color === selectedColor ? styles.selected : ''}`}
            style={{ backgroundColor: color }}
            onClick={() => onColorSelect(color)}
          />
        ))}
      </div>
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}
