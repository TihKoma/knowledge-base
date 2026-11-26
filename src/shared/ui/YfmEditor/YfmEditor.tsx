import { MarkdownEditorView, configure, useMarkdownEditor } from '@gravity-ui/markdown-editor';
import { Text } from '@gravity-ui/uikit';
import { useEvent } from '@yandex-infradev/shared/hooks';
import { clsx } from 'clsx';
import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

import { rum } from 'shared/lib/rum';

import { type MediaEntityType, sharedApi } from '../../api';
import { getErrorDetails, showErrorToast } from '../../lib/errors/errors';
import { getLanguage } from '../../lib/i18n';

import { t } from './YfmEditor.i18n';

import s from './YfmEditor.module.scss';

export type TYfmEditorUploadConfig = {
  entityType: MediaEntityType;
  entityId: string;
};

export type TYfmEditorProps = {
  className?: string;
  editorClassName?: string;
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  error?: string;
  uploadConfig?: TYfmEditorUploadConfig | null;
};

configure({ lang: getLanguage() as 'ru' | 'en' });

export type TYfmEditorRef = {
  getEditorContentNode: () => HTMLElement | null;
  replace: (value: string) => void;
  getValue: () => string;
};

export const YfmEditor = forwardRef<TYfmEditorRef, TYfmEditorProps>(function YfmEditor(props, ref) {
  const { className, value = '', editorClassName, onChange, error, disabled, uploadConfig } = props;
  const containerRef = useRef<HTMLDivElement>(null);

  const handleUploadFile = useEvent(async (file: File) => {
    if (!uploadConfig) {
      throw new Error('Upload config is not provided');
    }

    try {
      const result = await sharedApi.media.upload({
        file,
        entityType: uploadConfig.entityType,
        entityId: uploadConfig.entityId,
      });

      return { url: result.link };
    } catch (error) {
      showErrorToast({ error, title: t('uploadErrorTitle'), description: getErrorDetails(error) });
      rum.logError({ error, block: 'shared.ui.YfmEditor.YfmEditor.handleUploadFile' });

      throw error;
    }
  });

  const editor = useMarkdownEditor({
    preset: 'yfm',
    wysiwygConfig: {
      extensionOptions: {
        codeBlock: {
          // на версии "@gravity-ui/markdown-editor": "^15.4.2" подсветка синтаксиса не работает, отключил ее совсем.
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          // @ts-ignore
          langs: () => null,
        },
      },
    },
    md: {
      html: false,
      linkify: true,
      breaks: true,
    },
    initial: {
      toolbarVisible: true,
      markup: value,
      mode: 'wysiwyg',
    },
    handlers: {
      uploadFile: uploadConfig ? handleUploadFile : undefined,
    },
    experimental: {
      ...(uploadConfig ? { needToSetDimensionsForUploadedImages: true } : {}),
    },
  });

  const handleChange = useEvent(() => {
    onChange?.(editor.getValue());
  });

  useImperativeHandle(ref, () => ({
    getEditorContentNode: () => {
      if (!containerRef.current) return null;

      return containerRef.current.querySelector('[contenteditable="true"]') as HTMLElement | null;
    },
    replace: (value: string) => {
      editor.replace(value);
    },
    getValue: () => {
      return editor.getValue();
    },
  }));

  useEffect(() => {
    editor.on('change', handleChange);

    return () => {
      editor.off('change', handleChange);
    };
  }, [editor, handleChange]);

  /*
   * ProseMirror при вставке изображения/файла вызывает window.scrollBy() в scrollRectIntoView,
   * что скроллит body и скрывает основной интерфейс (sidebar). Сбрасываем window-скролл в (0, 0),
   * т.к. в SPA окно никогда не должно скроллиться — вся прокрутка внутри контейнеров с overflow: auto.
   */
  useEffect(() => {
    const resetWindowScroll = () => {
      if (window.scrollY === 0 && window.scrollX === 0) return;

      window.scrollTo(0, 0);
      document.body.scrollTop = 0;
      document.body.scrollLeft = 0;
    };

    window.addEventListener('scroll', resetWindowScroll);

    return () => {
      window.removeEventListener('scroll', resetWindowScroll);
    };
  }, []);

  return (
    <div className={clsx(className, { [s.disabled]: disabled })} ref={containerRef}>
      <MarkdownEditorView
        className={clsx('yfm', s.container, editorClassName, { [s.error]: Boolean(error) })}
        stickyToolbar={false}
        editor={editor}
        settingsVisible={false}
      />
      {error ? (
        <Text as={'div'} variant={'body-1'} color={'danger'} className={s.errorMessage}>
          {error}
        </Text>
      ) : null}
    </div>
  );
});
