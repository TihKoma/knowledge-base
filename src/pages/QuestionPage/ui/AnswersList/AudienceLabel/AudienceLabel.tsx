import { Icon, type IconProps, Label, type LabelProps, Popover, Text } from '@gravity-ui/uikit';
import { type FC } from 'react';

import { TEST_ID } from 'shared/constants/testId';

import s from './AudienceLabel.module.scss';

export type TAudienceLabelProps = {
  extraCount: number;
  names: string[];
  label: string;
  theme?: LabelProps['theme'];
  icon?: IconProps['data'];
  testId?: string;
};

export const AudienceLabel: FC<TAudienceLabelProps> = ({ extraCount, names, label, theme, icon, testId }) => {
  const content = (
    <div className={s.audienceLabelWrapper} onMouseDown={(event) => event.preventDefault()}>
      <Label
        className={s.label}
        theme={theme}
        size={'xs'}
        icon={icon ? <Icon data={icon} size={12} /> : undefined}
        value={extraCount ? `+${extraCount}` : undefined}
        qa={testId}
      >
        {label}
      </Label>
    </div>
  );

  if (extraCount < 1) {
    return content;
  }

  return (
    <Popover
      closeDelay={1000}
      content={
        <div
          className={s.audienceLabelPopup}
          data-qa={TEST_ID.questionPage.audienceLabelPopup}
          onClick={(event) => event.stopPropagation()}
        >
          {names.map((name) => (
            <Text variant={'body-1'} key={name}>
              {name}
            </Text>
          ))}
        </div>
      }
    >
      {content}
    </Popover>
  );
};
