import { Button, Icon } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import Collapse from 'rc-collapse';
import { type ReactNode } from 'react';

import Arrow from 'shared/icons/chewron-down_18.svg?react';

import { motion } from './motion';

import s from './Accordion.module.scss';

export type TAccordionItem<T extends string> = {
  id: T;
  label: ReactNode;
  children: ReactNode;
};

export type TAccordionProps<T extends string> = {
  className?: string;
  items: TAccordionItem<T>[];
};

export const Accordion = <T extends string>(props: TAccordionProps<T>) => {
  const { className, items } = props;

  return (
    <Collapse
      className={clsx(s.accordion, className)}
      items={items}
      openMotion={motion}
      // Плохая типизация в либе
      /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
      expandIcon={(params: any) => {
        return (
          <Button view={'flat'} size={'s'}>
            <Icon data={Arrow} size={16} className={clsx(s.arrow, { [s.arrowExpanded]: params.isActive })} />
          </Button>
        );
      }}
    />
  );
};
