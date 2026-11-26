import { type FC } from 'react';

import { SegmentedControl } from '../SegmentedControl';

import { LANGUAGE_OPTIONS, type Language } from './constants';

type TLanguageTogglerProps = {
  className?: string;
  value: Language;
  onChange: (value: Language) => void;
};

export const LanguageToggler: FC<TLanguageTogglerProps> = (props) => {
  const { className, value, onChange } = props;

  return <SegmentedControl className={className} options={LANGUAGE_OPTIONS} value={value} onChange={onChange} />;
};
