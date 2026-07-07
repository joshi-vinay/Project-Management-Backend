export interface BaseSchema {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  createdBy?: string;
}