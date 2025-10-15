"use client";

import {
  assignmentSchema,
  AssignmentSchemaType,
} from "@/src/schemas/assignmentSchema";
import {
  Button,
  DatePicker,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  NumberInput,
  Switch,
  Textarea,
  useDisclosure,
} from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { Controller, FormProvider, useForm } from "react-hook-form";
import FileUploader from "../FileUploader";
import { parseDate } from "@internationalized/date";
import { addNewAssignment } from "@/src/actions/assignment";
import useShowToast from "@/src/utils/showToast";
import { useParams } from "next/navigation";
import { Plus } from "lucide-react";

const NewAssignmentForm = () => {
  const [selectedFile, setselectedFile] = useState<File | null>(null);
  const { isOpen, onOpen, onClose, onOpenChange } = useDisclosure();
  const showToast = useShowToast();

  const form = useForm({
    resolver: zodResolver(assignmentSchema),
    defaultValues: {
      title: "",
      description: "",
      subject: useParams().id?.toString(),
      dueDate: undefined,
      maxMarks: undefined,
      allowLateSubmission: false,
      attachment: {},
    },
    mode: "onChange",
  });
  const {
    control,
    formState: { isSubmitting },
  } = form;

  const submitForm = async (data: AssignmentSchemaType) => {
    if (selectedFile && !data.attachment?.url) {
      showToast(
        "Please upload the selected file before submitting.",
        "warning"
      );
      return;
    }
    const { status, message } = await addNewAssignment(data);
    showToast(message, status);
    if (status === 201) {
      onClose();
      form.reset();
    }
  };

  return (
    <>
      <Button color="primary" onPress={onOpen}>
        <Plus /> Add New
      </Button>
      <Modal
        isOpen={isOpen}
        isDismissable={false}
        size="sm"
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
                      name="description"
                      render={({
                        field: { name, value, onChange, onBlur, ref },
                        fieldState: { invalid, error },
                      }) => (
                        <Textarea
                          ref={ref}
                          isClearable
                          maxRows={4}
                          errorMessage={error?.message}
                          isInvalid={invalid}
                          label="Description (Optional)"
                          name={name}
                          placeholder="Enter assignment description"
                          value={value}
                          onBlur={onBlur}
                          onValueChange={onChange}
                        />
                      )}
                    />
                    <div className="flex gap-4 mb-6">
                      <Controller
                        control={control}
                        name="dueDate"
                        render={({
                          field: { value, onChange },
                          fieldState: { invalid, error },
                        }) => (
                          <DatePicker
                            showMonthAndYearPickers
                            errorMessage={error?.message}
                            isInvalid={invalid}
                            value={value ? parseDate(value.toString()) : null}
                            onChange={(date) =>
                              onChange(date ? date.toString() : null)
                            }
                            className="max-w-[284px]"
                            label="Due date (Optional)"
                          />
                        )}
                      />
                      <Controller
                        control={control}
                        name="maxMarks"
                        render={({
                          field: { value, onChange },
                          fieldState: { invalid, error },
                        }) => (
                          <NumberInput
                            value={value}
                            minValue={0}
                            errorMessage={error?.message}
                            isInvalid={invalid}
                            onChange={(value) => onChange(Number(value))}
                            label="Max marks"
                            placeholder="Enter maximum marks (Optional)"
                          />
                        )}
                      />
                    </div>
                    <Controller
                      control={control}
                      name="allowLateSubmission"
                      render={({ field: { value, onChange } }) => (
                        <Switch
                          value={value?.toString()}
                          onChange={onChange}
                          size="sm"
                          aria-label="Automatic updates"
                        >
                          Allow Late Submission
                        </Switch>
                      )}
                    />
                    <FileUploader
                      onSuccess={({ url, name }) => {
                        form.setValue("attachment", { filename: name, url });
                      }}
                      selectedFile={selectedFile}
                      setselectedFile={setselectedFile}
                    />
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
export default NewAssignmentForm;
