const DESKTOP_MAX_VISIBLE = 6;
const MOBILE_MAX_VISIBLE = 4;

function getSafeRatio(item) {
  if (!item?.width || !item?.height || item.height <= 0) return 4 / 3;
  return Math.min(Math.max(item.width / item.height, 0.55), 2.0);
}

function leaf(item, index) {
  return {
    type: "leaf",
    item,
    index,
    ratio: getSafeRatio(item),
  };
}

function row(children, weights) {
  return {
    type: "row",
    children,
    weights: weights ?? children.map((child) => child.ratio),
  };
}

function col(children, weights) {
  return {
    type: "col",
    children,
    weights: weights ?? children.map((child) => 1 / child.ratio),
  };
}

function buildDesktopTree(items) {
  const leaves = items.map((item, idx) => leaf(item, idx));
  const [a, b, c, d, e, f] = leaves;

  switch (leaves.length) {
    case 1:
      return a;

    case 2:
      return row([a, b], [a.ratio, b.ratio]);

    case 3:
      return row(
        [a, col([b, c], [1, 1])],
        [Math.max(a.ratio, 1.05), Math.max((b.ratio + c.ratio) * 0.38, 0.85)]
      );

    case 4:
      return row(
        [a, col([b, row([c, d], [1, 1])], [1.08, 0.92])],
        [1.05, 1]
      );

    case 5:
      return row(
        [
          col([a, b], [1.15, 0.85]),
          c,
          col([d, e], [0.85, 1.15]),
        ],
        [0.82, 1.18, 0.82]
      );

    default: {
      // Check if an early item (index 3 or 4) is tall/portrait so it can anchor a full-height column
      const portraitIdx = leaves.findIndex(
        (entry, idx) => idx >= 2 && idx <= 4 && entry.ratio < 0.9
      );

      if (portraitIdx === 4) {
        return row(
          [
            col([a, row([b, c], [1, 1])], [1.15, 0.85]),
            e,
            col([d, f], [1.05, 0.95]),
          ],
          [1.15, 0.85, 1.05]
        );
      }

      if (portraitIdx === 3) {
        return row(
          [
            col([a, row([b, c], [1, 1])], [1.15, 0.85]),
            d,
            col([e, f], [0.95, 1.05]),
          ],
          [1.15, 0.85, 1.05]
        );
      }

      return row(
        [
          col([a, row([b, c], [1, 1])], [1.15, 0.85]),
          col([d, e], [0.9, 1.1]),
          f,
        ],
        [1.12, 0.98, 0.92]
      );
    }
  }
}

function buildMobileTree(items) {
  const leaves = items.map((item, idx) => leaf(item, idx));
  const [a, b, c, d] = leaves;

  switch (leaves.length) {
    case 1:
      return a;

    case 2:
      return col([a, b], [1, 1]);

    case 3:
      return col([a, row([b, c], [1, 1])], [1.2, 1]);

    default:
      return row(
        [
          col([a, c], [1.18, 0.82]),
          col([b, d], [0.85, 1.15]),
        ],
        [1, 1]
      );
  }
}

export function buildBoundedGalleryLayout(items, isMobile = false) {
  if (!Array.isArray(items) || items.length === 0) {
    return {
      tree: null,
      visibleCount: 0,
      remainingCount: 0,
    };
  }

  const maxVisible = isMobile ? MOBILE_MAX_VISIBLE : DESKTOP_MAX_VISIBLE;
  const visibleItems = items.slice(0, maxVisible);
  const remainingCount = Math.max(0, items.length - visibleItems.length);

  return {
    tree: isMobile ? buildMobileTree(visibleItems) : buildDesktopTree(visibleItems),
    visibleCount: visibleItems.length,
    remainingCount,
  };
}
