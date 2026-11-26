import type { ButtonProps } from '@gravity-ui/uikit/build/esm';
import { useRef, useState } from 'react';

import { rum } from 'shared/lib/rum';

import { TranslateDirection, sharedApi } from '../../../api';
import { type TYfmEditorRef } from '../../YfmEditor';

import { replaceTextNodesWithTranslation, wrapTextNodesInTags } from './editor';

export const useAutoTranslateYfmEditorButton = () => {
  const editorRefRu = useRef<TYfmEditorRef>(null);
  const editorRefEn = useRef<TYfmEditorRef>(null);

  const [loading, setLoading] = useState(false);
  const onClick = async () => {
    try {
      const ruContentNode = editorRefRu.current?.getEditorContentNode();
      const enContentNode = editorRefEn.current?.getEditorContentNode();
      const ruValue = editorRefRu.current?.getValue();

      if (!ruContentNode || !enContentNode || !ruValue) {
        return;
      }

      setLoading(true);

      const value = await sharedApi.translate.html({
        text: wrapTextNodesInTags(ruContentNode),
        direction: TranslateDirection.RU_EN,
      });

      editorRefEn.current?.replace(ruValue);

      await replaceTextNodesWithTranslation(enContentNode, value);
    } catch (error) {
      rum.logError({
        error,
        block: 'shared.ui.form.useAutoTranslate.useAutoTranslateYfmEditorButton',
      });
    } finally {
      setLoading(false);
    }
  };

  const buttonProps: ButtonProps = {
    loading,
    onClick,
  };

  return {
    editorRefRu,
    editorRefEn,
    buttonProps,
  };
};
