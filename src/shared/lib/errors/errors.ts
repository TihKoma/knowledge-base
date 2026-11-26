import { type AxiosError, isAxiosError } from 'axios';
import { type FieldPath, type FieldValues, type UseFormSetError } from 'react-hook-form';

import { toast } from '../toaster';

import { t } from './errors.i18n';

export enum ErrorType {
  VALIDATION = 'validation_error',
  CLIENT = 'client_error',
  SERVER = 'server_error',
}

export type TStandardizedErrorDetail<TAttr extends string = string> = {
  code: string;
  detail: string;
  attr?: TAttr;
};

export type TStandardizedError<TAttr extends string = string> = {
  type: ErrorType;
  errors: TStandardizedErrorDetail<TAttr>[];
};

/**
 * Специальное поле для хранения общих ошибок формы (ошибок без attr)
 * Используется react-hook-form для хранения ошибок не связанных с конкретным полем
 */
export const FORM_ERRORS_FIELD = '_formErrors' as const;

const isValidationError = (error: unknown): error is AxiosError<TStandardizedError> => {
  return isAxiosError(error) && error.response?.data.type === ErrorType.VALIDATION;
};

const handleStandardizedError = <TFieldValues extends FieldValues>(
  error: AxiosError<TStandardizedError>,
  setError: UseFormSetError<TFieldValues>,
): void => {
  const errorsByField = (error.response?.data.errors ?? []).reduce(
    (acc, errorDetail) => {
      const fieldName = errorDetail.attr || FORM_ERRORS_FIELD;

      if (!acc[fieldName]) {
        acc[fieldName] = [];
      }

      acc[fieldName].push(errorDetail.detail);

      return acc;
    },
    {} as Record<string, string[]>,
  );

  Object.entries(errorsByField).forEach(([fieldName, messages]) => {
    setError(fieldName as FieldPath<TFieldValues>, { message: messages.join('\n') });
  });
};

export const handleValidationError = <TFieldValues extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<TFieldValues>,
): boolean => {
  if (!isValidationError(error)) {
    return false;
  }

  handleStandardizedError(error, setError);

  return true;
};

export const getErrorDetails = (error: unknown): string | null => {
  if (!isAxiosError(error) || !error.response?.data) {
    return null;
  }

  const details = (error.response?.data.errors ?? []).map(({ detail }: TStandardizedErrorDetail) => detail).join('\n');

  return details || null;
};

type TStandardizedValidationError<TAttr extends string = string> = AxiosError<TStandardizedError<TAttr>> & {
  response: AxiosError<TStandardizedError<TAttr>>['response'] & {
    data: TStandardizedError<TAttr>;
  };
};

export const isStandardizedValidationError = <TAttr extends string = string>(
  error: unknown,
): error is TStandardizedValidationError<TAttr> => {
  return (
    isAxiosError(error) &&
    error?.response?.data?.type === ErrorType.VALIDATION &&
    Array.isArray(error?.response?.data?.errors)
  );
};

export type TShowErrorToastArgs = {
  error: unknown;
  title: string;
  description?: string | null;
};

export const showErrorToast = (args: TShowErrorToastArgs) => {
  const { error, title, description } = args;
  const payload: Parameters<typeof toast.danger>[0] = {
    title,
    content: description ?? undefined,
  };

  if (isAxiosError(error) && error.response?.data) {
    payload.actions = [
      {
        label: t('copy'),
        onClick: () => navigator.clipboard.writeText(JSON.stringify(error.response!.data)),
        removeAfterClick: true,
      },
    ];
  }

  toast.danger(payload);
};
