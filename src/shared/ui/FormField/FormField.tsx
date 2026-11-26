import { Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC, type ReactNode } from 'react';

import { TEST_ID } from 'shared/constants/testId';

import s from './FormField.module.scss';

type TFormFieldProps = {
  className?: string;
  label: string;
  after?: ReactNode;
  children: ReactNode;
};

export const FormField: FC<TFormFieldProps> = (props) => {
  const { className, label, after, children } = props;

  return (
    <div className={clsx(s.container, className)} data-qa={TEST_ID.formField}>
      <div className={s.labelRow}>
        <Text variant={'subheader-1'} className={s.label}>
          {label}
        </Text>
        {after ? <div className={s.labelAfter}>{after}</div> : null}
      </div>

      {children}
    </div>
  );
};
