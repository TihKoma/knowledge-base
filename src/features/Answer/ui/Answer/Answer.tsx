import { type FC } from 'react';

import { type TAnswerId } from 'entities/question';
import { TEST_ID } from 'shared/constants/testId';

import { AnswerContent } from './AnswerContent';
import { AnswerHeader } from './AnswerHeader';

import s from './Answer.module.scss';

export type TAnswerProps = {
  id?: TAnswerId;
  isEditMode: boolean;
  setIsEditMode: (isEditMode: boolean) => void;
  isCreate: boolean;
  onSubmit: () => void;
  onReset: () => void;
  onClose: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
};

export const Answer: FC<TAnswerProps> = (props) => {
  const { id, isEditMode, isCreate, setIsEditMode, onSubmit, onReset, onClose, isFullscreen, onToggleFullscreen } =
    props;

  const onCancel = () => {
    if (isCreate) {
      onClose();
    } else {
      onReset();
      setIsEditMode(false);
    }
  };

  return (
    <div className={s.container} data-qa={TEST_ID.answerDrawer}>
      <AnswerHeader
        id={id}
        isEditMode={isEditMode}
        setIsEditMode={setIsEditMode}
        onSubmit={onSubmit}
        onCancel={onCancel}
        onClose={onClose}
        isFullscreen={isFullscreen}
        onToggleFullscreen={onToggleFullscreen}
      />
      <AnswerContent isEditMode={isEditMode} isFullscreen={isFullscreen} />
    </div>
  );
};
