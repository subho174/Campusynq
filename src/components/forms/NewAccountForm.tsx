"use client";

import {
  baseUserSchema,
  facultySchema,
  reviewSchema,
  studentSchema,
} from "@/src/schemas/userSchema";
import { Button } from "@heroui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { defineStepper } from "@stepperize/react";
import React, { useCallback, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import z from "zod";
import UserStepper from "../stepper/UserStepper";
import { UserRoleType } from "@/src/types/user";
import RoleStepper from "../stepper/RoleStepper";
import ReviewStep from "../stepper/ReviewStepper";
import {
  addToast,
  Modal,
  ModalBody,
  ModalContent,
  useDisclosure,
} from "@heroui/react";
import { createUserAccount } from "@/src/actions/account";
import useShowToast from "@/src/utils/showToast";

const baseUserValues = {
  email: "",
  password: "",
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
};

const checkBoxValue = {
  isChecked: false,
};

const NewAccountForm = () => {
  const [roleSpecificSchema, setRoleSpecificSchema] = useState<
    typeof studentSchema | typeof facultySchema | z.ZodObject<{}>
  >(z.object({}));

  const { isOpen, onOpen, onClose, onOpenChange } = useDisclosure();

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
        schema: roleSpecificSchema,
      },
      {
        id: "review",
        label: "Review",
        schema: baseUserSchema,
      }
    )
  );

  const fullSchema = baseUserSchema
    .merge(roleSpecificSchema)
    .merge(reviewSchema);
  type FullSchemaType = z.infer<typeof fullSchema>;

  const form = useForm<FullSchemaType>({
    resolver: zodResolver(fullSchema),
    defaultValues: {
      ...baseUserValues,
      ...studentValues,
      ...facultyValues,
      ...checkBoxValue,
    },
    mode: "onTouched",
  });

  const { role, isChecked } = form.getValues();
  const stepper = stepperConfig.useStepper();
  const { steps, utils } = stepperConfig;
  const currentIndex = utils.getIndex(stepper.current.id);
  const showToast = useShowToast();

  const handleNext = useCallback(async () => {
    console.log("clicked next..");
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
      if (role === "Student")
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

    stepper.next();
  }, [
    form,
    stepper,
    baseUserValues,
    setRoleSpecificSchema,
    setStepperConfig,
    defineStepper,
    baseUserSchema,
    studentValues,
    facultyValues,
  ]);

  const submitForm = async (data: FullSchemaType) => {
    const { status, message } = await createUserAccount(data);
    showToast(message, status);
    if (status === 201) {
      onClose();
      form.reset();
    }
  };

  return (
    <>
      <Button color="primary" onPress={onOpen}>
        Create New Account
      </Button>
      <Modal
        isOpen={isOpen}
        isDismissable={false}
        placement="center"
        size={stepper.current.id === "review" ? "md" : "sm"}
        onOpenChange={onOpenChange}
      >
        <ModalContent>
          {() => (
            <FormProvider {...form}>
              <form onSubmit={form.handleSubmit(submitForm)} className="pb-3">
                <ModalBody>
                  <div className="flex justify-between mt-8">
                    <h2 className="text-lg font-medium">
                      {stepper.current.label}
                    </h2>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">
                        Step {currentIndex + 1} of {steps.length}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {stepper.switch({
                      user: () => <UserStepper />,
                      role_specific: () => (
                        <RoleStepper role={role as UserRoleType} />
                      ),
                      review: () => <ReviewStep />,
                    })}
                    <div className="flex justify-end gap-4">
                      <Button
                        type="button"
                        variant="flat"
                        onClick={() => {
                          if (stepper.current.id === "review" && isChecked) {
                            showToast(
                              "Deselect checkbox to go back",
                              "warning"
                            );
                            return;
                          }
                          stepper.prev();
                        }}
                        disabled={stepper.isFirst}
                      >
                        Back
                      </Button>
                      {!stepper.isLast ? (
                        <Button type="button" onClick={handleNext}>
                          Next
                        </Button>
                      ) : (
                        <Button
                          type="submit"
                          isLoading={form.formState.isSubmitting}
                        >
                          Submit
                        </Button>
                      )}
                    </div>
                  </div>
                </ModalBody>
              </form>
            </FormProvider>
          )}
        </ModalContent>
      </Modal>
    </>
  );
};

export default NewAccountForm;
