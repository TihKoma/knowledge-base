import { Label } from '@gravity-ui/uikit';

import { type TRenderValuesProps, type TSuggestBaseValue } from '../types';

import s from '../SuggestPopup.module.scss';

export const SuggestPopupRenderValues = <T extends TSuggestBaseValue>(props: TRenderValuesProps<T>) => {
  const { value, onChange } = props;

  return (
    <>
      {value.map((item) => (
        <Label
          className={s.value}
          key={item.key}
          theme={'clear'}
          type={'close'}
          onCloseClick={() => onChange?.(value.filter(({ key }) => item.key !== key))}
          size={'xs'}
          title={item.label}
        >
          {item.label}
        </Label>
      ))}
    </>
  );
};
