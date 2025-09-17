import { Model, model, models, Schema } from "mongoose";
import { DepartmentDocument } from "../types/department";
import { departments } from "../schemas/userSchema";

const departmentSchema: Schema<DepartmentDocument> = new Schema(
  {
    name: {
      type: String,
      required: [true, "Department name is required"],
      enum: departments,
    },
    hod: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

const Department =
  (models.Department as Model<DepartmentDocument>) ||
  model<DepartmentDocument>("Department", departmentSchema);

export default Department;
