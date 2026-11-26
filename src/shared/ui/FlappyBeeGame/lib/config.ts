import type { TGameConfig } from './types';

export const createConfig = (): TGameConfig => ({
  baseWidth: 560,
  baseHeight: 320,
  minWidth: 320,
  beeRadius: 14,
  pipeWidth: 64,
  pipeGap: 110,
  pipeSpacing: 240,
  speed: 220,
  gravity: 1800,
  flap: -420,
  padding: 64,
  scoreSwitch: 25,
});
