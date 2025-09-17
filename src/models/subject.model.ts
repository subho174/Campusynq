import { Model, model, models, Schema } from "mongoose";
import { SubjectDocument } from "../types/subject";

const subjectSchema: Schema<SubjectDocument> = new Schema(
  {
    title: {
      type: String,
      required: [true, "Subject title is required"],
      unique: true,
      trim: true,
    },
    code: {
      type: String,
      required: [true, "Subject code is required"],
      unique: true,
      trim: true,
    },
    // course: { type: Schema.Types.ObjectId, ref: "Course" },
    semester: Number,
    credits: {
      type: Number,
      required: [true, "Number of credits is required"],
    },
    faculty: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    subjectType: {
      type: String,
      required: [true, "Subject type is required"],
      enum: ["Core", "Elective", "Breadth", "Lab", "Project"],
    },
  },
  { timestamps: true }
);

const Subject =
  (models.Subject as Model<SubjectDocument>) ||
  model<SubjectDocument>("Subject", subjectSchema);

export default Subject;
