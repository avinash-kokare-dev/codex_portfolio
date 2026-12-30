// Find the closest free vertical position for the full mascot. Merge
// adjacent lines in top-to-bottom order so a gap smaller than the character is never selected.
export function clearTop(
  target: number,
  limit: number,
  blocks: [number, number][],
) {
  let start = 0;
  let best = 0;
  let distance = Infinity;
  function consider(end: number) {
    if (end < start) return;
    const candidate = Math.min(end, Math.max(start, target));
    if (Math.abs(candidate - target) < distance) {
      distance = Math.abs(candidate - target);
      best = candidate;
    }
  }
  for (const [from, to] of blocks) {
    if (from >= limit) break;
    consider(from);
    start = Math.max(start, to);
  }
  consider(limit);
  return best;
}
