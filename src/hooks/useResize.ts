import { useRef, useCallback } from 'react';
import type { Size } from '../types/note';
import { MIN_NOTE_WIDTH, MIN_NOTE_HEIGHT } from '../constants';

interface UseResizeOptions {
  elementRef: React.RefObject<HTMLElement | null>;
  onResizeEnd: (size: Size) => void;
  initialSize: Size;
}

export function useResize({ elementRef, onResizeEnd, initialSize }: UseResizeOptions) {
  const rafRef = useRef<number>(0);
  const startPointerRef = useRef({ x: 0, y: 0 });
  const startSizeRef = useRef<Size>({ width: 0, height: 0 });
  const currentSizeRef = useRef<Size>({ width: 0, height: 0 });

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();

      const el = elementRef.current;
      if (!el) return;

      el.setPointerCapture(e.pointerId);

      startPointerRef.current = { x: e.clientX, y: e.clientY };
      startSizeRef.current = { ...initialSize };
      currentSizeRef.current = { ...initialSize };

      const handlePointerMove = (moveEvent: PointerEvent) => {
        if (rafRef.current) return;

        rafRef.current = requestAnimationFrame(() => {
          rafRef.current = 0;

          const dx = moveEvent.clientX - startPointerRef.current.x;
          const dy = moveEvent.clientY - startPointerRef.current.y;

          const newWidth = Math.max(MIN_NOTE_WIDTH, startSizeRef.current.width + dx);
          const newHeight = Math.max(MIN_NOTE_HEIGHT, startSizeRef.current.height + dy);

          currentSizeRef.current = { width: newWidth, height: newHeight };

          // Apply size directly to DOM
          el.style.width = `${newWidth}px`;
          el.style.height = `${newHeight}px`;
        });
      };

      const handlePointerUp = () => {
        if (rafRef.current) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = 0;
        }

        document.removeEventListener('pointermove', handlePointerMove);
        document.removeEventListener('pointerup', handlePointerUp);

        onResizeEnd(currentSizeRef.current);
      };

      document.addEventListener('pointermove', handlePointerMove);
      document.addEventListener('pointerup', handlePointerUp);
    },
    [elementRef, onResizeEnd, initialSize]
  );

  return { handlePointerDown };
}
