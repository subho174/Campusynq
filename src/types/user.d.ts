import { Document, Types } from "mongoose";

export type UserRoleType = "Student" | "Faculty" | "Admin" | "Staff";
export interface IUser {
  _id: string;
  email: string;
  password?: string;
  role: UserRoleType
  // "superadmin" |
  // isActive: boolean;
  username: string;
  phone?: string;
  // avatarUrl?: string;
  // lastLoginAt?: Date;
  // instituteId?: Types.ObjectId;
  // emailVerified: boolean;
  // verificationToken?: string;
  resetPasswordToken?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export type UserDocument = IUser & Document;
