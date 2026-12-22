import { prefersReducedMotion } from "../utils/motion";
import { drawFigure, type Figure } from "./figures";

/** x, y and width in CSS pixels. Figures keep a 4:3 shape. */
export type Box = [x: number, y: number, width: number];

export const pixelRatio = () => Math.min(window.devicePixelRatio || 1, 2);

/** Dot centres on a screen rotated 15 degrees, stored as x, y pairs. */
export function makeGrid(width: number, height: number, step: number) {
  const points: number[] = [];
  const cos = Math.cos(Math.PI / 12);
  const sin = Math.sin(Math.PI / 12);
  const reach = Math.ceil((width + height) / (2 * step)) + 2;
  for (let i = -reach; i <= reach; i++) {
    for (let j = -reach; j <= reach; j++) {
      const x = width / 2 + (i * cos - j * sin) * step;
      const y = height / 2 + (i * sin + j * cos) * step;
      if (x > 0 && x < width && y > 0 && y < height) points.push(x, y);
    }
  }
  return Float32Array.from(points);
}

/** Turns a figure into one dot radius per grid point. */
export function sampleFigure(
  figure: Figure, width: number, height: number, grid: Float32Array, step: number, [x, y, w]: Box,
) {
  const radii = new Float32Array(grid.length / 2);
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.ceil(width));
  canvas.height = Math.max(1, Math.ceil(height));
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return radii;
  context.translate(x, y);
  context.scale(w / 200, w / 200);
  drawFigure(context, figure);
  const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < radii.length; i++) {
    const pixel = Math.floor(grid[i * 2 + 1]) * canvas.width + Math.floor(grid[i * 2]);
    radii[i] = Math.sqrt(data[pixel * 4 + 3] / 255) * step * 0.6;
  }
  return radii;
}

export function drawDots(
  context: CanvasRenderingContext2D, grid: Float32Array, radii: Float32Array, scale: number, colour: string,
  include?: (index: number) => boolean,
) {
  context.fillStyle = colour;
  context.beginPath();
  for (let i = 0; i < radii.length; i++) {
    const radius = radii[i] * scale;
    if (radius < 0.25 || (include && !include(i))) continue;
    const x = grid[i * 2];
    const y = grid[i * 2 + 1];
    context.moveTo(x + radius, y);
    context.arc(x, y, radius, 0, Math.PI * 2);
  }
  context.fill();
}

export interface Scene {
  figure: Figure;
  colour: string;
  box: (width: number, height: number) => Box;
}

const SWEEP = 220;
const DURATION = 1350;

/** Full-width stage. A laser line crosses the plate and re-images it from one scene to the next. */
export class HalftoneStage {
  private grid = new Float32Array();
  private radii = new Float32Array();
  private width = 0;
  private height = 0;
  private step = 9;
  private frame = 0;
  private colour = "";

  constructor(private canvas: HTMLCanvasElement) {}

  resize() {
    this.width = this.canvas.clientWidth;
    this.height = this.canvas.clientHeight;
    const ratio = pixelRatio();
    this.canvas.width = this.width * ratio;
    this.canvas.height = this.height * ratio;
    this.step = this.width >= 900 ? 13 : 8.5;
    this.grid = makeGrid(this.width, this.height, this.step);
    this.radii = new Float32Array(this.grid.length / 2);
  }

  show(scene: Scene, instant = false) {
    const context = this.canvas.getContext("2d");
    if (!context || !this.width || !this.height) return;
    cancelAnimationFrame(this.frame);

    const { grid, radii, width, height } = this;
    const from = radii.slice();
    const to = sampleFigure(scene.figure, width, height, grid, this.step, scene.box(width, height));
    const oldColour = this.colour || scene.colour;
    this.colour = scene.colour;
    const exposed = new Uint8Array(radii.length);
    const ratio = pixelRatio();

    const render = (progress: number) => {
      const line = progress * (width + SWEEP);
      for (let i = 0; i < radii.length; i++) {
        const t = Math.max(0, Math.min(1, (line - grid[i * 2]) / SWEEP));
        radii[i] = from[i] + (to[i] - from[i]) * t * t * (3 - 2 * t);
        exposed[i] = t > 0.45 ? 1 : 0;
      }
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width, height);
      if (progress < 1) drawDots(context, grid, radii, 1, oldColour, (i) => !exposed[i]);
      drawDots(context, grid, radii, 1, scene.colour, (i) => Boolean(exposed[i]));
      if (progress < 1) {
        context.fillStyle = "#ff4b54";
        context.fillRect(line - 60, 0, 2, height);
      }
    };

    if (instant || prefersReducedMotion()) {
      render(1);
      return;
    }
    let started: number | undefined;
    const tick = (time: number) => {
      started ??= time;
      const progress = Math.min(1, (time - started) / DURATION);
      render(progress);
      if (progress < 1) this.frame = requestAnimationFrame(tick);
    };
    this.frame = requestAnimationFrame(tick);
  }

  destroy() {
    cancelAnimationFrame(this.frame);
  }
}
