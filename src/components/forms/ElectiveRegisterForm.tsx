"use client";

import React, { useEffect, useState } from "react";
import { useForm, Controller, FormProvider } from "react-hook-form";
import {
  Button,
  Select,
  SelectItem,
  Card,
  CardBody,
  CardHeader,
  Divider,
  NumberInput,
} from "@heroui/react";
import {
  electiveRegisterSchema,
  ElectiveRegisterSchemaType,
} from "@/src/schemas/electiveSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { getElectiveList, registerElective } from "@/src/actions/elective";
import useShowToast from "@/src/utils/showToast";

export default function ElectiveRegisterForm() {
  const [electives, setelectives] = useState<{ _id: string; title: string }[]>(
    []
  );
  const showToast = useShowToast();

  useEffect(() => {
    const getElectivesData = async () => {
      const { data } = await getElectiveList();

      if (data) setelectives(data);
    };

    getElectivesData();
  }, []);

  const form = useForm<ElectiveRegisterSchemaType>({
    mode: "onTouched",
    resolver: zodResolver(electiveRegisterSchema),
    defaultValues: {
      subjectId: "",
      maxSeats: undefined,
    },
  });

  const {
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = form;

  const submitForm = async (data: ElectiveRegisterSchemaType) => {
    const { status, message } = await registerElective(data);
    showToast(message, status);
    if (status === 201) reset();
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-neutral-900 p-4">
      <Card className="w-full max-w-md shadow-lg border border-neutral-700 bg-neutral-800/90 backdrop-blur-md text-white">
        <CardHeader className="flex flex-col items-center gap-1 py-6">
          <h2 className="text-2xl font-semibold text-indigo-400">
            Register New Elective
          </h2>
          <p className="text-sm text-gray-500">
            Fill in details for this semester
          </p>
        </CardHeader>
        <Divider className="border-neutral-700" />
        <FormProvider {...form}>
          <form onSubmit={handleSubmit(submitForm)}>
            <CardBody className="space-y-5 py-6">
              <Controller
                name="subjectId"
                control={control}
                render={({
                  field: { value, onChange },
                  fieldState: { invalid, error },
                }) => (
                  <Select
                    label="Subject"
                    placeholder="Select a subject"
                    isRequired
                    isInvalid={invalid}
                    errorMessage={error?.message}
                    selectedKeys={[value]}
                    onSelectionChange={({ currentKey: currentSubj }) =>
                      onChange(currentSubj)
                    }
                  >
                    {electives.map(({ _id, title }) => (
                      <SelectItem key={_id}>{title}</SelectItem>
                    ))}
                  </Select>
                )}
                rules={{ required: "Please select a subject" }}
              />

              <Controller
                name="maxSeats"
                control={control}
                rules={{
                  required: "Maximum seats required",
                }}
                render={({ field, fieldState: { invalid, error } }) => (
                  <NumberInput
                    {...field}
                    isRequired
                    minValue={1}
                    onChange={(value) => field.onChange(Number(value))}
                    isInvalid={invalid}
                    errorMessage={error?.message}
                    label="Maximum Seats"
                    placeholder="Enter maximum seats"
                  />
                )}
              />

              <Button
                type="submit"
                color="secondary"
                variant="solid"
                className="w-full mt-2 font-medium"
                isLoading={isSubmitting}
              >
                Register
              </Button>
            </CardBody>
          </form>
        </FormProvider>
      </Card>
    </div>
  );
}
