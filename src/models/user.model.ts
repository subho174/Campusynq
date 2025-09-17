import { Model, model, models, Schema } from "mongoose";
import { UserDocument } from "../types/user";
import bcrypt from 'bcryptjs';
import { roles } from "../schemas/userSchema";

const userSchema: Schema<UserDocument> = new Schema(
  {
    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      unique: true,
      trim: true,
      // index: true,
    },
    password: {
      type: String,
      trim: true,
    },
    role: {
      type: String,
      enum: roles,
      required: [true, "Role is required"],
    },
    username: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    phone: {
      type: String,
      unique: true,
      trim: true,
      //  index: true
    },
    // For password reset / verification
    resetPasswordToken: {
      type: String,
      unique: true,
      sparse: true // only documents with a non-null resetPasswordToken are indexed for uniqueness.
    },
  },
  { timestamps: true }
);


userSchema.pre("save", async function (next) {
  if (this.isModified("password"))
    this.password = await bcrypt.hash(this.password!, 10);

  next();
});

const User =
  (models.User as Model<UserDocument>) ||
  model<UserDocument>("User", userSchema);

export default User;
