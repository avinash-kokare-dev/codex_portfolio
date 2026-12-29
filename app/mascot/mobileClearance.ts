// Cache line boxes relative to their sticky sheet. A short line leaves room
// for the full character even when the paragraph itself spans the screen.
export function measureClearance(bounds: DOMRect) {
  const range = document.createRange();
  const sheets = Array.from(
    document.querySelectorAll("[data-content]"),
    (sheet) => {
      const origin = sheet.getBoundingClientRect().top;
      const obstacles: { top: number; bottom: number; scale: number }[] = [];
      function add(rect: DOMRect) {
        if (!rect.width || rect.right < bounds.left - 2) return;
        obstacles.push({
          top: rect.top - origin,
          bottom: rect.bottom - origin,
          scale: Math.max(0.44, (bounds.right - rect.right - 2) / bounds.width),
        });
      }
      const walker = document.createTreeWalker(sheet, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (
          !node.textContent?.trim() ||
          node.parentElement?.closest("svg,textarea")
        )
          continue;
        range.selectNodeContents(node);
        for (const rect of range.getClientRects()) add(rect);
      }
      for (const el of sheet.querySelectorAll(
        "a,button,input,textarea,summary,li",
      )) {
        add(el.getBoundingClientRect());
      }
      return { sheet, obstacles, top: origin };
    },
  );
  let lastY = NaN;
  return (y: number, travel: number) => {
    const center = bounds.top + ((travel + 100) * bounds.width) / 144;
    let scale = 1;
    for (const item of sheets) {
      if (lastY !== y) item.top = item.sheet.getBoundingClientRect().top;
      const local = center - item.top;
      for (const box of item.obstacles) {
        const gap = Math.max(box.top - local, local - box.bottom, 0);
        // Ease into the gutter before the body reaches an occupied line.
        scale = Math.min(
          scale,
          box.scale + Math.max(0, gap - bounds.height / 2) / 48,
        );
      }
    }
    lastY = y;
    return scale;
  };
}
