import { Model, model, models, Schema } from "mongoose";
import { ElectiveDocument } from "../types/elective";

const electiveSchema: Schema<ElectiveDocument> = new Schema(
  {
    subjectId: {
      type: Schema.Types.ObjectId,
      ref: "Subject",
      required: [true, "Subject ID is required"],
    },
    academicYear: {
      type: Number,
      default: new Date().getUTCFullYear(),
    },
    allotedSeats: {
      type: Number,
      min: [0, "Alloted seats can not be negative"],
      default: 0,
    },
    maxSeats: {
      type: Number,
      min: [1, "Minimum 1 seat must be there"],
      required: [true, "Maximum number of allowed seats is required"],
    },
  },
  { timestamps: true }
);

electiveSchema.index({ subjectId: 1, academicYear: 1 }, { unique: true });

const Elective =
  (models.Elective as Model<ElectiveDocument>) ||
  model<ElectiveDocument>("Elective", electiveSchema);

export default Elective;
