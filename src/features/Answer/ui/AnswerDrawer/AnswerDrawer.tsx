import { Drawer, DrawerItem } from '@gravity-ui/navigation';
import { showModal } from '@yandex-infradev/show-modal';
import { clsx } from 'clsx';
import { type FC, useCallback, useId, useState } from 'react';
import { FormProvider } from 'react-hook-form';

import { type TAnswerId, questionModel, useQuestionStore } from 'entities/question';
import { ReachGoal, metrika } from 'shared/lib/metrika';
import { showConfirmModal } from 'shared/ui/ConfirmModal';

import { answerSearchParams, useTranslation } from '../../lib';
import { useAnswerForm } from '../../model';
import { Answer } from '../Answer';

import { INITIAL_WIDTH, MAX_WIDTH, MIN_WIDTH } from './constants';
import { answerDrawerStore } from './localStorage';

import s from './AnswerDrawer.module.scss';

export type TAnswerDrawerProps = {
  open?: boolean;
  onClose: () => void;
  answerId?: TAnswerId;
};

export const AnswerDrawer: FC<TAnswerDrawerProps> = (props) => {
  const { open, answerId, onClose } = props;
  const id = useId();
  const answer = useQuestionStore(({ data }) => data?.answers.find(({ id }) => id === answerId));
  const { width = INITIAL_WIDTH } = answerDrawerStore.useWatch();
  const handleResize = (width: number) => {
    answerDrawerStore.save((current) => {
      current.width = width;
    });
  };

  const [isEditMode, setIsEditMode] = useState(!answer);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const toggleFullscreen = useCallback(() => setIsFullscreen((prev) => !prev), []);
  const { form, onSubmit, onReset, submitSucceededRef } = useAnswerForm({ answer, onClose, setIsEditMode });
  const { t } = useTranslation();
  const handleClose = async () => {
    if (!form.formState.isDirty) {
      onClose();

      return;
    }

    const result = await showConfirmModal({
      title: t('unsavedChangesTitle'),
      description: t('unsavedChangesDescription'),
      submitText: t('unsavedChangesSubmit'),
      cancelText: t('unsavedChangesCancel'),
    });

    if (result === 'apply') {
      await onSubmit();

      if (submitSucceededRef.current) {
        onClose();
      }
    } else if (result === 'cancel') {
      onClose();
    }
  };

  return (
    <Drawer veilClassName={s.veil} onVeilClick={handleClose}>
      <DrawerItem
        id={answer?.id ?? id}
        visible={Boolean(open)}
        resizable={!isFullscreen}
        direction={'right'}
        minResizeWidth={MIN_WIDTH}
        maxResizeWidth={MAX_WIDTH}
        onResize={handleResize}
        width={width}
        className={clsx(s.drawer, { [s.drawerFullscreen]: isFullscreen })}
      >
        <FormProvider {...form}>
          <Answer
            id={answer?.id}
            onSubmit={onSubmit}
            onReset={onReset}
            isEditMode={isEditMode}
            setIsEditMode={setIsEditMode}
            isCreate={!answer}
            onClose={handleClose}
            isFullscreen={isFullscreen}
            onToggleFullscreen={toggleFullscreen}
          />
        </FormProvider>
      </DrawerItem>
    </Drawer>
  );
};

/**
 * Запрещает повторное открытие уже открытых штор.
 * Валидация реализована на уровне showAnswerDrawer а не на уровне AnswerDrawer
 * (передача одинаковых id в компонент DrawerItem также запрещает повторный рендер шотры) для того,
 * чтобы избежать утечки памяти когда showModal с AnswerDrawer вызывается и монтируется в виртуальный DOM, но не рисуется.
 */
const activeDrawers = new Set<TAnswerId>();

export const showAnswerDrawer = (answer?: TAnswerId) => {
  const folder = questionModel.getParentFolderId() ?? undefined;
  const question = questionModel.getQuestionId() ?? undefined;

  if (answer) {
    if (activeDrawers.has(answer)) {
      return;
    } else {
      activeDrawers.add(answer);
    }

    metrika.logReachGoal(ReachGoal.OPEN_ANSWER, { answer, folder, question });
    answerSearchParams.data.answer = answer;
  }

  showModal({
    render: (onClose) => {
      const handleClose = () => {
        if (answer) {
          activeDrawers.delete(answer);
        }

        answerSearchParams.data.answer = undefined;
        onClose();
      };

      return <AnswerDrawer answerId={answer} onClose={handleClose} />;
    },
    delayBeforeOpen: 50,
    delayBeforeUnmount: 300,
  });
};
