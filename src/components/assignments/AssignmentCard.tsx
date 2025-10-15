"use client";

import { IAssignment } from "@/src/types/assignment";
import {
  Card,
  CardHeader,
  CardFooter,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Button,
  CardBody,
  Chip,
} from "@heroui/react";
import { EllipsisVertical } from "lucide-react";

const AssignmentCard = ({ assignment }: { assignment: IAssignment }) => {
  const { _id, title, description, dueDate, attachment } = assignment;

  const checkDueDateStatus = (date: Date | undefined) => {
    if (!date) return "No Due date";

    const now = new Date();
    const due = new Date(date);
    due.setHours(0, 0, 0, 0); // normalize to start of due day

    const displayDate = new Date(due);
    displayDate.setDate(displayDate.getDate() - 1);

    if (date < now) return "Expired";

    return `Due on ${displayDate?.toDateString().split(" ").slice(1, 3).join(" ")}`;
  };

  const statusColor = (status: string) => {
    switch (status) {
      case "No Due date":
        return "success";
      case "Expired":
        return "default";
      default:
        return "warning";
    }
  };

  const status = checkDueDateStatus(dueDate);

  return (
    <Card
      key={_id}
      className="bg-neutral-900 border-2 h-47 border-neutral-800  hover:border-blue-700 transition p-1"
    >
      <CardHeader className="flex justify-between">
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold truncate">{title}</span>
        </div>
        <Dropdown>
          <DropdownTrigger>
            <div className="p-2 rounded-md border border-neutral-700 hover:bg-neutral-800 transition">
              <EllipsisVertical className="w-5 h-5 text-gray-400" />
            </div>
          </DropdownTrigger>
          <DropdownMenu aria-label="Static Actions">
            <DropdownItem key="edit">Edit Assignment</DropdownItem>
            <DropdownItem key="delete" className="text-danger" color="danger">
              Delete Assignment
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </CardHeader>

      <CardBody className="py-1">
        <p className="text-sm text-gray-300">
          {description || "No description provided."}
        </p>
      </CardBody>

      <CardFooter className="flex justify-between items-center">
        <Chip color={statusColor(status)} variant="bordered">
          {status}
        </Chip>
        <Button
          size="sm"
          color="primary"
          variant="bordered"
          isDisabled={!attachment}
        >
          <a href={attachment?.url} target="_blank" rel="noopener noreferrer">
            View
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default AssignmentCard;
