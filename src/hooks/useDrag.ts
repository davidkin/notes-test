// This hook handles all the drag logic for moving notes around.
// The tricky part: we can't use React state during dragging because
// updating state 60+ times per second would be way too slow.
// Instead, we move the element directly in the DOM via CSS transform,
// and only tell React about the final position when the user lets go.

import { useRef, useState, useCallback } from 'react';
import type { Position } from '../types/note';
import { rectsOverlap } from '../utils/geometry';

interface UseDragOptions {
  elementRef: React.RefObject<HTMLElement | null>;
  boardRef: React.RefObject<HTMLElement | null>;
  trashRef: React.RefObject<HTMLElement | null>;
  onDragEnd: (position: Position, droppedOnTrash: boolean) => void;
  onDragMove?: (overTrash: boolean) => void;
  initialPosition: Position;
}

export function useDrag({
  elementRef,
  boardRef,
  trashRef,
  onDragEnd,
  onDragMove,
  initialPosition,
}: UseDragOptions) {
  const [isDragging, setIsDragging] = useState(false);
  const rafRef = useRef<number>(0);
  const startPointerRef = useRef({ x: 0, y: 0 });
  const startPositionRef = useRef<Position>({ x: 0, y: 0 });
  const currentPositionRef = useRef<Position>({ x: 0, y: 0 });

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      // Only left mouse button
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();

      const el = elementRef.current;
      if (!el) return;

      // Lock pointer events to this element — even if the cursor
      // leaves the browser window, we'll still get events
      el.setPointerCapture(e.pointerId);
      setIsDragging(true);

      startPointerRef.current = { x: e.clientX, y: e.clientY };
      startPositionRef.current = { ...initialPosition };
      currentPositionRef.current = { ...initialPosition };

      const handlePointerMove = (moveEvent: PointerEvent) => {
        // Only update once per animation frame — no point updating
        // faster than the screen can refresh
        if (rafRef.current) return;

        rafRef.current = requestAnimationFrame(() => {
          rafRef.current = 0;

          const dx = moveEvent.clientX - startPointerRef.current.x;
          const dy = moveEvent.clientY - startPointerRef.current.y;

          let newX = startPositionRef.current.x + dx;
          let newY = startPositionRef.current.y + dy;

          // Clamp to board bounds
          const board = boardRef.current;
          if (board && el) {
            const boardRect = board.getBoundingClientRect();
            newX = Math.max(0, Math.min(newX, boardRect.width - el.offsetWidth));
            newY = Math.max(0, Math.min(newY, boardRect.height - el.offsetHeight));
          }

          currentPositionRef.current = { x: newX, y: newY };

          // Move the element using transform instead of left/top —
          // transform is handled by the GPU, so it doesn't cause layout recalculation
          const offsetX = newX - startPositionRef.current.x;
          const offsetY = newY - startPositionRef.current.y;
          el.style.transform = `translate(${offsetX}px, ${offsetY}px)`;

          // Check trash overlap
          if (trashRef.current && el) {
            const noteRect = el.getBoundingClientRect();
            const trashRect = trashRef.current.getBoundingClientRect();
            const overTrash = rectsOverlap(noteRect, trashRect);
            onDragMove?.(overTrash);
          }
        });
      };

      const handlePointerUp = () => {
        if (rafRef.current) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = 0;
        }

        // Important: check trash overlap BEFORE clearing transform.
        // If we clear transform first, the element snaps back to its
        // original position and the overlap check would be wrong.
        let droppedOnTrash = false;
        if (trashRef.current) {
          const noteRect = el.getBoundingClientRect();
          const trashRect = trashRef.current.getBoundingClientRect();
          droppedOnTrash = rectsOverlap(noteRect, trashRect);
        }

        // Reset transform — position will be set via React state
        el.style.transform = '';
        setIsDragging(false);

        document.removeEventListener('pointermove', handlePointerMove);
        document.removeEventListener('pointerup', handlePointerUp);

        onDragMove?.(false);
        onDragEnd(currentPositionRef.current, droppedOnTrash);
      };

      document.addEventListener('pointermove', handlePointerMove);
      document.addEventListener('pointerup', handlePointerUp);
    },
    [elementRef, boardRef, trashRef, onDragEnd, onDragMove, initialPosition]
  );

  return { handlePointerDown, isDragging };
}
