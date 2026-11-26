import { describe, expect, it } from 'vitest';

import { AudienceType } from 'entities/question/@x/contentFilter';

import { type TContentFilterAudience } from '../api';

import { findMoreSpecificQuestion } from './findMoreSpecificQuestion';

const buildAudience = (overrides: Partial<TContentFilterAudience> & { id: string }): TContentFilterAudience => ({
  type: AudienceType.COUNTRY,
  parentId: null,
  depth: 0,
  name: 'audience',
  ...overrides,
});

type TAnswerStub = {
  id: string;
  audiences: TContentFilterAudience[];
};

const buildAnswer = (overrides: Partial<TAnswerStub> = {}): TAnswerStub => ({
  id: 'answer-id',
  audiences: [],
  ...overrides,
});

describe('findMoreSpecificQuestion', () => {
  it('возвращает null, когда user или answers пустые', () => {
    const answer = buildAnswer();
    const user = [buildAudience({ id: 'user-country', type: AudienceType.COUNTRY, depth: 0 })];

    expect(findMoreSpecificQuestion([], [answer])).toBeNull();
    expect(findMoreSpecificQuestion(user, [])).toBeNull();
  });

  it('возвращает null, когда аудитория ответа не совпадает с контекстом пользователя', () => {
    const user = [buildAudience({ id: 'user-country', type: AudienceType.COUNTRY, depth: 0 })];
    const answer = buildAnswer({
      audiences: [buildAudience({ id: 'another-country', type: AudienceType.COUNTRY })],
    });

    expect(findMoreSpecificQuestion(user, [answer])).toBeNull();
  });

  it('предпочитает ответы с более узкой областью', () => {
    const user = [
      buildAudience({ id: 'all-subdivisions', type: AudienceType.ALL_SUBDIVISIONS, depth: 1000 }),
      buildAudience({ id: 'country-1', type: AudienceType.COUNTRY, depth: 3 }),
      buildAudience({ id: 'subdivision-1', type: AudienceType.SUBDIVISIONS, depth: 5 }),
    ];
    const broader = buildAnswer({
      id: 'broader',
      audiences: [
        buildAudience({ id: 'country-1', type: AudienceType.COUNTRY }),
        buildAudience({
          id: 'all-subdivisions',
          type: AudienceType.ALL_SUBDIVISIONS,
        }),
      ],
    });
    const specific = buildAnswer({
      id: 'specific',
      audiences: [
        buildAudience({ id: 'country-1', type: AudienceType.COUNTRY }),
        buildAudience({
          id: 'subdivision-1',
          type: AudienceType.SUBDIVISIONS,
        }),
      ],
    });

    expect(findMoreSpecificQuestion(user, [broader, specific])?.id).toBe('specific');
  });

  it('использует глобальную аудиторию, когда ничего другое не подходит', () => {
    const user = [buildAudience({ id: 'country-1', type: AudienceType.COUNTRY, depth: 0 })];
    const globalSub = buildAnswer({
      id: 'global',
      audiences: [
        buildAudience({ id: 'country-1', type: AudienceType.COUNTRY }),
        buildAudience({
          id: 'all-subdivisions',
          type: AudienceType.ALL_SUBDIVISIONS,
        }),
      ],
    });

    expect(findMoreSpecificQuestion(user, [globalSub])?.id).toBe('global');
  });

  it('при равной глубине подразделения возвращает ответ с минимальной глубиной страны', () => {
    const user = [
      buildAudience({ id: 'country-a', type: AudienceType.COUNTRY, depth: 2 }),
      buildAudience({ id: 'country-b', type: AudienceType.COUNTRY, depth: 5 }),
      buildAudience({ id: 'subdivision', type: AudienceType.SUBDIVISIONS, depth: 1 }),
    ];

    const better = buildAnswer({
      id: 'better',
      audiences: [
        buildAudience({ id: 'country-a', type: AudienceType.COUNTRY }),
        buildAudience({
          id: 'subdivision',
          type: AudienceType.SUBDIVISIONS,
        }),
      ],
    });
    const worse = buildAnswer({
      id: 'worse',
      audiences: [
        buildAudience({ id: 'country-b', type: AudienceType.COUNTRY }),
        buildAudience({
          id: 'subdivision',
          type: AudienceType.SUBDIVISIONS,
        }),
      ],
    });

    expect(findMoreSpecificQuestion(user, [worse, better])?.id).toBe('better');
  });
});
