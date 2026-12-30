import { clearTop } from "./clearPath";

// Measure actual rendered lines only when layout changes. The sheet offsets
// follow sticky positioning, including after opening work details.
export function mobilePath(bounds: DOMRect) {
  const range = document.createRange();
  const sections = Array.from(
    document.querySelectorAll("[data-content]"),
    (element) => {
      const origin = element.getBoundingClientRect().top;
      const lines: [number, number][] = [];
      function record(rect: DOMRect) {
        if (rect.width && rect.right > bounds.left)
          lines.push([rect.top - origin, rect.bottom - origin]);
      }
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (
          !node.textContent?.trim() ||
          node.parentElement?.closest("svg,textarea")
        )
          continue;
        range.selectNodeContents(node);
        for (const rect of range.getClientRects()) record(rect);
      }
      for (const control of element.querySelectorAll(
        "input,textarea,button,a,li:not(details li)",
      ))
        record(control.getBoundingClientRect());
      const sheet = element.parentElement!;
      const anchor = sheet.previousElementSibling;
      const edge = anchor
        ? parseFloat(getComputedStyle(anchor).scrollMarginTop)
        : 0;
      return { element, lines, sheet, edge };
    },
  ).reverse();
  const unit = bounds.width / 144;
  const limit = innerHeight - bounds.height - 4;
  let lastY = NaN;
  const blocks: [number, number][] = [];
  return (y: number, travel: number) => {
    if (y !== lastY) {
      lastY = y;
      blocks.length = 0;
      // A later sticky page covers the content beneath its top edge.
      let bottom = innerHeight;
      for (const { element, lines, sheet, edge } of sections) {
        const visibleTop = Math.max(edge, sheet.getBoundingClientRect().top);
        if (visibleTop >= bottom) continue;
        const top = element.getBoundingClientRect().top;
        for (const [from, to] of lines) {
          if (to + top <= visibleTop || from + top >= bottom) continue;
          blocks.push([
            Math.max(visibleTop, top + from) - bounds.height - 2,
            Math.min(bottom, top + to) + 3,
          ]);
        }
        bottom = visibleTop;
      }
      blocks.sort((a, b) => a[0] - b[0]);
    }
    const desired = bounds.top + travel * unit;
    return (clearTop(desired, limit, blocks) - bounds.top) / unit;
  };
}
