import { t } from './FlappyBeeGame.i18n';
import type { TGameConfig, TGameState } from './types';

export const drawBackground = (ctx: CanvasRenderingContext2D, state: TGameState) => {
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.beginPath();
  ctx.arc(state.width * 0.75, state.height * 0.22, 24, 0, Math.PI * 2);
  ctx.arc(state.width * 0.82, state.height * 0.23, 18, 0, Math.PI * 2);
  ctx.arc(state.width * 0.7, state.height * 0.28, 18, 0, Math.PI * 2);
  ctx.fill();
};

export const drawScore = (ctx: CanvasRenderingContext2D, state: TGameState) => {
  ctx.fillStyle = '#1b1b1b';
  ctx.font = '700 18px var(--g-font-family-text, sans-serif)';
  ctx.fillText(`${t('score')}: ${state.score}`, 16, 24);
};

export const drawOverlay = (ctx: CanvasRenderingContext2D, state: TGameState, title: string, subtitle?: string) => {
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.fillRect(0, 0, state.width, state.height);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.font = '700 18px var(--g-font-family-text, sans-serif)';
  ctx.fillText(title, state.width / 2, state.height / 2);

  if (subtitle) {
    ctx.font = '400 14px var(--g-font-family-text, sans-serif)';
    ctx.fillText(subtitle, state.width / 2, state.height / 2 + 20);
  }

  ctx.textAlign = 'left';
};

export const drawBee = (
  ctx: CanvasRenderingContext2D,
  state: TGameState,
  cfg: TGameConfig,
  beeImage: HTMLImageElement,
) => {
  if (!beeImage.complete) return;

  const size = cfg.beeRadius * 2.4;
  const half = size / 2;

  ctx.save();
  ctx.translate(state.beeX, state.beeY);
  ctx.scale(-1, 1);
  ctx.drawImage(beeImage, -half, -half, size, size);
  ctx.restore();
};

const drawHoneycomb = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) => {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  ctx.fillStyle = '#f4b400';
  ctx.strokeStyle = '#c27c00';
  ctx.lineWidth = 2;
  ctx.fillRect(x, y, w, h);
  ctx.strokeRect(x, y, w, h);

  const hex = 10;
  const hStep = hex * 1.5;
  const vStep = Math.sqrt(3) * hex;
  const cols = Math.ceil(w / hStep) + 2;
  const rows = Math.ceil(h / vStep) + 2;

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
  ctx.lineWidth = 1.2;

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const cx = x + col * hStep + (row % 2 ? hStep / 2 : 0);
      const cy = y + row * vStep;

      ctx.beginPath();
      for (let i = 0; i < 6; i += 1) {
        const angle = (Math.PI / 3) * i + Math.PI / 6;
        const px = cx + hex * Math.cos(angle);
        const py = cy + hex * Math.sin(angle);

        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    }
  }

  ctx.restore();
};

const drawFlowers = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) => {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  ctx.fillStyle = '#8ad26a';
  ctx.strokeStyle = '#2b7b35';
  ctx.lineWidth = 2;
  ctx.fillRect(x, y, w, h);
  ctx.strokeRect(x, y, w, h);

  const count = Math.max(3, Math.floor(h / 40));

  for (let i = 0; i < count; i += 1) {
    const cx = x + w * 0.5 + (i % 2 ? 8 : -8);
    const cy = y + (i + 1) * (h / (count + 1));
    const petal = 6;

    ctx.fillStyle = '#ffd24d';
    for (let p = 0; p < 6; p += 1) {
      const angle = (Math.PI * 2 * p) / 6;

      ctx.beginPath();
      ctx.ellipse(cx + petal * Math.cos(angle), cy + petal * Math.sin(angle), 5, 3, angle, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#ff8f00';
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
};

export const drawPipes = (ctx: CanvasRenderingContext2D, state: TGameState, cfg: TGameConfig) => {
  const useHoney = Math.floor(state.score / cfg.scoreSwitch) % 2 === 0;
  const drawBlock = useHoney ? drawHoneycomb : drawFlowers;

  for (const pipe of state.pipes) {
    const topHeight = pipe.gapY - cfg.pipeGap / 2;
    const bottomY = pipe.gapY + cfg.pipeGap / 2;

    drawBlock(ctx, pipe.x, 0, cfg.pipeWidth, topHeight);
    drawBlock(ctx, pipe.x, bottomY, cfg.pipeWidth, state.height - bottomY);
  }
};
