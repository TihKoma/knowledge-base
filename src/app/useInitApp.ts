import { useEffect, useState } from 'react';

import { questionModel } from 'entities/question';
import { treeModel } from 'entities/tree';
import { FeatureFlag, isFeatureFlagEnabled, userModel } from 'entities/user';
import { getLanguage } from 'shared/lib/i18n';
import { rum } from 'shared/lib/rum';

export const useInitApp = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);

  useEffect(() => {
    rum.sendJsFrameworkInitialized();

    (async () => {
      try {
        await Promise.all([treeModel.init(), userModel.getUser(), questionModel.loadAllAudience()]);

        if (isFeatureFlagEnabled(FeatureFlag.USE_ANSWER_TEMPLATES)) {
          await questionModel.loadAnswerTemplates();
        }
      } catch (error) {
        setError(error);
      } finally {
        setIsLoading(false);
      }
    })();

    document.documentElement.lang = getLanguage();
  }, []);

  return {
    isLoading,
    error,
  };
};
