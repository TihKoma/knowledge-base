import { Text } from '@gravity-ui/uikit';
import { type FC, useMemo } from 'react';

type BreadcrumbsProps = {
  className?: string;
  width: number;
  items: string[];
};

const CHAR_WIDTH = 7;
const ELLIPSIS = '...\u00A0';
const ELLIPSIS_WIDTH = 10;
const SEPARATOR = '\u00A0/\u00A0';
const SEPARATOR_WIDTH = 10;

export const Breadcrumbs: FC<BreadcrumbsProps> = (props) => {
  const { className, width, items } = props;

  const text = useMemo(() => {
    if (items.length === 0) {
      return '';
    }

    if (items.length === 1) {
      return items[0];
    }

    if (items.length === 2) {
      return items.join(SEPARATOR);
    }

    const [firstItem, ...restItems] = items;
    const requiredWidth = firstItem!.length * CHAR_WIDTH + SEPARATOR_WIDTH + ELLIPSIS_WIDTH + SEPARATOR_WIDTH;

    let availableWidth = width - requiredWidth;
    const visibleItems = [];

    for (let i = restItems.length - 1; i >= 0; i--) {
      const currentItem = restItems[i]!;
      const currentItemWidth = currentItem.length * CHAR_WIDTH + SEPARATOR_WIDTH;

      if (availableWidth >= currentItemWidth) {
        visibleItems.unshift(currentItem);
        availableWidth -= currentItemWidth;
      } else {
        break;
      }
    }

    return visibleItems.length === restItems.length
      ? [firstItem, ...visibleItems].join(SEPARATOR)
      : [firstItem, ELLIPSIS, ...visibleItems].join(SEPARATOR);
  }, [items, width]);

  return (
    <Text className={className} variant={'subheader-1'} color={'secondary'} ellipsis>
      {text}
    </Text>
  );
};
