import type { TGameConfig, TGameState, TPipe } from './types';

export const createState = (cfg: TGameConfig): TGameState => ({
  width: cfg.baseWidth,
  height: cfg.baseHeight,
  beeX: 0,
  beeY: 0,
  beeVy: 0,
  pipes: [],
  spawnTimer: 0,
  score: 0,
  started: false,
  gameOver: false,
  lastTime: 0,
});

export const randomGapY = (state: TGameState, cfg: TGameConfig) => {
  const min = cfg.padding + cfg.pipeGap / 2;
  const max = state.height - cfg.padding - cfg.pipeGap / 2;

  return min + Math.random() * (max - min);
};

export const resetState = (state: TGameState, cfg: TGameConfig) => {
  state.beeX = state.width * 0.32;
  state.beeY = state.height * 0.5;
  state.beeVy = 0;
  state.pipes = [{ x: state.width + 80, gapY: randomGapY(state, cfg), scored: false }];
  state.spawnTimer = cfg.pipeSpacing / cfg.speed;
  state.score = 0;
  state.started = false;
  state.gameOver = false;
  state.lastTime = 0;
};

export const hitPipe = (state: TGameState, cfg: TGameConfig, pipe: TPipe) => {
  const r = cfg.beeRadius;
  const hitX = state.beeX + r > pipe.x && state.beeX - r < pipe.x + cfg.pipeWidth;
  const hitY = state.beeY - r < pipe.gapY - cfg.pipeGap / 2 || state.beeY + r > pipe.gapY + cfg.pipeGap / 2;

  return hitX && hitY;
};
