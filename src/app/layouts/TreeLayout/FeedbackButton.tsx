import { Bug } from '@gravity-ui/icons';
import { Button, Icon } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC } from 'react';

import { showCreateIssueModal } from 'features/CreateIssue';

import { useTranslation } from './TreeLayout.i18n';

import s from './TreeLayout.module.scss';

type TFeedbackButtonProps = {
  url: string;
  collapsed: boolean;
  showBorder?: boolean;
};

export const FeedbackButton: FC<TFeedbackButtonProps> = (props) => {
  const { url, collapsed, showBorder } = props;
  const { t } = useTranslation();

  const handleClick = () => showCreateIssueModal(url);

  if (collapsed) {
    return (
      <Button view={'flat'} size={'l'} onClick={handleClick} className={s.feedbackButtonCollapsed}>
        <Icon data={Bug} size={16} />
      </Button>
    );
  }

  return (
    <div className={clsx(s.feedbackButtonContainer, { [s.feedbackButtonContainerBorder]: showBorder })}>
      <Button view={'flat'} size={'l'} width={'max'} onClick={handleClick} className={s.feedbackButton}>
        <Icon data={Bug} size={16} />
        {t('feedbackButton')}
      </Button>
    </div>
  );
};
