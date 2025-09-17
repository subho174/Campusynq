import { Document, Types } from "mongoose";

export type DepartmentType = "CSE" | "EE" | "ECE" | "CE" | "ME" | "MME" | "MNC";

export interface IDepartment {
  _id?: Types.ObjectId;
  name: DepartmentType;
  //   instituteId: Types.ObjectId;
  hod?: Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}

export type DepartmentDocument = IDepartment & Document;
