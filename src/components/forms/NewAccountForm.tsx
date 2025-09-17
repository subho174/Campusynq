"use client";

import HandleServerAction from "@/src/components/forms/HandleServerAction";
import {
  baseUserSchema,
  facultySchema,
  studentSchema,
} from "@/src/schemas/userSchema";
import { Button } from "@heroui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { defineStepper } from "@stepperize/react";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";
import UserStepper from "../stepper/UserStepper";
import { createUserAccount } from "@/src/actions/account";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { UserRoleType } from "@/src/types/user";
import RoleStepper from "../stepper/RoleStepper";

const baseUserValues = {
  email: "",
  password: "",
  // role: "Student",
  role: "",
  username: "",
  phone: "",
};

const studentValues = {
  rollNumber: "",
  program: "",
  department: "",
  admissionYear: new Date().getFullYear(),
  currentSemester: 1,
};

const facultyValues = {
  department: "",
  designation: "",
  subjects: [{name: ""}],
};

const NewAccountForm = () => {
  const [roleSpecificSchema, setRoleSpecificSchema] = useState<
    typeof studentSchema | typeof facultySchema | z.ZodObject<{}>
  >
  // (studentSchema);
  (z.object({}));

  const [stepperConfig, setStepperConfig] = useState<
    ReturnType<typeof defineStepper<any>>
  >(() =>
    defineStepper(
      {
        id: "user",
        label: "Basic Details",
        schema: baseUserSchema,
      },
      {
        id: "role_specific",
        label: "Role Specific Details",
        // schema: studentSchema,
        schema: roleSpecificSchema,
      },
      {
        id: "review",
        label: "Review",
        // schema: baseUserSchema.merge(studentSchema),
        schema: baseUserSchema,
      }
    )
  );

  const fullSchema = baseUserSchema.merge(roleSpecificSchema);
  type FullSchemaType = z.infer<typeof fullSchema>;

  const form = useForm<FullSchemaType>({
    resolver: zodResolver(fullSchema),
    defaultValues: {
      ...baseUserValues,
      ...studentValues,
      ...facultyValues,
    },
    mode: "onChange",
  });

  const stepper = stepperConfig.useStepper();
  const { steps, utils } = stepperConfig;
  const currentIndex = utils.getIndex(stepper.current.id);
  const [isLoading, setisLoading] = useState(false);
  const router = useRouter();

  const showToast = (message: string, status: number) => {
    if (message) {
      switch (Math.floor(status / 100)) {
        case 2:
          toast.success(message);
          router.refresh();
          break;
        case 4:
          toast.error(message);
          break;
        case 5:
          toast.info(message);
      }
    }
  };
  console.log(form.getValues());

  const handleNext = async () => {
    let valid;
    if (stepper.current.id === "user") {
      valid = await form.trigger(
        Object.keys(baseUserValues) as (keyof typeof baseUserValues)[]
      );
      if (!valid) return;

      const role = form.getValues("role") as UserRoleType;

      let roleSchema;

      switch (role) {
        case "Student":
          roleSchema = studentSchema;
          break;
        case "Faculty":
          roleSchema = facultySchema;
          break;
        default:
          roleSchema = z.object({});
      }

      setRoleSpecificSchema(roleSchema);

      if (role === "Admin" || role === "Staff") {
        setStepperConfig(() =>
          defineStepper(
            { id: "user", label: "Basic Details", schema: baseUserSchema },
            { id: "review", label: "Review", schema: baseUserSchema }
          )
        );
      } else {
        setStepperConfig(() =>
          defineStepper(
            { id: "user", label: "Basic Details", schema: baseUserSchema },
            {
              id: "role_specific",
              label: "Role Specific Details",
              schema: roleSchema,
            },
            {
              id: "review",
              label: "Review",
              schema: baseUserSchema.merge(roleSchema),
            }
          )
        );
      }
    } else {
      if (form.getValues().role === "Student")
        valid = await form.trigger([
          ...Object.keys(baseUserValues),
          ...Object.keys(studentValues),
        ] as (keyof FullSchemaType)[]);
      else
        valid = await form.trigger([
          ...Object.keys(baseUserValues),
          ...Object.keys(facultyValues),
        ] as (keyof FullSchemaType)[]);

      if (!valid) return;
    }

    setisLoading(true);

    if (stepper.current.id === "user") {
      const { status, message } = await createUserAccount(
        form.getValues() as FullSchemaType
      );
      setisLoading(false);
      if (status !== 201) showToast(message, status);
    }

    stepper.next();
  };

  return (
    <HandleServerAction<FullSchemaType>
      submitFunction={async () => {
        return { message: "", status: 400 };
      }}
      modalSize="sm"
      form={form}
      modalHeaderText="Add New Course"
      btnText="Add course"
      loadingBtnText="Adding"
    >
      <div className="flex justify-between">
        <h2 className="text-lg font-medium">{stepper.current.label}</h2>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">
            Step {currentIndex + 1} of {steps.length}
          </span>
        </div>
      </div>
      <div className="space-y-4">
        {stepper.switch({
          user: () => (
            <UserStepper
            // selectedRole={selectedRole}
            // setselectedRole={setselectedRole}
            />
          ),
          role_specific: () => <RoleStepper role={form.getValues().role as UserRoleType} />,
        })}
        <div className="flex justify-end gap-4">
          <Button
            variant="flat"
            onClick={stepper.prev}
            disabled={stepper.isFirst}
          >
            Back
          </Button>
          {!stepper.isLast ? (
            <Button isLoading={isLoading} onClick={handleNext}>
              Next
            </Button>
          ) : (
            <Button type="submit">Submit</Button>
          )}
        </div>
      </div>
    </HandleServerAction>
  );
};

export default NewAccountForm;
