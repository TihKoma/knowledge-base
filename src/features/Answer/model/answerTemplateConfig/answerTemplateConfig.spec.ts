import { describe, expect, it, vi } from 'vitest';

import { AnswerType, type TAnswer, type TAnswerTemplate } from 'entities/question/api/types';

import {
  QUICK_ANSWER_TEMPLATE_CONFIG,
  type TAnswerTemplateConfig,
  type TAnswerTemplateField,
  getAnswerTemplateConfig,
  getAnswerTemplateConfigs,
  isAnswerTemplateFieldDisabled,
  isAnswerTemplateFieldRequired,
  isAnswerTemplateFieldVisible,
  shouldUseAnswerTemplateDefault,
} from './answerTemplateConfig';

vi.mock('entities/question', async () => {
  const actual = await vi.importActual('entities/question/api/types');

  return {
    AnswerType: actual.AnswerType,
    AudienceType: actual.AudienceType,
  };
});

const createTemplate = (overrides: Partial<TAnswerTemplate> = {}): TAnswerTemplate => ({
  id: 'template-id',
  slug: AnswerType.NotApplicable,
  name: 'Не применим',
  requiredFields: {},
  defaultValues: {},
  ...overrides,
});

const createConfig = (overrides: Partial<TAnswerTemplateConfig> = {}): TAnswerTemplateConfig => ({
  type: AnswerType.NotApplicable,
  name: '',
  answerTemplateId: null,
  requiredFields: {},
  defaultValues: {},
  payloadDefaultValues: {},
  ...overrides,
});

const FIELD: TAnswerTemplateField = 'responseTemplateRu';

describe('getAnswerTemplateConfigs', () => {
  describe('фичефлаг выключен', () => {
    it('возвращает по одному конфигу на каждое значение AnswerType', () => {
      const configs = getAnswerTemplateConfigs([], false);

      expect(configs.map((config) => config.type)).toEqual(Object.values(AnswerType));
    });

    it('возвращает доступный QuickAnswer-конфиг как ссылку на QUICK_ANSWER_TEMPLATE_CONFIG', () => {
      const configs = getAnswerTemplateConfigs([], false);
      const quickAnswer = configs.find((config) => config.type === AnswerType.QuickAnswer);

      expect(quickAnswer).toBe(QUICK_ANSWER_TEMPLATE_CONFIG);
    });

    it('делает все backend-типы disabled даже при наличии подходящих шаблонов', () => {
      const template = createTemplate({ slug: AnswerType.NotApplicable });

      const configs = getAnswerTemplateConfigs([template], false);
      const notApplicable = configs.find((config) => config.type === AnswerType.NotApplicable);

      expect(notApplicable?.type).toBe(AnswerType.NotApplicable);
      expect(notApplicable?.disabled).toBe(true);
    });
  });

  describe('фичефлаг включен', () => {
    it('маппит backend-шаблон в конфиг по совпадению slug с AnswerType', () => {
      const template = createTemplate({
        id: 'tpl-1',
        slug: AnswerType.NotApplicable,
        name: 'Не применим для аудитории',
        requiredFields: { responseTemplateRu: { visible: false, required: false } },
        defaultValues: {},
      });

      const configs = getAnswerTemplateConfigs([template], true);
      const notApplicable = configs.find((config) => config.type === AnswerType.NotApplicable);

      expect(notApplicable).toMatchObject({
        type: AnswerType.NotApplicable,
        name: 'Не применим для аудитории',
        answerTemplateId: 'tpl-1',
        requiredFields: { responseTemplateRu: { visible: false, required: false } },
      });
      expect(notApplicable?.disabled).toBeUndefined();
    });

    it('делает тип disabled, если для него нет backend-шаблона', () => {
      const configs = getAnswerTemplateConfigs([], true);
      const notApplicable = configs.find((config) => config.type === AnswerType.NotApplicable);

      expect(notApplicable?.type).toBe(AnswerType.NotApplicable);
      expect(notApplicable?.disabled).toBe(true);
    });

    it('игнорирует backend-шаблон, чей slug не совпадает ни с одним AnswerType', () => {
      const template = createTemplate({ slug: 'UNKNOWN_SLUG' });

      const configs = getAnswerTemplateConfigs([template], true);

      expect(configs.find((config) => config.type === AnswerType.NotApplicable)?.disabled).toBe(true);
    });

    it('при дубликатах slug использует первый шаблон в массиве', () => {
      const first = createTemplate({ id: 'tpl-1', slug: AnswerType.NotApplicable, name: 'Первый' });
      const second = createTemplate({ id: 'tpl-2', slug: AnswerType.NotApplicable, name: 'Второй' });

      const configs = getAnswerTemplateConfigs([first, second], true);
      const notApplicable = configs.find((config) => config.type === AnswerType.NotApplicable);

      expect(notApplicable?.answerTemplateId).toBe('tpl-1');
      expect(notApplicable?.name).toBe('Первый');
    });

    it('сохраняет payloadDefaultValues как ссылку на template.defaultValues', () => {
      const defaultValues: Partial<TAnswer> = { reviewPeriod: 30, integrationWithHdportal: true };
      const template = createTemplate({ slug: AnswerType.NotApplicable, defaultValues });

      const configs = getAnswerTemplateConfigs([template], true);
      const notApplicable = configs.find((config) => config.type === AnswerType.NotApplicable);

      expect(notApplicable?.payloadDefaultValues).toBe(defaultValues);
    });

    it('игнорирует backend-шаблон со slug=QUICK_ANSWER — QuickAnswer остаётся базовым fallback-конфигом', () => {
      const template = createTemplate({
        id: 'tpl-quick',
        slug: AnswerType.QuickAnswer,
        name: 'Имя c бэка',
        requiredFields: { responseTemplateRu: { visible: false, required: false } },
        defaultValues: { responseTemplateRu: 'с бэка' },
      });

      const configs = getAnswerTemplateConfigs([template], true);
      const quickAnswer = configs.find((config) => config.type === AnswerType.QuickAnswer);

      expect(quickAnswer).toBe(QUICK_ANSWER_TEMPLATE_CONFIG);
    });
  });
});

describe('getAnswerTemplateConfig', () => {
  it('возвращает конфиг, найденный по типу, если он не disabled', () => {
    const notApplicable = createConfig({ type: AnswerType.NotApplicable, name: 'Не применим' });

    const result = getAnswerTemplateConfig([QUICK_ANSWER_TEMPLATE_CONFIG, notApplicable], AnswerType.NotApplicable);

    expect(result).toBe(notApplicable);
  });

  it('возвращает QuickAnswer-конфиг, если найденный конфиг помечен disabled', () => {
    const disabled = createConfig({ type: AnswerType.NotApplicable, disabled: true });

    const result = getAnswerTemplateConfig([QUICK_ANSWER_TEMPLATE_CONFIG, disabled], AnswerType.NotApplicable);

    expect(result).toBe(QUICK_ANSWER_TEMPLATE_CONFIG);
  });

  it('возвращает QuickAnswer-конфиг, если конфига для запрошенного типа нет в списке', () => {
    const result = getAnswerTemplateConfig([QUICK_ANSWER_TEMPLATE_CONFIG], AnswerType.NotApplicable);

    expect(result).toBe(QUICK_ANSWER_TEMPLATE_CONFIG);
  });
});

describe('isAnswerTemplateFieldVisible', () => {
  it('возвращает true по умолчанию, если поле не указано в requiredFields', () => {
    const config = createConfig({ requiredFields: {} });

    expect(isAnswerTemplateFieldVisible(config, FIELD)).toBe(true);
  });

  it('возвращает false, если в конфиге явно проставлено visible=false', () => {
    const config = createConfig({ requiredFields: { [FIELD]: { visible: false, required: false } } });

    expect(isAnswerTemplateFieldVisible(config, FIELD)).toBe(false);
  });
});

describe('isAnswerTemplateFieldDisabled', () => {
  it('возвращает false по умолчанию, если поле не указано в requiredFields', () => {
    const config = createConfig({ requiredFields: {} });

    expect(isAnswerTemplateFieldDisabled(config, FIELD)).toBe(false);
  });

  it('возвращает true, если в конфиге явно проставлено disabled=true', () => {
    const config = createConfig({
      requiredFields: { [FIELD]: { visible: true, required: false, disabled: true } },
    });

    expect(isAnswerTemplateFieldDisabled(config, FIELD)).toBe(true);
  });
});

describe('isAnswerTemplateFieldRequired', () => {
  it('возвращает true, когда поле visible, required и не disabled', () => {
    const config = createConfig({ requiredFields: { [FIELD]: { visible: true, required: true } } });

    expect(isAnswerTemplateFieldRequired(config, FIELD)).toBe(true);
  });

  it('возвращает false, если поле required, но не visible', () => {
    /**
     * значение из defaultValues в скрытых required полях проставляется в форму перед отправкой,
     * после валидации, а isAnswerTemplateFieldRequired используется на этапе валидации
     */
    const config = createConfig({ requiredFields: { [FIELD]: { visible: false, required: true } } });

    expect(isAnswerTemplateFieldRequired(config, FIELD)).toBe(false);
  });

  it('возвращает false, если поле required, но disabled', () => {
    /**
     * значение из defaultValues в скрытых required полях проставляется в форму перед отправкой,
     * после валидации, а isAnswerTemplateFieldRequired используется на этапе валидации
     */
    const config = createConfig({
      requiredFields: { [FIELD]: { visible: true, required: true, disabled: true } },
    });

    expect(isAnswerTemplateFieldRequired(config, FIELD)).toBe(false);
  });

  it('возвращает false, если поле не required', () => {
    const config = createConfig({ requiredFields: { [FIELD]: { visible: true, required: false } } });

    expect(isAnswerTemplateFieldRequired(config, FIELD)).toBe(false);
  });

  it('возвращает false по дефолту, если поле не указано в requiredFields (required=false)', () => {
    const config = createConfig({ requiredFields: {} });

    expect(isAnswerTemplateFieldRequired(config, FIELD)).toBe(false);
  });
});

describe('shouldUseAnswerTemplateDefault', () => {
  it('возвращает true, если поле невидимое', () => {
    const config = createConfig({ requiredFields: { [FIELD]: { visible: false, required: false } } });

    expect(shouldUseAnswerTemplateDefault(config, FIELD)).toBe(true);
  });

  it('возвращает true, если поле disabled', () => {
    const config = createConfig({
      requiredFields: { [FIELD]: { visible: true, required: false, disabled: true } },
    });

    expect(shouldUseAnswerTemplateDefault(config, FIELD)).toBe(true);
  });

  it('возвращает false, если поле обычно видимое и не disabled', () => {
    const config = createConfig({ requiredFields: { [FIELD]: { visible: true, required: false } } });

    expect(shouldUseAnswerTemplateDefault(config, FIELD)).toBe(false);
  });

  it('возвращает false по дефолту, если поле не указано в requiredFields', () => {
    const config = createConfig({ requiredFields: {} });

    expect(shouldUseAnswerTemplateDefault(config, FIELD)).toBe(false);
  });
});
