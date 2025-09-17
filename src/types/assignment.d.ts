import { Document, Types } from "mongoose";

export interface Attachment {
  filename?: string;
  url?: string;
  //   size?: number;
}

export interface IAssignment {
  _id?: Types.ObjectId,
  title: string;
  description?: string;
  subject: Types.ObjectId;
  //   course?: Types.ObjectId;
  createdBy: Types.ObjectId;
  dueDate: Date;
  maxMarks?: number;
  allowLateSubmission: boolean;
  attachments?: Attachment[];
  //   visibleTo?: string[]; // optional array of batch/section IDs
  createdAt?: Date;
  updatedAt?: Date;
}

export type SubmissionStatus = "Pending" | "Submitted" | "Graded" | "Late";

export interface IAssignmentSubmission {
  _id?: Types.ObjectId,
  assignment: Types.ObjectId;
  studentDetails: Types.ObjectId;
  submittedAt?: Date;
  files?: Attachment[];
  textResponse?: string;
  marksObtained?: number;
  gradedBy?: Types.ObjectId;
  gradedAt?: Date;
  feedback?: string;
  status?: SubmissionStatus;
  createdAt?: Date;
  updatedAt?: Date;
}

export type AssignmentDocument = IAssignment & Document;

export type AssignmentSubmissionDocument = IAssignmentSubmission & Document;
