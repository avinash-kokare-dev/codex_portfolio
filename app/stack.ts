// All distances are in CSS pixels. A tall page scrolls to its end before pinning.
export function stackFrame(
  remaining: number,
  available: number,
  overflow: number,
  strip: number,
) {
  const distance = Math.max(1, Math.min(180, available * 0.23));
  const u = Math.min(1, Math.max(0, remaining / distance));
  const shift = -distance * u * (1 - u) ** 2;
  const cut = Math.min(overflow, Math.max(0, -remaining));
  const visible = available + overflow + remaining;
  // Keep text readable until only the rounded edge and its shadow remain.
  const stacked = visible <= strip + 32;
  return { shift, cut, stacked, hidden: visible <= strip + 4 };
}

export function measureSheet(el: Element) {
  const anchor = el.previousElementSibling;
  const available = parseFloat(getComputedStyle(el).minHeight);
  const start = anchor
    ? anchor.getBoundingClientRect().top +
      scrollY -
      parseFloat(getComputedStyle(anchor).scrollMarginTop)
    : 0;
  return { start, available };
}

// Each incoming page contributes one turn of the stack counter. Reading
// overflow between transitions leaves the grip exactly where it was.
export function stackProgress(
  y: number,
  sheets: ReturnType<typeof measureSheet>[],
  mobile: boolean,
) {
  let pages = 0;
  for (const { start, available } of sheets) {
    const remaining = start - y;
    if (remaining >= available) break;
    if (remaining <= 0) {
      pages++;
      continue;
    }
    const shift = mobile ? 0 : stackFrame(remaining, available, 0, 0).shift;
    pages += 1 - (remaining + shift) / available;
  }
  return pages;
}

export function pullStroke(pages: number) {
  const strokes = pages * 4;
  const whole = Math.floor(strokes);
  const phase = strokes * Math.PI - Math.PI / 2;
  // The descending paw and rope travel the same 54 SVG units per stroke.
  const rope = 54 * whole + 27 * (1 - Math.cos((strokes - whole) * Math.PI));
  return { phase, rope };
}
