import { Model, model, models, Schema } from "mongoose";
import { FacultyDocument } from "../types/faculty";
import { designations } from "../schemas/userSchema";

const facultySchema: Schema<FacultyDocument> = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    department: {
      // type: Schema.Types.ObjectId,
      // ref: "Department",
      type: String,
      required: [true, "Department is required"],
    },
    designation: {
      type: String,
      enum: designations,
      required: [true, "Role is required"],
    },
    // subjects: [
    //   {
    //     type: Schema.Types.ObjectId,
    //     ref: "Subject",
    //   },
    // ],
    leavesTaken: [
      {
        date: Date,
        type: String,
        approved: Boolean,
      },
    ],
  },
  { timestamps: true }
);

const Faculty =
  (models.Faculty as Model<FacultyDocument>) ||
  model<FacultyDocument>("Faculty", facultySchema);

export default Faculty;
