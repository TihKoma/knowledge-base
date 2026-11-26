import { hitPipe, randomGapY, resetState } from './state';
import type { TGameConfig, TGameState } from './types';

export const updateState = (state: TGameState, cfg: TGameConfig, dt: number) => {
  if (state.gameOver || !state.started) return;

  state.beeVy += cfg.gravity * dt;
  state.beeY += state.beeVy * dt;

  if (state.beeY - cfg.beeRadius < 0 || state.beeY + cfg.beeRadius > state.height) {
    state.gameOver = true;
  }

  state.spawnTimer -= dt;

  if (state.spawnTimer <= 0) {
    state.pipes.push({ x: state.width + cfg.pipeWidth, gapY: randomGapY(state, cfg), scored: false });
    state.spawnTimer = cfg.pipeSpacing / cfg.speed;
  }

  for (const pipe of state.pipes) {
    pipe.x -= cfg.speed * dt;

    if (!pipe.scored && pipe.x + cfg.pipeWidth < state.beeX - cfg.beeRadius) {
      pipe.scored = true;
      state.score += 1;
    }

    if (hitPipe(state, cfg, pipe)) state.gameOver = true;
  }

  state.pipes = state.pipes.filter((pipe) => pipe.x + cfg.pipeWidth > -20);
};

export const startOrFlap = (state: TGameState, cfg: TGameConfig) => {
  if (!state.started) {
    state.started = true;
    state.beeVy = cfg.flap;

    return;
  }

  if (state.gameOver) {
    resetState(state, cfg);

    return;
  }

  state.beeVy = cfg.flap;
};
