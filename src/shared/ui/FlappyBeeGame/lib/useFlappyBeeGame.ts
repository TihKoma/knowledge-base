import { type RefObject, useEffect } from 'react';

import logoUrl from 'static/logo.png';

import { t } from './FlappyBeeGame.i18n';
import { resizeCanvas } from './canvas';
import { createConfig } from './config';
import { startOrFlap, updateState } from './engine';
import { drawBackground, drawBee, drawOverlay, drawPipes, drawScore } from './render';
import { createState } from './state';

export const useFlappyBeeGame = (canvasRef: RefObject<HTMLCanvasElement | null>) => {
  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    const cfg = createConfig();
    const state = createState(cfg);
    const beeImage = new Image();

    beeImage.src = logoUrl;

    let rafId = 0;

    const draw = () => {
      ctx.clearRect(0, 0, state.width, state.height);
      drawBackground(ctx, state);
      drawPipes(ctx, state, cfg);
      drawBee(ctx, state, cfg, beeImage);
      drawScore(ctx, state);

      if (!state.started) {
        drawOverlay(ctx, state, t('startMessage'));
      } else if (state.gameOver) {
        drawOverlay(ctx, state, t('gameOver'), t('restartMessage'));
      }
    };

    const step = (time: number) => {
      if (!state.lastTime) state.lastTime = time;

      const dt = Math.min(0.033, (time - state.lastTime) / 1000);

      state.lastTime = time;
      updateState(state, cfg, dt);
      draw();
      rafId = requestAnimationFrame(step);
    };

    const onPointer = () => startOrFlap(state, cfg);
    const onResize = () => resizeCanvas(canvas, ctx, state, cfg);
    const resizeObserver = new ResizeObserver(onResize);

    resizeObserver.observe(canvas);
    canvas.addEventListener('pointerdown', onPointer);

    onResize();
    rafId = requestAnimationFrame(step);

    return () => {
      resizeObserver.disconnect();
      canvas.removeEventListener('pointerdown', onPointer);
      cancelAnimationFrame(rafId);
    };
  }, [canvasRef]);
};
