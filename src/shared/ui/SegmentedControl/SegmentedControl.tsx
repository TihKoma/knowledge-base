import { Button } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type ReactNode, useEffect, useRef } from 'react';

import s from './SegmentedControl.module.scss';

export type TSegmentedControlOption<T extends string | number | null> = {
  value: T;
  content: ReactNode;
  title?: string;
};

type TSegmentedControlProps<T extends string | number | null> = {
  className?: string;
  options: TSegmentedControlOption<T>[];
  value?: T;
  onChange?: (value: T) => void;
  size?: 's' | 'm' | 'l';
  width?: 'auto' | 'max';
};

export const SegmentedControl = <T extends string | number | null>(props: TSegmentedControlProps<T>) => {
  const { className, options, value, onChange, size = 'm', width = 'auto' } = props;
  const containerRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    requestAnimationFrame(() => {
      const container = containerRef.current;
      const indicator = indicatorRef.current;
      const activeElement = container?.querySelector(`[data-value="${String(value)}"]`);

      if (container && indicator && activeElement instanceof HTMLElement) {
        indicator.style.left = `${activeElement.offsetLeft}px`;
        indicator.style.width = `${activeElement.offsetWidth}px`;
      }
    });
  }, [value, size]);

  return (
    <div
      className={clsx(s.container, className, {
        [s.widthMax]: width === 'max',
        [s.widthAuto]: width === 'auto',
        [s.sizeS]: size === 's',
        [s.sizeM]: size === 'm',
        [s.sizeL]: size === 'l',
      })}
      ref={containerRef}
    >
      <div className={s.indicator} ref={indicatorRef} />

      {options.map((option) => {
        const isActive = option.value === value;

        return (
          <Button
            key={String(option.value)}
            type={'button'}
            view={isActive ? 'flat' : 'flat-secondary'}
            data-value={String(option.value)}
            className={s.option}
            onClick={() => onChange?.(option.value)}
            title={option.title}
          >
            {option.content}
          </Button>
        );
      })}
    </div>
  );
};
