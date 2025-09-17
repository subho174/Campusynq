import { Document, Types } from "mongoose";

export type SubjectType = "Core" | "Elective" | "Breadth" | "Lab" | "Project";

export interface ISubject {
    _id?: Types.ObjectId,
  title: string;
  code: string;
//   course?: Types.ObjectId;
  semester?: number;
  credits?: number;
  faculty?: Types.ObjectId[];
  subjectType?: SubjectType;
  createdAt?: Date;
  updatedAt?: Date;
}

export type SubjectDocument = ISubject & Document;
