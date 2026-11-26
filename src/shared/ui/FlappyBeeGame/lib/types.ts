export type TPipe = { x: number; gapY: number; scored: boolean };

export type TGameConfig = {
  baseWidth: number;
  baseHeight: number;
  minWidth: number;
  beeRadius: number;
  pipeWidth: number;
  pipeGap: number;
  pipeSpacing: number;
  speed: number;
  gravity: number;
  flap: number;
  padding: number;
  scoreSwitch: number;
};

export type TGameState = {
  width: number;
  height: number;
  beeX: number;
  beeY: number;
  beeVy: number;
  pipes: TPipe[];
  spawnTimer: number;
  score: number;
  started: boolean;
  gameOver: boolean;
  lastTime: number;
};
