import NewAssignmentForm from "@/src/components/forms/NewAssignmentForm";
import connectDB from "@/src/db/connectDB";
import { Assignment } from "@/src/models/assignment.model";
import getAuthenticatedUser from "@/src/utils/getAuthenticatedUser";
import React from "react";
import { IAssignment } from "@/src/types/assignment";
import AssignmentCard from "@/src/components/assignments/AssignmentCard";

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  let assignments: IAssignment[] = [];

  try {
    await connectDB();

    assignments = await Assignment.find({
      createdBy: (await getAuthenticatedUser())?.id,
      subject: (await params).id,
    })
      .select("-createdAt -createdBy -subject -updatedAt -__v")
      .lean();
  } catch (error) {
    console.error(error);
  }
  return (
    <div className="space-y-6 mx-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Assignments</h2>
        <NewAssignmentForm />
      </div>
      <div className="py-8 md:mr-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {assignments.length > 0 ? (
          assignments.map((assignment) => (
            <AssignmentCard
              key={assignment._id?.toString()}
              assignment={{ ...assignment, _id: assignment._id?.toString() }}
            />
          ))
        ) : (
          <div className="col-span-full text-center text-lg text-gray-400 mt-12">
            No assignments found for this subject.
          </div>
        )}
      </div>
    </div>
  );
};

export default page;
