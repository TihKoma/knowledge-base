import { Text } from '@gravity-ui/uikit';
import { Allotment } from 'allotment';
import { clsx } from 'clsx';
import debounce from 'lodash-es/debounce';
import { type FC, useCallback, useState } from 'react';
import { Link, Outlet } from 'react-router';

import 'allotment/dist/style.css';

import { useContentFilterSearchParamsSync } from 'entities/contentFilter';
import { UserSettings, useUserSettings } from 'entities/user';
import { CreateRootFolderButton } from 'features/CreateFolder';
import { SearchButton, useSearchHotkey } from 'features/Search';
import { Routes } from 'shared/constants/routes';
import { TEST_ID } from 'shared/constants/testId';
import { Logo } from 'shared/ui/Logo';
import { Tree } from 'widgets/Tree';

import { FeedbackButton } from './FeedbackButton';
import { useTranslation } from './TreeLayout.i18n';
import { LEFT_SIDE_MAX_SIZE, LEFT_SIDE_MIN_SIZE, RIGHT_SIDE_MIN_SIZE } from './constants';
import { treeLayoutStore } from './store';

import s from './TreeLayout.module.scss';

type TTreeLayoutProps = {
  className?: string;
};

const onLayoutChange = debounce((sizes: number[]) => {
  treeLayoutStore.save((current) => {
    current.leftSideSize = sizes[0];
  });
}, 250);

export const TreeLayout: FC<TTreeLayoutProps> = (props) => {
  const { className } = props;
  const { leftSidebarCollapsed } = treeLayoutStore.useWatch();
  const { t } = useTranslation();
  const yaFormFeedback = useUserSettings(UserSettings.YaFormFeedback);
  const [treeAtTop, setTreeAtTop] = useState(true);
  const [treeAtBottom, setTreeAtBottom] = useState(true);
  const treeScrollable = !treeAtTop || !treeAtBottom;

  const handleAtTopStateChange = useCallback((atTop: boolean) => setTreeAtTop(atTop), []);
  const handleAtBottomStateChange = useCallback((atBottom: boolean) => setTreeAtBottom(atBottom), []);

  useSearchHotkey();
  useContentFilterSearchParamsSync();

  return (
    <>
      <Allotment className={clsx(s.container, className)} onChange={onLayoutChange} proportionalLayout={false}>
        <Allotment.Pane
          minSize={LEFT_SIDE_MIN_SIZE}
          maxSize={LEFT_SIDE_MAX_SIZE}
          preferredSize={treeLayoutStore.data.leftSideSize ?? LEFT_SIDE_MIN_SIZE}
          visible={!leftSidebarCollapsed}
        >
          <div className={s.left} data-qa={TEST_ID.layout.sidebar}>
            <div className={s.leftHeader}>
              <Link className={s.logo} to={Routes.HOME}>
                <Logo size={26} />
                <Text variant={'header-2'} color={'primary'}>
                  {t('logo')}
                </Text>
              </Link>
              <SearchButton />
              <CreateRootFolderButton />
            </div>

            <div className={s.treeContainer}>
              <Tree
                className={s.tree}
                onAtTopStateChange={handleAtTopStateChange}
                onAtBottomStateChange={handleAtBottomStateChange}
              />
            </div>

            {yaFormFeedback ? (
              <FeedbackButton url={yaFormFeedback} collapsed={false} showBorder={treeScrollable} />
            ) : null}
          </div>
        </Allotment.Pane>

        <Allotment.Pane minSize={RIGHT_SIDE_MIN_SIZE}>
          <div className={s.right} data-qa={TEST_ID.layout.content}>
            <Outlet />
          </div>
        </Allotment.Pane>
      </Allotment>

      {leftSidebarCollapsed && yaFormFeedback ? <FeedbackButton url={yaFormFeedback} collapsed /> : null}
    </>
  );
};
