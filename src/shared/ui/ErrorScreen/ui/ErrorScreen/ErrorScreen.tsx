import { HttpStatusCode, isAxiosError } from 'axios';
import { type FC } from 'react';

import { BaseErrorContent } from '../BaseErrorContent';
import { NotFoundContent } from '../NotFoundErrorContent';

type ErrorScreenProps = {
  error: unknown;
  onRetry?: () => void;
};

export const ErrorScreen: FC<ErrorScreenProps> = ({ error, onRetry = location.reload }) => {
  if (
    isAxiosError(error) &&
    error.status &&
    [
      HttpStatusCode.NotFound,
      HttpStatusCode.Forbidden,
      HttpStatusCode.Unauthorized,
      HttpStatusCode.UnprocessableEntity,
    ].includes(error.status)
  ) {
    return <NotFoundContent />;
  }

  return <BaseErrorContent onRetry={onRetry} />;
};
