import { resetState } from './state';
import type { TGameConfig, TGameState } from './types';

export const resizeCanvas = (
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
  state: TGameState,
  cfg: TGameConfig,
) => {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(cfg.minWidth, Math.floor(rect.width));
  const height = Math.floor(width * (cfg.baseHeight / cfg.baseWidth));

  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  canvas.style.height = `${height}px`;
  state.width = width;
  state.height = height;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  resetState(state, cfg);
};
