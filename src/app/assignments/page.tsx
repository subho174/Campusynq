import Subject from "@/src/models/subject.model";
import { UserRoleType } from "@/src/types/user";
import { AlertCircle, BookOpen, PlusCircle } from "lucide-react";
import React from "react";
import { auth } from "../api/auth/[...nextauth]/options";
import connectDB from "@/src/db/connectDB";
import { ISubject } from "@/src/types/subject";
import SubjectCard from "@/src/components/assignments/SubjectCard";

const Assignments = async ({
  searchParams,
}: {
  searchParams: Promise<{ role: UserRoleType }>;
}) => {
  let subjects: ISubject[] = [];

  try {
    await connectDB();
    subjects = await Subject.find({ facultyId: (await auth())?.user.id })
      .select("-createdAt -updatedAt -facultyId -__v")
      .lean();
  } catch (error) {
    console.error(error);
  }

  if (!subjects?.length)
    return (
      <div className="flex flex-col items-center justify-center h-60 text-center space-y-4 bg-neutral-900 rounded-xl p-8 shadow-lg">
        <AlertCircle className="w-12 h-12 text-red-400" />
        <h2 className="text-xl font-semibold text-white">
          No Subjects Assigned
        </h2>
        <p className="text-gray-400">
          No subject assigned to you till now. Please contact the Admin.
        </p>
      </div>
    );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {subjects.map((subject) => (
        <SubjectCard
          key={subject._id!.toString()}
          subject={{ ...subject, _id: subject._id?.toString() }}
        />
      ))}
    </div>
  );
};

export default Assignments;
