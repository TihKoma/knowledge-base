import { type ButtonProps } from '@gravity-ui/uikit';
import { useState } from 'react';
import { type FieldPath, type FieldPathValue, type FieldValues, useFormContext } from 'react-hook-form';

import { TranslateDirection, sharedApi } from 'shared/api';
import { rum } from 'shared/lib/rum';

export type TUseAutoTranslateButton<T extends FieldValues> = {
  nameRu: FieldPath<T>;
  nameEn: FieldPath<T>;
};

export const useAutoTranslatePlainTextButton = <T extends FieldValues>({
  nameRu,
  nameEn,
}: TUseAutoTranslateButton<T>): ButtonProps => {
  const form = useFormContext<T>();

  const [loading, setLoading] = useState(false);
  const onClick = async () => {
    try {
      setLoading(true);
      const value = await sharedApi.translate.text({
        text: form.getValues(nameRu),
        direction: TranslateDirection.RU_EN,
      });

      form.setValue(nameEn, value as FieldPathValue<T, typeof nameEn>, { shouldDirty: true, shouldTouch: true });
    } catch (error) {
      rum.logError({
        error,
        block: 'shared.ui.form.useAutoTranslate.useAutoTranslatePlainTextButton',
        additional: { nameRu, nameEn },
      });
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    onClick,
  };
};
