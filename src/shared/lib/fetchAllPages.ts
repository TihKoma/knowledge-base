import type { TPaginatedResponse } from 'shared/types';

type TPaginationArgs = {
  page?: number;
  size?: number;
};

export const fetchAllPages = async <T, TArgs extends TPaginationArgs>(
  fetchPage: (args: TArgs) => Promise<TPaginatedResponse<T>>,
  args: TArgs,
): Promise<T[]> => {
  const startPage = args.page ?? 1;
  const size = args.size ?? 100;
  const firstPage = await fetchPage({ ...args, page: startPage });

  if (firstPage.pages <= startPage) {
    return firstPage.items;
  }

  const restPages = await Promise.all(
    Array.from({ length: firstPage.pages - startPage }, (_, index) =>
      fetchPage({
        ...args,
        page: startPage + index + 1,
        size,
      }),
    ),
  );

  return [firstPage.items, ...restPages.map(({ items }) => items)].flat();
};
