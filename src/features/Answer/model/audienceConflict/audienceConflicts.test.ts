/* eslint-disable unicorn/no-unused-properties */
import { describe, expect, it } from 'vitest';

import { AudienceType, type TAnswer, type TAudience } from 'entities/question/api/types';
import { ReviewStatus } from 'shared/types';

import { getLegalEntityOptionConflictId, hasAudienceConflict, hasAudienceOptionConflict } from './audienceConflicts';

const country = { id: 'country-1', name: 'Country 1', type: AudienceType.COUNTRY, parentId: null };
const allCountries = {
  id: 'all-countries',
  name: 'All countries',
  type: AudienceType.ALL_COUNTRIES,
  parentId: null,
};
const otherCountry = { id: 'country-2', name: 'Country 2', type: AudienceType.COUNTRY, parentId: null };
const legalEntity = {
  id: 'legal-entity-1',
  name: 'Legal entity 1',
  type: AudienceType.LEGAL_ENTITY,
  parentId: country.id,
};
const sameCountryLegalEntity = {
  id: 'legal-entity-2',
  name: 'Legal entity 2',
  type: AudienceType.LEGAL_ENTITY,
  parentId: country.id,
};
const lastSameCountryLegalEntity = {
  id: 'legal-entity-3',
  name: 'Legal entity 3',
  type: AudienceType.LEGAL_ENTITY,
  parentId: country.id,
};
const otherLegalEntity = {
  id: 'legal-entity-4',
  name: 'Legal entity 4',
  type: AudienceType.LEGAL_ENTITY,
  parentId: otherCountry.id,
};
const subdivision = { id: 'subdivision-1', name: 'Subdivision 1', type: AudienceType.SUBDIVISIONS, parentId: null };
const allSubdivisions = {
  id: 'all-subdivisions',
  name: 'All subdivisions',
  type: AudienceType.ALL_SUBDIVISIONS,
  parentId: null,
};
const otherSubdivision = {
  id: 'subdivision-2',
  name: 'Subdivision 2',
  type: AudienceType.SUBDIVISIONS,
  parentId: null,
};

const createAnswer = (id: string, audiences: TAudience[]): TAnswer => ({
  id,
  responseTemplateRu: null,
  responseTemplateEn: null,
  internalResolution: null,
  status: ReviewStatus.ACTUAL,
  reviewPeriod: 30,
  reviewDate: '2026-01-01T00:00:00.000Z',
  experts: [],
  editors: [],
  macros: [],
  audiences,
  integrationWithHdportal: false,
  integrationWithAiAgent: false,
});

describe('hasAudienceConflict', () => {
  it('находит существующий ответ с тем же юрлицом и подразделением', () => {
    const answers = [createAnswer('existing-answer', [legalEntity, subdivision])];

    expect(
      hasAudienceConflict({
        answers,
        answerId: null,
        legalEntity: [{ id: legalEntity.id }],
        subdivision: [{ key: subdivision.id }],
      }),
    ).toBe(true);
  });

  it('не считает пустой выбор юрлица выбором всех юрлиц', () => {
    const answers = [createAnswer('existing-answer', [legalEntity, subdivision])];

    expect(
      hasAudienceConflict({
        answers,
        answerId: null,
        legalEntity: [],
        subdivision: [{ key: subdivision.id }],
      }),
    ).toBe(false);
  });

  it('не считает пустой выбор подразделения выбором всех подразделений', () => {
    const answers = [createAnswer('existing-answer', [legalEntity, subdivision])];

    expect(
      hasAudienceConflict({
        answers,
        answerId: null,
        legalEntity: [{ id: legalEntity.id }],
        subdivision: [],
      }),
    ).toBe(false);
  });

  it('игнорирует текущий редактируемый ответ', () => {
    const answers = [createAnswer('current-answer', [legalEntity, subdivision])];

    expect(
      hasAudienceConflict({
        answers,
        answerId: 'current-answer',
        legalEntity: [{ id: legalEntity.id }],
        subdivision: [{ key: subdivision.id }],
      }),
    ).toBe(false);
  });

  it('не находит конфликт между страной и дочерним юрлицом', () => {
    expect(
      hasAudienceConflict({
        answers: [createAnswer('country-answer', [country, subdivision])],
        answerId: null,
        legalEntity: [{ id: legalEntity.id }],
        subdivision: [{ key: subdivision.id }],
      }),
    ).toBe(false);

    expect(
      hasAudienceConflict({
        answers: [createAnswer('legal-entity-answer', [legalEntity, subdivision])],
        answerId: null,
        legalEntity: [{ id: country.id }],
        subdivision: [{ key: subdivision.id }],
      }),
    ).toBe(false);
  });

  it('не находит конфликт, если пересекается только одна ось аудитории', () => {
    const answers = [createAnswer('existing-answer', [legalEntity, subdivision])];

    expect(
      hasAudienceConflict({
        answers,
        answerId: null,
        legalEntity: [{ id: legalEntity.id }],
        subdivision: [{ key: otherSubdivision.id }],
      }),
    ).toBe(false);

    expect(
      hasAudienceConflict({
        answers,
        answerId: null,
        legalEntity: [{ id: otherLegalEntity.id }],
        subdivision: [{ key: subdivision.id }],
      }),
    ).toBe(false);
  });

  it('не считает все страны пересечением с конкретным юрлицом', () => {
    expect(
      hasAudienceConflict({
        answers: [createAnswer('all-countries-answer', [allCountries, subdivision])],
        answerId: null,
        legalEntity: [{ id: legalEntity.id }],
        subdivision: [{ key: subdivision.id }],
      }),
    ).toBe(false);

    expect(
      hasAudienceConflict({
        answers: [createAnswer('legal-entity-answer', [legalEntity, subdivision])],
        answerId: null,
        legalEntity: [{ id: allCountries.id }],
        subdivision: [{ key: subdivision.id }],
      }),
    ).toBe(false);
  });

  it('не считает все подразделения пересечением с конкретным подразделением', () => {
    expect(
      hasAudienceConflict({
        answers: [createAnswer('all-subdivisions-answer', [legalEntity, allSubdivisions])],
        answerId: null,
        legalEntity: [{ id: legalEntity.id }],
        subdivision: [{ key: subdivision.id }],
      }),
    ).toBe(false);

    expect(
      hasAudienceConflict({
        answers: [createAnswer('subdivision-answer', [legalEntity, subdivision])],
        answerId: null,
        legalEntity: [{ id: legalEntity.id }],
        subdivision: [{ key: allSubdivisions.id }],
      }),
    ).toBe(false);
  });
});

describe('hasAudienceOptionConflict', () => {
  it('не блокирует опции, пока противоположная ось не выбрана', () => {
    const answers = [createAnswer('existing-answer', [legalEntity, subdivision])];

    expect(
      hasAudienceOptionConflict({
        answers,
        answerId: null,
        axis: 'legalEntity',
        optionId: legalEntity.id,
        legalEntity: [],
        subdivision: [],
      }),
    ).toBe(false);

    expect(
      hasAudienceOptionConflict({
        answers,
        answerId: null,
        axis: 'subdivision',
        optionId: subdivision.id,
        legalEntity: [],
        subdivision: [],
      }),
    ).toBe(false);
  });

  it('блокирует опцию юрлица, если выбранное подразделение создаст дубль ответа', () => {
    const answers = [createAnswer('existing-answer', [legalEntity, subdivision])];

    expect(
      hasAudienceOptionConflict({
        answers,
        answerId: null,
        axis: 'legalEntity',
        optionId: legalEntity.id,
        legalEntity: [],
        subdivision: [{ key: subdivision.id }],
      }),
    ).toBe(true);
  });

  it('блокирует опцию подразделения, если выбранное юрлицо создаст дубль ответа', () => {
    const answers = [createAnswer('existing-answer', [legalEntity, subdivision])];

    expect(
      hasAudienceOptionConflict({
        answers,
        answerId: null,
        axis: 'subdivision',
        optionId: subdivision.id,
        legalEntity: [{ id: legalEntity.id }],
        subdivision: [],
      }),
    ).toBe(true);
  });
});

describe('getLegalEntityOptionConflictId', () => {
  it('возвращает id родителя для единственного дочернего юрлица', () => {
    const optionId = getLegalEntityOptionConflictId({
      option: legalEntity,
      options: [country, legalEntity],
      legalEntity: [],
    });

    expect(optionId).toBe(country.id);
  });

  it('возвращает id родителя для последнего невыбранного дочернего юрлица', () => {
    const selectedLegalEntity = [{ id: legalEntity.id }, { id: sameCountryLegalEntity.id }];
    const optionId = getLegalEntityOptionConflictId({
      option: lastSameCountryLegalEntity,
      options: [country, legalEntity, sameCountryLegalEntity, lastSameCountryLegalEntity],
      legalEntity: selectedLegalEntity,
    });

    expect(optionId).toBe(country.id);
    expect(
      hasAudienceOptionConflict({
        answers: [createAnswer('country-answer', [country, subdivision])],
        answerId: null,
        axis: 'legalEntity',
        optionId,
        legalEntity: selectedLegalEntity,
        subdivision: [{ key: subdivision.id }],
      }),
    ).toBe(true);
  });

  it('возвращает id дочернего юрлица, если его выбор не схлопнется в родителя', () => {
    const optionId = getLegalEntityOptionConflictId({
      option: lastSameCountryLegalEntity,
      options: [country, legalEntity, sameCountryLegalEntity, lastSameCountryLegalEntity],
      legalEntity: [{ id: legalEntity.id }],
    });

    expect(optionId).toBe(lastSameCountryLegalEntity.id);
  });
});
