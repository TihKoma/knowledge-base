export enum MediaEntityType {
  Folder = 'folder',
  Question = 'question',
}

export type TUploadMediaParams = {
  file: File;
  entityType: MediaEntityType;
  entityId: string;
};

export type TUploadMediaResponse = {
  fileId: string;
  link: string;
};
