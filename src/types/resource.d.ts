import { Document, Types } from "mongoose";
import { Attachment } from "./assignment";

export type ResourceTagType = "Lecture" | "Syllabus" | "Lab" | "PYQs";

export interface IResource {
      _id?: Types.ObjectId,
  title: string;
  subject?: Types.ObjectId;
  uploadedBy?: Types.ObjectId;
  file?: Attachment[];
  description?: string;
  tag: ResourceTagType;
  //   version: number;
  //   visibleTo: string[];
  //   instituteId: Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}

export type ResourceDocument = IResource & Document;
