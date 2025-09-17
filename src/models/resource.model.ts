import { Model, model, models, Schema } from "mongoose";
import { ResourceDocument } from "../types/resource";

const resourceSchema: Schema<ResourceDocument> = new Schema(
  {
    title: {
      type: String,
      required: [true, "Resource title is required"],
    },
    subject: {
      type: Schema.Types.ObjectId,
      ref: "Subject",
    },
    uploadedBy: {
      type: Schema.Types.ObjectId,
      ref: "Resource",
    },
    file: {
      filename: String,
      url: String,
      // size: Number,
    },
    description: {
      type: String,
      trim: true,
    },
    tag: {
      type: String,
      enum: ["Lecture", "Syllabus", "Lab", "PYQs"],
    },
  },
  { timestamps: true }
);


const Resource =
  (models.Resource as Model<ResourceDocument>) ||
  model<ResourceDocument>("Resource", resourceSchema);

export default Resource;
