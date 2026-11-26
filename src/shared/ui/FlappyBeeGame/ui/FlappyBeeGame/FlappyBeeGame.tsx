import { clsx } from 'clsx';
import { type FC, useRef } from 'react';

import { useFlappyBeeGame, useTranslationFlappyBeeGame } from '../../lib';

import s from './FlappyBeeGame.module.scss';

type TFlappyBeeGameProps = {
  className?: string;
  hint?: string;
  ariaLabel?: string;
};

export const FlappyBeeGame: FC<TFlappyBeeGameProps> = ({ className, hint, ariaLabel = 'Flappy Bee' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { t } = useTranslationFlappyBeeGame();

  useFlappyBeeGame(canvasRef);

  return (
    <div className={clsx(s.wrap, className)}>
      <canvas ref={canvasRef} className={s.canvas} aria-label={ariaLabel} role={'img'} />
      <div className={s.hint}>{hint ?? t('hint')}</div>
    </div>
  );
};
