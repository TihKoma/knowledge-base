import { ArrowUpRightFromSquare } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';
import { type MouseEvent } from 'react';

import ChevronDownIcon from 'shared/icons/chewron-down_18.svg?react';

import { useTranslation } from '../../../lib';

import s from './AnswerItem.module.scss';

type TAnswerActionsProps = {
  isExpanded: boolean;
  onToggleExpanded: (event: MouseEvent) => void;
  onOpenDrawer: (event: MouseEvent) => void;
};

export const AnswerActions = (props: TAnswerActionsProps) => {
  const { isExpanded, onToggleExpanded, onOpenDrawer } = props;
  const { t } = useTranslation();

  return (
    <div className={s.actions}>
      <Button view={'flat'} size={'s'} onClick={onOpenDrawer} title={t('openInDrawer')}>
        <Icon data={ArrowUpRightFromSquare} size={14} />
      </Button>
      <Button
        view={'flat'}
        size={'s'}
        onClick={onToggleExpanded}
        title={t(isExpanded ? 'collapseAnswer' : 'expandAnswer')}
        aria-expanded={isExpanded}
      >
        <Icon data={ChevronDownIcon} size={14} className={isExpanded ? s.chevronExpanded : s.chevronCollapsed} />
      </Button>
    </div>
  );
};
