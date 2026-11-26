import { Button, Icon } from '@gravity-ui/uikit';
import { forwardRef } from 'react';

import PlusIcon from 'shared/icons/plus_16.svg?react';

import { useTranslation } from '../SuggestPopup.i18n';

type TSuggestPopupTriggerProps = {
  hasValues: boolean;
  disabled?: boolean;
  triggerText?: string;
  onClick: () => void;
};

export const SuggestPopupTrigger = forwardRef<HTMLButtonElement, TSuggestPopupTriggerProps>((props, ref) => {
  const { t } = useTranslation();
  const { hasValues, disabled, triggerText = t('add'), onClick } = props;

  return (
    <Button ref={ref} view={'normal'} size={'xs'} disabled={disabled} onClick={onClick}>
      <Icon data={PlusIcon} size={12} />
      {!hasValues && triggerText}
    </Button>
  );
});

SuggestPopupTrigger.displayName = 'SuggestPopupTrigger';
