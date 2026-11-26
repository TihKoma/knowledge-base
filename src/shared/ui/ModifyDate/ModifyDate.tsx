import { Text } from '@gravity-ui/uikit';
import { format, isToday, isYesterday } from 'date-fns';
import { enUS } from 'date-fns/locale/en-US';
import { ru } from 'date-fns/locale/ru';
import { type FC, useMemo } from 'react';

import { type TISODate } from '../../types';

import { useTranslation } from './ModifyDate.i18n';

export type TModifyDateProps = {
  className?: string;
  createdAt: TISODate;
  updatedAt?: TISODate;
};

export const ModifyDate: FC<TModifyDateProps> = (props) => {
  const { className, createdAt, updatedAt } = props;
  const { t, i18n } = useTranslation();
  const { created, updated } = useMemo(() => {
    const formatDate = (dateStr: TISODate) => {
      try {
        const locale = i18n.language === 'ru' ? ru : enUS;
        const date = new Date(dateStr);

        if (isToday(date)) {
          return t('today', { date: format(date, 'HH:mm', { locale }) });
        }

        if (isYesterday(date)) {
          return t('yesterday', { date: format(date, 'HH:mm', { locale }) });
        }

        return format(date, 'd MMM, HH:mm', { locale });
      } catch {
        return 'INVALID DATE';
      }
    };

    return { created: formatDate(createdAt), updated: updatedAt ? formatDate(updatedAt) : null };
  }, [createdAt, i18n.language, t, updatedAt]);

  return (
    <Text className={className} variant={'body-1'} color={'secondary'}>
      {t('createdAt', { date: created })}
      {updated ? t('updatedAt', { date: updated }) : null}
    </Text>
  );
};
