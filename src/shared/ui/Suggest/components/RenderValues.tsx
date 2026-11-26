import { Label } from '@gravity-ui/uikit';

import { type TSuggestBaseValue } from '../types';

import s from '../Suggest.module.scss';

export type TRenderValuesProps<T extends TSuggestBaseValue> = {
  value: T[];
  onChange?: (value: T[]) => void;
};

export const DefaultRenderValues = <T extends TSuggestBaseValue>({ value, onChange }: TRenderValuesProps<T>) => {
  return (
    <>
      {value.map((item) => (
        <Label
          className={s.value}
          key={item.key}
          type={'close'}
          onCloseClick={() => onChange?.(value.filter(({ key }) => item.key !== key))}
          size={'s'}
          title={item.label}
        >
          {item.label}
        </Label>
      ))}
    </>
  );
};
