/** Draws a halftone, the dot pattern every printed picture is made of, as an SVG image address.
    `size` gives each dot's radius from 0 to 1 for a position from 0 to 1 across and down. */
export function halftone(columns: number, rows: number, color: string, size: (x: number, y: number) => number) {
  let dots = "";
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const x = column + (row % 2) / 2;
      const radius = Math.max(0, Math.min(1, size(x / columns, row / rows))) * 0.52;
      if (radius > 0.04) dots += `<circle cx="${x + 0.5}" cy="${(row + 0.5) * 0.87}" r="${radius.toFixed(2)}"/>`;
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${columns + 0.5} ${rows * 0.87}" fill="${color}">${dots}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
