import { type IconProps } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC } from 'react';
import { useWatch } from 'react-hook-form';

import { TEST_ID } from 'shared/constants/testId';
import { suggestPopupDataProviders } from 'shared/ui/SuggestPopup';
import { UserBadge } from 'shared/ui/UserBadge';

import { useTranslation } from '../../../lib';
import { type TAnswerFormState, useAnswerTemplateField } from '../../../model';
import { AnswerLabel } from '../AnswerLabel';
import { SuggestPopup } from '../components';

import s from '../Answer.module.scss';

type TStaffUsersFieldName = 'editors' | 'experts';

export type TStaffUsersFieldProps = {
  name: TStaffUsersFieldName;
  label: string;
  icon: IconProps['data'];
  isEditMode?: boolean;
};

export const StaffUsersField: FC<TStaffUsersFieldProps> = ({ name, label, icon, isEditMode }) => {
  const { t } = useTranslation();
  const { isVisible, isDisabled, isRequired } = useAnswerTemplateField(name);
  const users = useWatch<TAnswerFormState, TStaffUsersFieldName>({ name }) ?? [];

  if (!isVisible) {
    return null;
  }

  return (
    <div className={s.formField} data-qa={TEST_ID.formField}>
      <AnswerLabel label={label} icon={icon} isEditMode={isEditMode} isRequired={isRequired} />
      <div className={clsx(s.value, s.staffUser)}>
        {isEditMode ? (
          <SuggestPopup
            name={name}
            placeholder={t('startTypingStaffUserPlaceholder')}
            multiple
            {...suggestPopupDataProviders.staffUser}
            disabled={isDisabled}
          />
        ) : (
          users.map(({ login }) => <UserBadge size={'2xs'} key={login!} login={login!} />)
        )}
      </div>
    </div>
  );
};
