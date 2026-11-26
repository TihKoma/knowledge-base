import { Text } from '@gravity-ui/uikit';
import { useFormState } from 'react-hook-form';

import { FORM_ERRORS_FIELD } from 'shared/lib/errors';

/**
 * Компонент для отображения общих ошибок формы (ошибок без привязки к конкретному полю).
 * Отображает ошибки из служебного поля `_formErrors`.
 */
export const FormErrors = () => {
  const { errors } = useFormState();
  const formError = errors[FORM_ERRORS_FIELD]?.message as string | undefined;

  if (!formError) {
    return null;
  }

  return (
    <Text color={'danger'} style={{ whiteSpace: 'pre-wrap' }}>
      {formError}
    </Text>
  );
};
