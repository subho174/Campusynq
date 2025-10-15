import { Model, model, models, Schema } from "mongoose";
import { ElectivePreferenceDocument } from "../types/elective";

const electivePreferenceSchema = new Schema(
  {
    studentId: {
      type: Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },
    academicYear: {
      type: Number,
      default: new Date().getUTCFullYear(),
    },
    preferences: [
      {
        electiveId: {
          type: Schema.Types.ObjectId,
          ref: "Elective",
          required: true,
        },
         _id: false,
      },
    ],
  },
  { timestamps: true }
);

const ElectivePreference =
  (models.ElectivePreference as Model<ElectivePreferenceDocument>) ||
  model<ElectivePreferenceDocument>(
    "ElectivePreference",
    electivePreferenceSchema
  );

export default ElectivePreference;
