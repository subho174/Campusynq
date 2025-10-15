import z from "zod";
import { ResponseType } from "../components/forms/HandleServerAction";
import getAuthenticatedUser from "./getAuthenticatedUser";
import { User } from "next-auth";

const formActionWrapper = <formDataType>(
  fn: (formData: formDataType, user: User) => Promise<ResponseType>
) => {
  return async (formData: formDataType): Promise<ResponseType> => {
    try {
      const user = await getAuthenticatedUser();
      if (!user) return { status: 401, message: "Unauthorized. Please Login" };

      return await fn(formData, user);
    } catch (error) {
      console.error(error);

      if (error instanceof z.ZodError) {
        return {
          status: 400,
          message: error.issues[0]?.message || "Validation failed",
        };
      }

      return {
        status: 500,
        message: "Internal Server Error",
      };
    }
  };
};

export default formActionWrapper;
