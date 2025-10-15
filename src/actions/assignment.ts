"use server";

import connectDB from "../db/connectDB";
import { Assignment } from "../models/assignment.model";
import {
  assignmentSchema,
  AssignmentSchemaType,
} from "../schemas/assignmentSchema";
import formActionWrapper from "../utils/formActionWrapper";

export const addNewAssignment = formActionWrapper<AssignmentSchemaType>(
  async (data, user) => {
    const validatedData = assignmentSchema.parse(data);
    await connectDB();

    // converting dueDate to match user's timezone
    if (validatedData.dueDate) {
      const { dueDate } = validatedData;
      validatedData.dueDate = new Date(
        dueDate.getTime() + dueDate.getTimezoneOffset() * 60000
      );
    }

    const assignment = await Assignment.create({
      ...validatedData,
      createdBy: user.id,
    });
    if (!assignment)
      return { status: 400, message: "Failed to add assignment" };

    return { status: 201, message: "Added new assignment successfully" };
  }
);
