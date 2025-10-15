import { Model, model, models, Schema } from "mongoose";
import {
  AssignmentDocument,
  AssignmentSubmissionDocument,
} from "../types/assignment";

const assignmentSchema: Schema<AssignmentDocument> = new Schema(
  {
    title: {
      type: String,
      required: [true, "Assignment title is required"],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 100,
    },
    subject: {
      type: Schema.Types.ObjectId,
      ref: "Subject",
      required: true,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    dueDate: {
      type: Date,
      default: null,
      validate: {
        validator: function (value: Date) {
          if (!value) return true; // allow optional
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          const minDate = new Date(today);
          minDate.setDate(today.getDate() + 1);
          return value >= minDate;
        },
        message: "Due date must be at least 1 day later",
      },
    },
    maxMarks: Number,
    allowLateSubmission: {
      type: Boolean,
      default: false,
    },
    // attachments: [
    //   {
    //     filename: String,
    //     url: String,
    //     // size: Number,
    //   },
    // ],
    attachment: {
      filename: String,
      url: String,
    },
  },
  { timestamps: true }
);

const submissionSchema: Schema<AssignmentSubmissionDocument> = new Schema(
  {
    assignment: {
      type: Schema.Types.ObjectId,
      ref: "Assignment",
      required: true,
    },
    studentDetails: {
      type: Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    submittedAt: { type: Date, default: Date.now },
    files: [
      {
        filename: String,
        url: String,
        // size: Number
      },
    ],
    textResponse: {
      type: String,
      trim: true,
    },
    marksObtained: Number,
    gradedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    gradedAt: Date,
    feedback: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: ["Pending", "Submitted", "Graded", "Late"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

export const Assignment =
  (models.Assignment as Model<AssignmentDocument>) ||
  model<AssignmentDocument>("Assignment", assignmentSchema);

export const AssignmentSubmission =
  (models.AssignmentSubmission as Model<AssignmentSubmissionDocument>) ||
  model<AssignmentSubmissionDocument>("AssignmentSubmission", submissionSchema);
