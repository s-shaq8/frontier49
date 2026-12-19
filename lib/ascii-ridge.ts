// A coastal-mountain ridgeline in ASCII, generated once at build time.
// Rendered twice side by side and scrolled for a slow, endless pan.
function ridge(width: number, rows: number): string {
  const h = (x: number) =>
    rows * 0.55 +
    Math.sin(x / 11) * rows * 0.22 +
    Math.sin(x / 4.3 + 1.7) * rows * 0.12 +
    Math.sin(x / 23 + 0.4) * rows * 0.25;
  const lines: string[] = [];
  for (let r = 0; r < rows; r++) {
    let line = "";
    for (let x = 0; x < width; x++) {
      const top = rows - h(x);
      const slope = h(x + 1) - h(x - 1);
      if (r < Math.floor(top)) line += " ";
      else if (r === Math.floor(top)) line += slope > 0.35 ? "/" : slope < -0.35 ? "\\" : "^";
      else line += (x + r) % 3 === 0 ? ":" : (x * 7 + r) % 5 === 0 ? "·" : ".";
    }
    lines.push(line);
  }
  return lines.join("\n");
}

export const ASCII_RIDGE = ridge(220, 9);
