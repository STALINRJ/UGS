import type { Product } from "../data/products";

export type Figure =
  | "mark" | "platesetter" | "processor" | "gear" | "pump" | "disc"
  | "heater" | "roller" | "screen" | "signal" | "blanket";

/* Simplified trace of the UGS mark, for the halftone illustration only. The logo files stay the official logo. */
const MARK =
  "M459 49L385 202L481 223C440 360 300 490 183 493C120 493 97 430 100 369C115 415 135 437 165 437C235 437 320 350 370 265L289 250Z" +
  "M252 160C190 265 147 330 147 357C150 400 190 400 291 343C240 390 190 421 155 420C115 415 110 370 125 325C145 270 190 220 240 153Z" +
  "M250 104L288 126L277 152L258 161L238 152L236 125Z" +
  "M262 107L274 90L280 94L268 113ZM280 117L289 101L295 105L286 122Z";

type Context = CanvasRenderingContext2D;

function rect(c: Context, x: number, y: number, w: number, h: number, tone: number) {
  c.clearRect(x, y, w, h);
  c.fillStyle = `rgba(0,0,0,${tone})`;
  c.fillRect(x, y, w, h);
}

function disc(c: Context, x: number, y: number, radius: number, tone: number) {
  c.beginPath();
  c.arc(x, y, radius, 0, Math.PI * 2);
  c.globalCompositeOperation = "destination-out";
  c.fillStyle = "#000";
  c.fill();
  c.globalCompositeOperation = "source-over";
  c.fillStyle = `rgba(0,0,0,${tone})`;
  c.fill();
}

function teeth(c: Context, x: number, y: number, count: number, radius: number, w: number, h: number) {
  for (let i = 0; i < count; i++) {
    c.save();
    c.translate(x, y);
    c.rotate((i * Math.PI * 2) / count);
    c.fillStyle = "#000";
    c.fillRect(-w / 2, -radius, w, h);
    c.restore();
  }
}

/** Generic drawings on a 200 x 150 field. Darker tone becomes a larger dot. None depicts a specific model. */
export function drawFigure(c: Context, figure: Figure) {
  switch (figure) {
    case "mark":
      c.save();
      c.translate(14, 0);
      c.scale(0.29, 0.29);
      c.fillStyle = "#000";
      c.fill(new Path2D(MARK));
      c.restore();
      break;
    case "platesetter":
      rect(c, 20, 48, 140, 74, 0.62);
      rect(c, 20, 38, 140, 11, 1);
      rect(c, 30, 58, 70, 34, 0.14);
      rect(c, 30, 72, 70, 5, 0.8);
      rect(c, 110, 58, 40, 34, 0.95);
      rect(c, 20, 108, 140, 14, 0.85);
      rect(c, 160, 74, 30, 7, 0.55);
      rect(c, 116, 14, 30, 20, 1);
      rect(c, 120, 18, 22, 12, 0.25);
      rect(c, 129, 34, 4, 5, 1);
      rect(c, 28, 122, 14, 9, 1);
      rect(c, 138, 122, 14, 9, 1);
      break;
    case "processor":
      rect(c, 10, 62, 180, 46, 0.6);
      rect(c, 10, 54, 180, 9, 1);
      [34, 60, 86, 112, 138, 164].forEach((x, i) => disc(c, x, 84, 10, i % 2 ? 0.95 : 0.2));
      rect(c, 22, 108, 10, 20, 1);
      rect(c, 168, 108, 10, 20, 1);
      rect(c, 2, 72, 10, 6, 0.8);
      rect(c, 188, 72, 10, 6, 0.8);
      break;
    case "gear":
      teeth(c, 86, 78, 14, 62, 14, 18);
      disc(c, 86, 78, 50, 0.85);
      disc(c, 86, 78, 32, 0.3);
      disc(c, 86, 78, 13, 1);
      teeth(c, 154, 42, 10, 32, 10, 12);
      disc(c, 154, 42, 23, 0.7);
      disc(c, 154, 42, 8, 0.08);
      break;
    case "pump":
      rect(c, 28, 52, 84, 58, 0.7);
      [38, 52, 66, 80, 94].forEach((x) => rect(c, x, 52, 5, 58, 1));
      disc(c, 136, 80, 34, 0.9);
      disc(c, 136, 80, 19, 0.25);
      rect(c, 128, 20, 16, 32, 0.8);
      rect(c, 20, 110, 152, 9, 1);
      break;
    case "disc":
      [60, 48, 36, 24, 12].forEach((radius, i) => disc(c, 100, 75, radius, i % 2 ? 0.2 : 0.9));
      break;
    case "heater":
      rect(c, 30, 30, 140, 92, 0.4);
      for (let i = 0; i < 5; i++) rect(c, 42, 40 + i * 16, 116, 8, 1);
      rect(c, 14, 68, 18, 8, 0.9);
      rect(c, 168, 68, 18, 8, 0.9);
      break;
    case "roller":
      rect(c, 24, 58, 152, 36, 0.65);
      for (let i = 0; i < 16; i++) rect(c, 26 + i * 9.4, 50, 3, 52, 1);
      rect(c, 6, 70, 190, 11, 0.95);
      break;
    case "screen":
      rect(c, 36, 18, 128, 84, 0.95);
      rect(c, 44, 26, 112, 68, 0.18);
      rect(c, 52, 36, 50, 48, 0.7);
      rect(c, 110, 36, 38, 6, 0.8);
      rect(c, 110, 50, 30, 6, 0.5);
      rect(c, 110, 64, 38, 6, 0.8);
      rect(c, 92, 102, 16, 14, 0.8);
      rect(c, 66, 116, 68, 8, 1);
      break;
    case "signal":
      for (let x = 4; x < 196; x += 6) {
        const fault = x > 92 && x < 116;
        const height = 8 + 44 * Math.abs(Math.sin(x / 11)) * (fault ? 0.12 : 1);
        rect(c, x, 75 - height, 4, height * 2, x > 116 ? 0.9 : 0.55);
      }
      break;
    case "blanket":
      disc(c, 58, 75, 46, 0.9);
      disc(c, 58, 75, 30, 0.3);
      disc(c, 58, 75, 12, 1);
      rect(c, 100, 86, 92, 35, 0.6);
      break;
  }
}

/** Shown only when a product photo is missing or fails to load. */
export function fallbackFigure(product: Product): Figure {
  if (/pump/i.test(product.title)) return "pump";
  if (/filter|spinner/i.test(product.title)) return "disc";
  if (/heater/i.test(product.title)) return "heater";
  if (/brush/i.test(product.title)) return "roller";
  const byCategory: Record<string, Figure> = {
    CTP: "platesetter",
    PROCESSOR: "processor",
    CONSUMABLES: "blanket",
    SOFTWARE: "screen",
  };
  return byCategory[product.cat] ?? "gear";
}
