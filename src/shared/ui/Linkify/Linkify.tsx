import { Link } from '@gravity-ui/uikit';
import { useEvent } from '@yandex-infradev/shared/hooks';
import LinkifyBase from 'linkify-react';
import type { IntermediateRepresentation, Opts as LinkifyOptions } from 'linkifyjs';
import { type FC, type MouseEventHandler, type PropsWithChildren, useCallback } from 'react';

export type TLinkifyProps = PropsWithChildren & {
  onLinkClick?: MouseEventHandler<HTMLAnchorElement>;
};

export const Linkify: FC<TLinkifyProps> = (props) => {
  const { children, onLinkClick = () => {} } = props;
  const onClick = useEvent(onLinkClick);
  const render = useCallback(
    ({ attributes, content }: IntermediateRepresentation) => {
      const { href, ...props } = attributes;

      return (
        <Link href={href} {...props} view={'normal'} onClick={onClick}>
          {content}
        </Link>
      );
    },
    [onClick],
  );
  const linkifyOptions: LinkifyOptions = {
    attributes: {
      rel: 'noopener noreferrer',
      target: '_blank',
    },
    defaultProtocol: 'https',
    render,
    validate: {
      url: (value) => /^https?:\/\//.test(value),
    },
  };

  return <LinkifyBase options={linkifyOptions}>{children}</LinkifyBase>;
};
