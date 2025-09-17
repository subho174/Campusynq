"use server";

import connectDB from "../db/connectDB";
import { baseUserSchema, BaseUserSchemaType } from "../schemas/userSchema";
import formActionWrapper from "../utils/formActionWrapper";
import getAuthenticatedUser from "../utils/getAuthenticatedUser";

export const createUserAccount = formActionWrapper<BaseUserSchemaType>(
  async (data) => {
    const user = await getAuthenticatedUser();
    if (!user) return { status: 401, message: "Unauthorized. Please Login" };

    const vaildatedData = baseUserSchema.parse(data);
    console.log(vaildatedData);

    await connectDB();

    // const newUser = await User.create(vaildatedData);
    // if (!newUser)
    //   return { status: 400, message: "Failed to create new account" };

    return { status: 201, message: "Created new account successfully" };
  }
);
