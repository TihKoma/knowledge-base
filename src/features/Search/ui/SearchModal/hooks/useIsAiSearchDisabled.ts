import { useSearchStore } from 'features/Search/model';

export const useIsAiSearchDisabled = () => {
  const { value, aiSearch, results } = useSearchStore();

  const baseDisabled = !value.trim();

  /*
   * Если базовые условия не выполнены, проверяем состояние AI поиска
   * Кнопка должна быть активна только если:
   * 1. Базовые условия позволяют (baseDisabled === false)
   * 2. И либо поиск еще не запускался (items === null && error === null && !isLoading)
   * 3. Либо поиск завершился с ошибкой (error !== null && !isLoading)
   *
   * Дополнительно: если AI упал с ошибкой и обычный поиск тоже пуст,
   * кнопку блокируем — пользователю нужно изменить запрос.
   */
  const hasAiSearchStarted = aiSearch.items !== null || aiSearch.error !== null || aiSearch.isLoading;
  const hasAiSearchError = aiSearch.error !== null && !aiSearch.isLoading;
  const isRegularEmpty = !results.isLoading && results.items !== null && results.items.length === 0;
  const isAiErrorWithNoResults = hasAiSearchError && isRegularEmpty;

  return baseDisabled || (hasAiSearchStarted && !hasAiSearchError) || isAiErrorWithNoResults;
};
