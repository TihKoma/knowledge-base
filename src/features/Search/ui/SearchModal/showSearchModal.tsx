import { showModal } from '@yandex-infradev/show-modal';

import { searchModel } from '../../model';

import { SearchModal } from './SearchModal';

export const showSearchModal = () => {
  searchModel.reset();

  return showModal({
    render: (onClose) => <SearchModal onClose={onClose} />,
    delayBeforeUnmount: 300,
  });
};
