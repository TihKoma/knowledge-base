import { AudienceType } from 'entities/question';
import type { TAudience } from 'entities/question/api';

import { t } from '../../Suggest.i18n';

import type { TLegalEntitySuggestValue, TOption } from './types';

export const getGroupedOptions = (options: TLegalEntitySuggestValue[]) => {
  const ungroupedOptions: TLegalEntitySuggestValue[] = [];
  const countries = options
    .filter(({ type }) => type === AudienceType.COUNTRY)
    .reduce<Record<string, TOption>>((result, item) => {
      result[item.key] = { ...item, children: [] };

      return result;
    }, {});

  options.forEach((item) => {
    if (item.type !== AudienceType.LEGAL_ENTITY) {
      return;
    }

    if (item.parentId && countries[item.parentId]) {
      countries[item.parentId]!.children!.push(item);
    } else {
      ungroupedOptions.push(item);
    }
  });

  const groupedOptions = Object.values(countries);

  if (ungroupedOptions.length > 0) {
    groupedOptions.push({
      id: 'other-organizations',
      name: t('otherOrganizationsGroup'),
      type: AudienceType.COUNTRY,
      parentId: null,
      key: 'other-organizations',
      label: t('otherOrganizationsGroup'),
      children: ungroupedOptions,
      isVirtualGroup: true,
    });
  }

  return groupedOptions;
};

const isValueIncludesSearch = (value: string, search: string) => value.toLowerCase().includes(search);

export const filterOptions = (options: TOption[], search: string): TOption[] => {
  search = search.trim().toLowerCase();

  if (!search) {
    return options;
  }

  const result: TOption[] = [];

  options.forEach((option) => {
    if (isValueIncludesSearch(option.name, search)) {
      result.push(option);

      return;
    }

    if (option.children) {
      const optionWithFilteredChildren = {
        ...option,
        children: option.children.filter((item) => isValueIncludesSearch(item.name, search)),
      };

      if (optionWithFilteredChildren.children.length > 0) {
        result.push(optionWithFilteredChildren);
      }
    }
  });

  return result;
};

export const getLegalEntitySuggestValue = (audience: TAudience): TLegalEntitySuggestValue => {
  return {
    ...audience,
    key: audience.id,
    label: audience.name,
  };
};
