export enum TranslateDirection {
  RU_EN = 'ru-en',
  EN_RU = 'en-ru',
}

export type TRunTranslateArgs = {
  text: string;
  direction: TranslateDirection;
};

export type TRunTranslateResponse = {
  text: string[];
};
