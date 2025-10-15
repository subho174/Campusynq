import { Model, model, models, Schema } from "mongoose";
import { StudentDocument } from "../types/student";
import { programs } from "../schemas/userSchema";

const studentSchema: Schema<StudentDocument> = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    rollNumber: {
      type: String,
      required: [true, "Roll number is required"],
      unique: true,
      trim: true,
    },
    program: {
      type: String,
      required: [true, "Program type is required"],
      enum: programs,
    },
    department: {
      // type: Schema.Types.ObjectId,
      // ref: "Department",
      type: String,
      required: [true, "Department is required"],
    },
    admissionYear: {
      type: Number,
      required: [true, "Admission Year is required"],
    },
    currentSemester: {
      type: Number,
      min: [1, "Minimum semester is 1"],
      max: [10, "Maximum semester is 10"],
    },
    assignments: [
      {
        type: Schema.Types.ObjectId,
        ref: "AssignmentSubmission",
      },
    ],
    hostelAllocationId: {
      type: Schema.Types.ObjectId,
      ref: "HostelAllocation",
    },
    isAlumni: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Student =
  (models.Student as Model<StudentDocument>) ||
  model<StudentDocument>("Student", studentSchema);

export default Student;
