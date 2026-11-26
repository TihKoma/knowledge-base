import { showModal } from '@yandex-infradev/show-modal';

import { ContentFilterModal } from './ContentFilterModal';

export const showContentFilterModal = () =>
  showModal({
    render: (onClose) => <ContentFilterModal onClose={onClose} />,
  });
