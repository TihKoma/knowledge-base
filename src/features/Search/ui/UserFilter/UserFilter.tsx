import { Label, Popup, Text } from '@gravity-ui/uikit';
import { useRef, useState } from 'react';

import { useContentFilterStore } from 'entities/contentFilter';
import { useTranslation } from 'features/Search/lib/Search.i18n';

import { UserSelector } from './UserSelector';

export const UserFilter = () => {
  const { t } = useTranslation();
  const { user, reset, isLoading } = useContentFilterStore();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <>
      <Label
        size={'m'}
        theme={'unknown'}
        type={user ? 'close' : undefined}
        onCloseClick={user ? reset : undefined}
        ref={containerRef}
        onClick={() => setIsOpen(true)}
        loading={isLoading}
      >
        {t('employee')} {user ? <Text color={'secondary'}>{user.login}@</Text> : null}
      </Label>
      <Popup placement={'bottom-start'} onOpenChange={setIsOpen} open={isOpen} anchorElement={containerRef.current}>
        <UserSelector onClose={() => setIsOpen(false)} />
      </Popup>
    </>
  );
};
