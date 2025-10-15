"use server";

import connectDB from "../db/connectDB";
import Elective from "../models/elective.model";
import ElectivePreference from "../models/electivePreference.model";
import Subject from "../models/subject.model";
import {
  electiveRegisterSchema,
  ElectiveRegisterSchemaType,
} from "../schemas/electiveSchema";
import formActionWrapper from "../utils/formActionWrapper";
import getAuthenticatedUser from "../utils/getAuthenticatedUser";

export const registerElective = formActionWrapper<ElectiveRegisterSchemaType>(
  async (data) => {
    const validatedData = electiveRegisterSchema.parse(data);
    await connectDB();

    const existingElective = await Elective.findOne({
      $or: [
        { subjectId: validatedData.subjectId },
        { academicYear: new Date().getUTCFullYear() },
      ],
    });

    if (existingElective)
      return { status: 400, message: "Elective is already registered" };

    const elective = await Elective.create(validatedData);
    if (!elective)
      return { status: 400, message: "Failed to register elective" };

    return { status: 201, message: "Elective is registered successfully" };
  }
);

export const getElectiveList = async () => {
  try {
    const user = await getAuthenticatedUser();
    if (!user) return { status: 401, message: "Unauthorized. Please Login" };

    await connectDB();

    const electives = await Subject.find({ subjectType: "Elective" })
      .select("title _id")
      .lean();

    if (!electives.length)
      return { status: 400, message: "Failed to find electives data" };

    return {
      status: 200,
      data: electives.map(({ title, _id }) => {
        return { _id: _id.toString(), title };
      }),
      message: "Electives data found successfully",
    };
  } catch (error) {
    console.error(error);

    return { status: 500, message: "Internal Server Error" };
  }
};

export const getRegisteredElectives = async () => {
  try {
    const user = await getAuthenticatedUser();
    if (!user) return { status: 401, message: "Unauthorized. Please Login" };

    await connectDB();

    const electives = await Elective.find({
      academicYear: new Date().getUTCFullYear(),
    })
      .select("subject -_id")
      .populate("subjectId", "title _id")
      .lean();

    if (!electives.length)
      return { status: 400, message: "Failed to find electives data" };

    return {
      status: 200,
      data: electives.map(({ subjectId: { _id, title } }) => ({
        title,
        _id: _id!.toString(),
      })),
      message: "Electives data found successfully",
    };
  } catch (error) {
    console.error(error);

    return { status: 500, message: "Internal Server Error" };
  }
};

export const submitPreference = async (
  preferences: {
    electiveId: string;
  }[]
) => {
  try {
    const user = await getAuthenticatedUser();
    if (!user) return { status: 401, message: "Unauthorized. Please Login" };
    console.log(preferences);

    if (
      preferences.length !== 5 ||
      preferences.some((e) => e.electiveId.length !== 24)
    )
      return { status: 400, message: "Please submit all valid preferences" };

    await connectDB();

    const existingPreference = await ElectivePreference.findOne({
      $or: [
        { studentId: user.id },
        { academicYear: new Date().getUTCFullYear() },
      ],
    });
    
    if (existingPreference)
      return { status: 400, message: "You have submitted preferences already" };

    const preference = await ElectivePreference.create({
      preferences,
      studentId: user.id,
    });

    if (!preference)
      return { status: 400, message: "Failed to find electives data" };

    return { status: 201, message: "Preference submitted successfully" };
  } catch (error) {
    console.error(error);

    return { status: 500, message: "Internal Server Error" };
  }
};
