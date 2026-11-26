import { showModal } from '@yandex-infradev/show-modal';

import { CreateIssueModal } from './CreateIssueModal';

export const showCreateIssueModal = (url: string) =>
  showModal({
    render: (onClose) => <CreateIssueModal url={url} onClose={onClose} />,
  });
