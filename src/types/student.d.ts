import { Schema, model, models, Document, Types } from "mongoose";

// export interface FeeStatus {
//   totalFee: number;
//   paid: number;
//   due: number;
//   transactions: Types.ObjectId[];
// }

export type ProgramType = "B.Tech" | "M.Tech" | "B.Sc." | "M.Sc." | "Ph.D.";

export interface IStudent {
  _id?: Types.ObjectId;
  userId?: Types.ObjectId;
  rollNumber: string;
  program?: ProgramType;
  // department?: Types.ObjectId;
  department?: String;
  admissionYear?: number;
  currentSemester?: number;
  //   batch?: string;
  //   address?: string;
  assignments?: Types.ObjectId[];
  //   attendanceSummary?: Map<string, number>;
  //   feeStatus?: FeeStatus;
  hostelAllocationId?: Types.ObjectId;
  isAlumni?: boolean;
  //   instituteId: Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}

export type StudentDocument = IStudent & Document;
