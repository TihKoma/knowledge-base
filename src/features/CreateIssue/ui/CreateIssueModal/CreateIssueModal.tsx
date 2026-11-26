import { Dialog, DialogHeader } from '@gravity-ui/uikit';
import { type FC, useMemo } from 'react';

import { YFormFrame } from 'shared/ui/YFormFrame';

import { useTranslation } from '../../lib';

import s from './CreateIssueModal.module.scss';

type TCreateIssueModalProps = {
  url: string;
  onClose: () => void;
  open?: boolean;
};

export const CreateIssueModal: FC<TCreateIssueModalProps> = (props) => {
  const { url, onClose, open } = props;
  const { t } = useTranslation();
  const preFilledFields = useMemo(() => ({ utm_source: window.location.href }), []);

  return (
    <Dialog className={s.root} open={Boolean(open)} onClose={onClose} hasCloseButton initialFocus={1}>
      <DialogHeader caption={t('modalTitle')} />

      <div className={s.form}>
        <YFormFrame url={url} preFilledFields={preFilledFields} />
      </div>
    </Dialog>
  );
};
