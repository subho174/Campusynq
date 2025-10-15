import { Document, Types } from "mongoose";

export type SubjectType = "Core" | "Elective" | "Breadth" | "Lab" | "Project";

export interface ISubject {
    _id?: string,
  title: string;
  code: string;
//   course?: Types.ObjectId;
  semester?: number;
  credits?: number;
  facultyId?: Types.ObjectId[];
  subjectType?: SubjectType;
  createdAt?: Date;
  updatedAt?: Date;
}

export type SubjectDocument = ISubject & Document;
