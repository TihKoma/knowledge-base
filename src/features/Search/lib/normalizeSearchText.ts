export const normalizeSearchText = (text: string) =>
  text
    .replaceAll(/[\n\t]/g, ' ')
    .replaceAll(/\s{2,}/g, ' ')
    .trim();
