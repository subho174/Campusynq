"use server";

import connectDB from "../db/connectDB";
import Faculty from "../models/faculty.model";
import { IUser } from "../types/user";
import getAuthenticatedUser from "../utils/getAuthenticatedUser";

export const getFacultyList = async () => {
  try {
    const user = await getAuthenticatedUser();
    if (!user) return { status: 401, message: "Unauthorized. Please Login" };

    await connectDB();

    const faculties = await Faculty.find({})
      .select("userId")
      .populate("userId", "username")
      .lean();

    if (!faculties.length)
      return { status: 400, message: "Failed to find faculties data" };

    return {
      status: 200,
      data: faculties.map(({ userId }) => {
        const { _id, username } = userId as unknown as IUser;
        return {
          _id: _id.toString(),
          username,
        };
      }),
      message: "Faculties data found successfully",
    };
  } catch (error) {
    console.error(error);

    return { status: 500, message: "Internal Server Error" };
  }
};
