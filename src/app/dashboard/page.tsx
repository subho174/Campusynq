import Admin from "@/src/components/dashboard/Admin";
import Faculty from "@/src/components/dashboard/Faculty";
import Student from "@/src/components/dashboard/Student";
import connectDB from "@/src/db/connectDB";
import User from "@/src/models/user.model";
import getAuthenticatedUser from "@/src/utils/getAuthenticatedUser";
import { redirect } from "next/navigation";
import React from "react";

const Dashboard = async () => {
  let role = "";
  try {
    const user = await getAuthenticatedUser();
    if (!user) redirect("/sign-in");

    const { email } = user;

    await connectDB();

    const dbUser = await User.findOne({ email }).select("role").lean();

    if (!dbUser) throw new Error("Account not found. Please try again");

    role = dbUser.role;
  } catch (error) {
    console.error(error);
    throw error;
  }

  if (role === "Student") return <Student />;
  if (role === "Faculty") return <Faculty />;
  if (role === "Admin") return <Admin />;
};

export default Dashboard;
