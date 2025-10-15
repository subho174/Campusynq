import NextAuth, { DefaultSession } from "next-auth";
import { UserRoleType } from "./user";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name: string;
      email: string;
      role: UserRoleType;
    } & DefaultSession["user"];
  }
  interface User {
    id: string;
    name: string;
    email: string;
    role: UserRoleType
    password?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    name: string;
    email: string;
    role: UserRoleType;
  }
}
