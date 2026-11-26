import { useEffect, useState } from 'react';
import { useFormContext } from 'react-hook-form';

import { useErrorMessage } from 'shared/ui/form/useErrorMessage';

import { type TAnswerFormPayload, type TAnswerFormState } from '../../model';

export const useAnswerDetailsSection = () => {
  const {
    formState: { errors },
  } = useFormContext<TAnswerFormState>();

  const audiencesError = useErrorMessage<keyof TAnswerFormPayload>('audiences');

  const hasDetailsErrors = Boolean(
    errors.status ||
      errors.legalEntity ||
      errors.subdivision ||
      audiencesError ||
      errors.macros ||
      errors.editors ||
      errors.experts ||
      errors.reviewPeriod ||
      errors.reviewPeriodType ||
      errors.integrationWithHdportal ||
      errors.integrationWithAiAgent,
  );

  const [detailsExpanded, setDetailsExpanded] = useState(true);

  useEffect(() => {
    if (!detailsExpanded && hasDetailsErrors) {
      setDetailsExpanded(true);
    }
  }, [detailsExpanded, hasDetailsErrors]);

  return {
    detailsExpanded,
    handleDetailsDisclosureUpdate: setDetailsExpanded,
    audiencesError,
  };
};
