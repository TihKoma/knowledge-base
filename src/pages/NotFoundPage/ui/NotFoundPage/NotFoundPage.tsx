import { NotFoundContent } from 'shared/ui/ErrorScreen';

import s from './NotFoundPage.module.scss';

export const NotFoundPage = () => {
  return (
    <div className={s.container}>
      <NotFoundContent />
    </div>
  );
};
