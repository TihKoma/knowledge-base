import { Spin, TextInput } from '@gravity-ui/uikit';
import { type FC, useState } from 'react';

import { contentFilterModel } from 'entities/contentFilter';
import { useTranslation } from 'features/Search/lib/Search.i18n';
import { type TStaffUserSuggestValue, suggestDataProviders } from 'shared/ui/Suggest';
import { DefaultErrorScreen, DefaultRenderMenu, EmptyMenu } from 'shared/ui/Suggest/components';
import { useSearchOptions } from 'shared/ui/Suggest/hooks';

import s from './UserFilter.module.scss';

type TUserSelectorProps = {
  onClose: () => void;
};

const { RenderMenu = DefaultRenderMenu, fetchOptions } = suggestDataProviders.staffUser;

export const UserSelector: FC<TUserSelectorProps> = (props) => {
  const { onClose } = props;
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const { options, isLoading, isEmpty, error, debouncedSearch } = useSearchOptions({
    search,
    fetchOptions: (search, page) => fetchOptions(search, [], page),
    isActive: true,
  });

  const showBody = search.trim().length > 0;
  const isRenderMenu = !isLoading && !error;

  const handleChange = (value: TStaffUserSuggestValue[]) => {
    if (value[0]) {
      contentFilterModel.getUserInfo(value[0].login);
    } else {
      contentFilterModel.reset();
    }

    onClose();
  };

  return (
    <div className={s.selector}>
      <div className={s.header}>
        <TextInput
          size={'m'}
          placeholder={t('placeholder')}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          autoFocus
        />
      </div>

      {showBody ? (
        <div className={s.body}>
          {isLoading ? (
            <div className={s.loader}>
              <Spin size={'xl'} />
            </div>
          ) : null}

          {error ? <DefaultErrorScreen error={error} /> : null}

          {Boolean(isRenderMenu && !isEmpty) && (
            <RenderMenu search={debouncedSearch} options={options} onChange={handleChange} />
          )}

          {Boolean(isRenderMenu && isEmpty) && <EmptyMenu />}
        </div>
      ) : null}
    </div>
  );
};
