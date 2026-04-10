// Simple rectangle collision check — are these two boxes touching?
// Used to figure out if a dragged note is over the trash zone.
export function rectsOverlap(a: DOMRect, b: DOMRect): boolean {
  return !(
    a.right < b.left ||
    a.left > b.right ||
    a.bottom < b.top ||
    a.top > b.bottom
  );
}
