import get from 'lodash-es/get';
import { useFormState } from 'react-hook-form';

export const useErrorMessage = <T extends string>(name: T): string | undefined => {
  const { errors } = useFormState();

  const getMessage = (name: string) => get(errors, name)?.message?.toString() ?? undefined;

  return getMessage(name);
};
