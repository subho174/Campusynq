"use server";

import mongoose from "mongoose";
import connectDB from "../db/connectDB";
import User from "../models/user.model";
import {
  baseUserSchema,
  BaseUserSchemaType,
  facultySchema,
  studentSchema,
} from "../schemas/userSchema";
import formActionWrapper from "../utils/formActionWrapper";
import Student from "../models/student.model";
import Faculty from "../models/faculty.model";
import z from "zod";

export const createUserAccount = formActionWrapper<BaseUserSchemaType>(
  async (data) => {
    const validatedUserData = baseUserSchema.parse(data);

    await connectDB();

    const existingUser = await User.findOne({
      $or: [
        { email: validatedUserData.email },
        { phone: validatedUserData.phone },
      ],
    });
    if (existingUser)
      return { status: 400, message: "User is already registered " };

    const session = await mongoose.startSession();
    try {
      session.startTransaction();

      const [newUser] = await User.create([validatedUserData], { session });
      if (!newUser) throw new Error("Failed to register user");

      if (validatedUserData.role === "Student") {
        const validatedStudentData = studentSchema.parse(data);

        await Student.create(
          [{ userId: newUser._id, ...validatedStudentData }],
          {
            session,
          }
        );
      } else if (validatedUserData.role === "Faculty") {
        const validatedFacultyData = facultySchema.parse(data);

        await Faculty.create(
          [{ userId: newUser._id, ...validatedFacultyData }],
          {
            session,
          }
        );
      }

      await session.commitTransaction();
      return { status: 201, message: "Account is registered successfully" };
    } catch (error) {
      await session.abortTransaction();

      if (error instanceof z.ZodError) throw error;
      console.error(error);
      return { status: 500, message: "Failed to register account" };
    } finally {
      session.endSession();
    }
  }
);
