"use client";

import { ISubject } from "@/src/types/subject";
import React from "react";
import { Card, CardBody, CardHeader } from "@heroui/react";
import { BookOpen, ChevronRight } from "lucide-react";
import Link from "next/link";

const SubjectCard = ({ subject }: { subject: ISubject }) => {
  const { _id, title, code, credits, semester, subjectType } = subject;

  return (
    <Card className="hover:shadow-lg transition bg-neutral-900 border border-neutral-700 p-1 w-76">
      <CardHeader className="flex justify-between">
        <div className="flex items-center gap-2 text-lg font-semibold text-white">
          <BookOpen className="w-5 h-5 text-indigo-400" />
          {title}
        </div>
        <Link href={`/assignments/${_id}`}>
          <ChevronRight />
        </Link>
      </CardHeader>

      <CardBody className="space-y-4">
        <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-gray-400">
          <p>
            <span className="font-medium text-gray-300">Code:</span> {code}
          </p>
          <p>
            <span className="font-medium text-gray-300">Credits:</span>{" "}
            {credits}
          </p>
          <p>
            <span className="font-medium text-gray-300">Semester:</span>{" "}
            {semester}
          </p>
          <p>
            <span className="font-medium text-gray-300">Type:</span>{" "}
            {subjectType}
          </p>
        </div>
      </CardBody>
    </Card>
  );
};
export default SubjectCard;
