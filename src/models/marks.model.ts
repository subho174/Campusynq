import { Model, model, models, Schema } from "mongoose";
import { MarksDocument } from "../types/marks";

const marksSchema: Schema<MarksDocument> = new Schema(
  {
    student: {
      type: Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    subject: {
      type: Schema.Types.ObjectId,
      ref: "Subject",
    },
    marksObtained: {
      type: Number,
      required: [true, "Obtained marks is required"],
    },
    maxMarks: {
      type: Number,
      required: [true, "Maximum marks is required"],
    },
    grade: {
      type: String,
      enum: ["Ex", "A", "B", "C", "D", "P", "F"],
    },
    remarks: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

const Marks =
  (models.Marks as Model<MarksDocument>) ||
  model<MarksDocument>("Marks", marksSchema);

export default Marks;
