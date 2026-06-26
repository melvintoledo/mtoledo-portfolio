// Single source of truth for the page grid.
//
// The hero's faint base grid and the global cursor spotlight both render from
// these values so their 1px lines land on the exact same pixel grid — same cell
// size, same color, same viewport phase. That's what lets the spotlight simply
// *brighten* the existing hero lines instead of drawing a second, offset grid.
//
// Phase note: the spotlight layer is `position: fixed; inset: 0`, so its grid is
// anchored to the viewport at (0,0). The hero base grid stays `position:
// absolute` (so it clips to the hero and scrolls away) but uses
// `background-attachment: fixed`, which anchors *its* grid to the viewport at
// (0,0) too — so both are guaranteed in phase.

/** Cell size in px. Used by BOTH the hero base grid and the spotlight. */
export const GRID_CELL = 44;

/** Line color. Identical for both layers so they overlap exactly, not visibly. */
export const GRID_LINE = "var(--border)";

/** The two 1px lines that make the grid. */
export const gridBackgroundImage = (color: string = GRID_LINE) =>
  `linear-gradient(to right, ${color} 1px, transparent 1px),` +
  `linear-gradient(to bottom, ${color} 1px, transparent 1px)`;
