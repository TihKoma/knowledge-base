import { Button, Icon, Text } from '@gravity-ui/uikit';
import { type FC } from 'react';

import QuestionIcon from 'shared/icons/question_18.svg?react';

import { useTranslation } from '../../lib';
import { showCreateIssueModal } from '../CreateIssueModal';

import s from './IssueBanner.module.scss';

type TIssueBannerProps = {
  url: string;
};

export const IssueBanner: FC<TIssueBannerProps> = (props) => {
  const { url } = props;
  const { t } = useTranslation();

  return (
    <div className={s.container}>
      <Icon data={QuestionIcon} className={s.icon} />
      <div className={s.info}>
        <Text variant={'subheader-3'} color={'primary'}>
          {t('bannerTitle')}
        </Text>
        <Text variant={'body-2'} color={'complementary'}>
          {t('bannerDescription')}
        </Text>
      </div>
      <div className={s.actions}>
        <Button size={'l'} onClick={() => showCreateIssueModal(url)}>
          {t('bannerButton')}
        </Button>
      </div>
    </div>
  );
};
