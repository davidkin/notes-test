import { forwardRef } from 'react';
import styles from './TrashZone.module.css';

interface TrashZoneProps {
  isActive: boolean;
}

export const TrashZone = forwardRef<HTMLDivElement, TrashZoneProps>(
  function TrashZone({ isActive }, ref) {
    return (
      <div
        ref={ref}
        className={`${styles.trashZone} ${isActive ? styles.active : ''}`}
      >
        <span className={styles.icon}>🗑</span>
        <span className={styles.label}>Drop to delete</span>
      </div>
    );
  }
);
