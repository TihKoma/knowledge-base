import { Breadcrumbs, BreadcrumbsItem, type BreadcrumbsItemProps } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC } from 'react';
import { useHref, useLinkClickHandler } from 'react-router';

import { type TTreePathItem, TreeNodeType } from 'entities/tree';
import { Routes, getRoute } from 'shared/constants/routes';

import s from './PathBreadcrumbs.module.scss';

const RouterLink: FC<BreadcrumbsItemProps & { to: string }> = ({ to, ...rest }) => {
  const href = useHref(to);
  const onClick = useLinkClickHandler(to);

  return <BreadcrumbsItem {...rest} href={href} onClick={onClick} />;
};

export type TPathBreadcrumbsProps = {
  className?: string;
  path: TTreePathItem[];
  disabled?: boolean;
};

export const PathBreadcrumbs: FC<TPathBreadcrumbsProps> = (props) => {
  const { className, path, disabled } = props;

  return (
    <Breadcrumbs itemComponent={RouterLink} className={clsx(s.container, className)} disabled={disabled} showRoot>
      {path?.map(({ id, name, type }, idx) => (
        <RouterLink
          key={idx}
          disabled={idx === path.length - 1}
          to={
            type === TreeNodeType.FOLDER
              ? getRoute(Routes.FOLDER, { folderId: id })
              : getRoute(Routes.QUESTION, { questionId: id })
          }
        >
          {name}
        </RouterLink>
      ))}
    </Breadcrumbs>
  );
};
