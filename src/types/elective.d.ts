import { Document, Types } from "mongoose";
import { ISubject } from "./subject";
import { IStudent } from "./student";

export interface IElective {
  _id?: string;
  subjectId: ISubject;
  academicYear: number;
  allotedSeats: number;
  maxSeats: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IElectivePreference {
  studentId: Types.ObjectId;
  academicYear: number;
  prefrences: { electiveId: Types.ObjectId }[];
}

export type ElectiveDocument = IElective & Document;

export type ElectivePreferenceDocument = IElectivePreference & Document;
