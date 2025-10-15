"use client";

import { getFacultyList } from "@/src/actions/faculty";
import { addNewSubject } from "@/src/actions/subject";
import {
  subjectSchema,
  SubjectSchemaType,
  subjectTypes,
} from "@/src/schemas/subjectSchema";
import useShowToast from "@/src/utils/showToast";
import {
  Button,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  NumberInput,
  Select,
  SelectItem,
  useDisclosure,
} from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useEffect, useState } from "react";
import { Controller, FormProvider, useForm } from "react-hook-form";

const NewSubjectForm = () => {
  const { isOpen, onOpen, onClose, onOpenChange } = useDisclosure();
  const showToast = useShowToast();

  const [faculties, setfaculties] = useState<
    { _id: string; username: string }[]
  >([]);

  useEffect(() => {
    const getFacultiesData = async () => {
      const { data } = await getFacultyList();

      if (data) setfaculties(data);
    };

    getFacultiesData();
  }, [isOpen]); // faculty list is updated when modal is opened or closed

  const form = useForm<SubjectSchemaType>({
    resolver: zodResolver(subjectSchema),
    defaultValues: {
      title: "",
      code: "",
      semester: 1,
      credits: 1,
      facultyId: [],
      subjectType: "",
    },
    mode: "onTouched",
  });

  const {
    control,
    formState: { isSubmitting },
    reset,
  } = form;

  const submitForm = async (data: SubjectSchemaType) => {
    const { status, message } = await addNewSubject(data);
    showToast(message, status);

    if (status === 201) {
      onClose();
      reset();
    }
  };

  return (
    <>
      <Button color="primary" onPress={onOpen}>
        Add New Subject
      </Button>
      <Modal
        isOpen={isOpen}
        isDismissable={false}
        placement="center"
        onOpenChange={onOpenChange}
      >
        <ModalContent>
          {(onClose) => (
            <FormProvider {...form}>
              <form onSubmit={form.handleSubmit(submitForm)} className="pb-3">
                <ModalHeader>Add New Subject</ModalHeader>
                <ModalBody>
                  <div className="space-y-4">
                    <Controller
                      control={control}
                      name="title"
                      render={({
                        field: { name, value, onChange, onBlur, ref },
                        fieldState: { invalid, error },
                      }) => (
                        <Input
                          ref={ref}
                          isRequired
                          errorMessage={error?.message}
                          isInvalid={invalid}
                          label="Title"
                          name={name}
                          validationBehavior="aria"
                          value={value}
                          onBlur={onBlur}
                          onChange={onChange}
                        />
                      )}
                      rules={{ required: "Title is required." }}
                    />
                    <Controller
                      control={control}
                      name="code"
                      render={({
                        field: { name, value, onChange, onBlur, ref },
                        fieldState: { invalid, error },
                      }) => (
                        <Input
                          ref={ref}
                          isRequired
                          errorMessage={error?.message}
                          isInvalid={invalid}
                          label="Subject Code"
                          name={name}
                          validationBehavior="aria"
                          value={value}
                          onBlur={onBlur}
                          onChange={onChange}
                        />
                      )}
                      rules={{ required: "Subject Code is required." }}
                    />
                    <div className="flex gap-4">
                      <Controller
                        control={control}
                        name="subjectType"
                        render={({
                          field: { value, onChange },
                          fieldState: { invalid, error },
                        }) => (
                          <Select
                            isRequired
                            errorMessage={error?.message}
                            isInvalid={invalid}
                            placeholder="Select a type"
                            onSelectionChange={({ currentKey: currentType }) =>
                              onChange(currentType)
                            }
                            selectedKeys={[value]}
                            label="Subject Type"
                          >
                            {subjectTypes.map((type) => (
                              <SelectItem key={type}>{type}</SelectItem>
                            ))}
                          </Select>
                        )}
                        rules={{ required: "Subject Type is required." }}
                      />
                      <Controller
                        control={control}
                        name="facultyId"
                        render={({
                          field: { value, onChange },
                          fieldState: { invalid, error },
                        }) => (
                          <Select
                            isRequired
                            errorMessage={error?.message}
                            isInvalid={invalid}
                            selectionMode="multiple"
                            placeholder="Select a faculty"
                            onSelectionChange={(keys) =>
                              onChange(Array.from(keys))
                            }
                            selectedKeys={value || []}
                            label="Faculty"
                          >
                            {faculties.map(({ _id, username }) => (
                              <SelectItem key={_id}>{username}</SelectItem>
                            ))}
                          </Select>
                        )}
                        rules={{ required: "Faculty is required." }}
                      />
                    </div>
                    <div className="flex gap-4">
                      <Controller
                        control={control}
                        name="semester"
                        render={({
                          field: { value, onChange },
                          fieldState: { invalid, error },
                        }) => (
                          <NumberInput
                            isRequired
                            defaultValue={1}
                            value={value}
                            minValue={1}
                            maxValue={10}
                            errorMessage={error?.message}
                            isInvalid={invalid}
                            onChange={(value) => onChange(Number(value))}
                            label="Semester"
                            placeholder="Enter semester"
                          />
                        )}
                        rules={{ required: "Semester is required." }}
                      />
                      <Controller
                        control={control}
                        name="credits"
                        render={({
                          field: { value, onChange },
                          fieldState: { invalid, error },
                        }) => (
                          <NumberInput
                            isRequired
                            defaultValue={1}
                            value={value}
                            minValue={1}
                            maxValue={4}
                            errorMessage={error?.message}
                            isInvalid={invalid}
                            onChange={(value) => onChange(Number(value))}
                            label="Credits"
                            placeholder="Enter credits"
                          />
                        )}
                        rules={{ required: "Credits are required." }}
                      />
                    </div>
                    <div className="flex justify-end gap-4">
                      <Button type="button" variant="flat" onPress={onClose}>
                        Close
                      </Button>
                      <Button type="submit" isLoading={isSubmitting}>
                        Submit
                      </Button>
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

export default NewSubjectForm;
