import { Button, Icon, Menu, Popup } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC, useRef, useState } from 'react';

import ArrowDown from 'shared/icons/arrow-down_14.svg?react';
import { ReviewStatus } from 'shared/types';

import { useTranslation } from './ReviewStatusPicker.i18n';

import s from './ReviewStatusPicker.module.scss';

export type TReviewStatusPickerProps = {
  className?: string;
  value: ReviewStatus;
  onChange?: (value: ReviewStatus) => void;
  isLoading?: boolean;
  disabled?: boolean;
};

export const ReviewStatusPicker: FC<TReviewStatusPickerProps> = (props) => {
  const { className, value, onChange, disabled, isLoading } = props;
  const { t } = useTranslation();
  const ref = useRef<HTMLButtonElement>(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const getChangeHandler = (value: ReviewStatus) => () => {
    onChange?.(value);
    setIsPopupOpen(false);
  };

  return (
    <>
      <Button
        ref={ref}
        size={'xs'}
        loading={isLoading}
        disabled={disabled}
        onClick={() => setIsPopupOpen(!isPopupOpen)}
        className={clsx(className, s.control, {
          [s.controlActual]: value === ReviewStatus.ACTUAL,
          [s.controlNeedReview]: value === ReviewStatus.NEED_REVIEW,
          [s.controlNotRelevant]: value === ReviewStatus.NOT_RELEVANT,
        })}
      >
        {t(value)}
        {!disabled && <Icon size={14} data={ArrowDown} className={s.icon} />}
      </Button>

      <Popup
        placement={'bottom-start'}
        offset={{ mainAxis: 4 }}
        anchorElement={ref.current}
        open={isPopupOpen}
        onOpenChange={setIsPopupOpen}
      >
        <Menu>
          <Menu.Item onClick={getChangeHandler(ReviewStatus.ACTUAL)}>{t(ReviewStatus.ACTUAL)}</Menu.Item>
          <Menu.Item onClick={getChangeHandler(ReviewStatus.NEED_REVIEW)}>{t(ReviewStatus.NEED_REVIEW)}</Menu.Item>
          <Menu.Item onClick={getChangeHandler(ReviewStatus.NOT_RELEVANT)}>{t(ReviewStatus.NOT_RELEVANT)}</Menu.Item>
          <Menu.Item onClick={getChangeHandler(ReviewStatus.DRAFT)}>{t(ReviewStatus.DRAFT)}</Menu.Item>
        </Menu>
      </Popup>
    </>
  );
};
