import { Document, Types } from "mongoose";

export type GradeType = "Ex" | "A" | "B" | "C" | "D" | "P" | "F";

export interface IMarks {
      _id?: Types.ObjectId,
  //   exam: Types.ObjectId;
  student: Types.ObjectId;
  subject: Types.ObjectId;
  marksObtained: number;
  maxMarks?: number;
  grade: GradeType;
  remarks?: string;
  //   instituteId: Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}

export type MarksDocument = IMarks & Document;
