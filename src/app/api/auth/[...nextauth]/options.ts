import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import connectDB from "@/src/db/connectDB";
import NextAuth, { User, Session, CredentialsSignin } from "next-auth";
import { JWT } from "next-auth/jwt";
import UserModel from "@/src/models/user.model";
import { IUser } from "@/src/types/user";

// type extendedUser = IUser & { isLoggingIn: string };
class CustomError extends CredentialsSignin {
  constructor(msg: string) {
    super();
    this.code = msg;
  }
}

export const { handlers, auth } = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    }),
    Credentials({
      id: "credentials",
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(
        credentials: Partial<Record<"username" | "email" | "password", unknown>>
        //  | "isLoggingIn"
      ) {
        try {
          const { email, password } = credentials as IUser;
          //  extendedUser;

          await connectDB();
          let user = await UserModel.findOne({ email }).select("+password");

          if (!user)
            throw new CustomError(
              "User not found. Please ask Admin to create your account."
            );

          const isPasswordCorrect = await bcrypt.compare(
            password as string,
            user.password!
          );

          if (!isPasswordCorrect) throw new CustomError("Incorrect password");

          return {
            id: user._id!.toString(),
            name: user.username,
            email: user.email,
            role: user.role,
          };
        } catch (error) {
          console.log(error);
          if (error instanceof CredentialsSignin) throw error;
          if (error instanceof Error) throw new CustomError(error.message);

          throw new CustomError(
            "An unexpected error occurred. Please try again."
          );
        }
      },
    }),
  ],
  callbacks: {
    async signIn(params) {
      try {
        const { user, account } = params;
        const { email } = user;

        await connectDB();

        if (account?.provider === "credentials") return true;

        const existingUser = await UserModel.findOne({ email });

        if (!existingUser)
          return `/sign-in?code=User not found. Please ask Admin to create your account.`;

        user.id = existingUser._id!.toString();
        user.role = existingUser.role;

        return true;
      } catch (error) {
        if (error instanceof Error) return `/sign-in?code=${error.message}`;

        return `/sign-in?code=Unknown authorization error`;
      }
    },
    async session({ session, token }: { session: Session; token: JWT }) {
      if (token) {
        session.user.id = token.id;
        session.user.name = token.name;
        session.user.email = token.email;
        session.user.role = token.role;
      }
      return session;
    },
    async jwt({ token, user }: { token: JWT; user: User }) {
      if (user) {
        token.id = user.id;
        token.name = user.name;
        token.email = user.email;
        token.role = user.role;
      }
      return token;
    },
  },
  pages: {
    signIn: "/sign-in",
  },
  session: {
    strategy: "jwt",
    maxAge: 7 * 24 * 60 * 60,
    updateAge: 15 * 60,
  },
  secret: process.env.NEXTAUTH_SECRET,
});
