"use server";

import connectDB from "../db/connectDB";
import Subject from "../models/subject.model";
import { subjectSchema, SubjectSchemaType } from "../schemas/subjectSchema";
import formActionWrapper from "../utils/formActionWrapper";

export const addNewSubject = formActionWrapper<SubjectSchemaType>(
  async (data) => {
    const validatedData = subjectSchema.parse(data);
    await connectDB();

    const existingSubject = await Subject.findOne({
      $or: [{ title: validatedData.title }, { code: validatedData.code }],
    });
    if (existingSubject)
      return { status: 400, message: "Subject is already registered " };

    const newSubject = await Subject.create(validatedData);

    if (!newSubject) return { status: 400, message: "Failed to add subject" };

    return { status: 201, message: "Added new subject successfully" };
  }
);
