import { Document, Types } from "mongoose";

export interface Leave {
  date?: Date;
  reason?: string;
  approved?: boolean;
}

export type DesignationType =
  | "Professor"
  | "Associate Professor"
  | "Assitant Professor";

export interface IFaculty {
  _id?: Types.ObjectId;
  userId?: Types.ObjectId;
  // employeeId?: string;
  // department?: Types.ObjectId;
  department?: String;
  designation?: DesignationType;
  // subjects?: Types.ObjectId[];
  //   workloadHoursPerWeek?: number;
  leavesTaken?: Leave[];
  //   instituteId: Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}

export type FacultyDocument = IFaculty & Document;
