import { Icon, type IconProps, Text, type TextProps } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC, type ReactNode } from 'react';

import s from './Answer.module.scss';

export type TAnswerLabelProps = {
  label: string;
  icon?: IconProps['data'];
  isEditMode?: boolean;
  isRequired?: boolean;
  view?: 'default' | 'header';
  after?: ReactNode;
};

export const AnswerLabel: FC<TAnswerLabelProps> = (props) => {
  const { label, icon, isEditMode, isRequired, view = 'default', after } = props;
  const isHeaderView = view === 'header';
  const textVariant: TextProps['variant'] = isHeaderView ? 'subheader-2' : 'body-short';

  return (
    <div className={clsx(s.label, { [s.labelViewHeader]: isHeaderView })}>
      {icon ? <Icon data={icon} size={12} /> : null}
      <Text variant={textVariant}>{label}</Text>

      {isEditMode && isRequired ? (
        <Text variant={textVariant} color={'danger'}>
          *
        </Text>
      ) : null}

      {after ? <div className={s.labelAfter}>{after}</div> : null}
    </div>
  );
};
