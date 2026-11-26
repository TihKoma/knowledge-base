import { Text } from '@gravity-ui/uikit';

import { useTranslation } from '../Suggest.i18n';

import s from '../Suggest.module.scss';

export const EmptyMenu = () => {
  const { t } = useTranslation();

  return (
    <Text variant={'body-1'} className={s.emptyMenu}>
      {t('emptyMenu')}
    </Text>
  );
};
