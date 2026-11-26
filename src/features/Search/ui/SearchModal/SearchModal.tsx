import { Dialog, DialogBody } from '@gravity-ui/uikit';
import { useUnmount } from '@yandex-infradev/shared/hooks';
import { type FC } from 'react';

import { searchModel } from '../../model';
import { AnimatedHeight } from '../AnimatedHeight';

import { SearchInput } from './SearchInput';
import { SearchLists } from './SearchLists';
import { SearchModalControls } from './SearchModalControls';
import { useSearchNavigation } from './hooks';
import { type TSearchModalProps } from './types';

import s from './SearchModal.module.scss';

export const SearchModal: FC<TSearchModalProps> = ({ open, onClose }) => {
  const { handleNavigate } = useSearchNavigation({ onClose });

  useUnmount(searchModel.reset);

  return (
    <Dialog
      open={Boolean(open)}
      onClose={onClose}
      size={'l'}
      hasCloseButton={false}
      modalClassName={s.container}
      initialFocus={0}
      returnFocus={false}
      disableHeightTransition
    >
      <DialogBody className={s.body}>
        <SearchInput />
        <AnimatedHeight>
          <div className={s.content}>
            <SearchModalControls />
            <SearchLists onItemClick={handleNavigate} />
          </div>
        </AnimatedHeight>
      </DialogBody>
    </Dialog>
  );
};
