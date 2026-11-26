export type TLogin = string;

type TGetUserInfoItem = {
  login: TLogin;
  name: {
    first: { ru: string; en: string };
    last: { ru: string; en: string };
  };
};

export type TGetUserInfoResponse = {
  result: TGetUserInfoItem[];
};

export type TUserData = {
  login: TLogin;
  fullNameRu: string;
  fullNameEn: string;
};
