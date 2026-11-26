import { useEvent } from '@yandex-infradev/shared/hooks';
import { useEffect, useId, useLayoutEffect } from 'react';
import { useBlocker } from 'react-router';

import { type TShowConfirmModalArgs, showConfirmModal } from '../ui/ConfirmModal';

type TUseNavigationBlockerArgs = TShowConfirmModalArgs & {
  isBlocked: boolean;
  onApply?: () => Promise<boolean> | boolean;
  onCancel?: () => Promise<boolean> | boolean;
};

const blockState = new Set<string>();

export const isNavigationBlocked = () => {
  return blockState.size > 0;
};

export const useNavigationBlocker = (args: TUseNavigationBlockerArgs) => {
  const { isBlocked, onApply, onCancel, ...confirmArgs } = args;
  const blocker = useBlocker(isBlocked);
  const id = useId();

  useLayoutEffect(() => {
    if (isBlocked) {
      blockState.add(id);
    } else {
      blockState.delete(id);
    }

    return () => {
      blockState.delete(id);
    };
  }, [id, isBlocked]);

  const handleApply = useEvent(async () => {
    if (onApply) {
      return onApply();
    }

    return true;
  });

  const handleCancel = useEvent(async () => {
    if (onCancel) {
      return onCancel();
    }

    return false;
  });

  useEffect(() => {
    if (blocker.state === 'blocked') {
      void showConfirmModal(confirmArgs).then(async (result) => {
        let shouldProceed = false;

        if (result === 'apply') {
          shouldProceed = await handleApply();
        } else if (result === 'cancel') {
          shouldProceed = await handleCancel();
        }

        if (shouldProceed) {
          blocker.proceed();
        } else {
          blocker.reset();
        }
      });
    }
    // Хук не должен вызываться на изменение confirmArgs
    /* eslint-disable-next-line react-hooks/exhaustive-deps */
  }, [blocker, handleApply, handleCancel]);
};
