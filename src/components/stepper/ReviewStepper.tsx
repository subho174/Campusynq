"use client";

import {
  FacultySchemaType,
  ReviewSchemaType,
  StudentSchemaType,
} from "@/src/schemas/userSchema";
import { Card, CardBody, Checkbox, Chip, Divider } from "@heroui/react";
import { Controller, useFormContext } from "react-hook-form";

export default function ReviewStep() {
  const {
    getValues,
    control,
    formState: { errors },
  } = useFormContext<
    (StudentSchemaType | FacultySchemaType) & ReviewSchemaType
  >();
  let data = getValues() as StudentSchemaType | FacultySchemaType;

  const isStudent = data.role === "Student";
console.log(data);

  const roleSpecificFields = isStudent
    ? (() => {
        const {
          rollNumber,
          program,
          department,
          admissionYear,
          currentSemester,
        } = data as StudentSchemaType;
        return (
          <>
            <InfoItem label="Roll Number" value={rollNumber} />
            <InfoItem label="Program" value={program} />
            <InfoItem label="Department" value={department} />
            <InfoItem label="Admission Year" value={admissionYear} />
            <InfoItem label="Current Semester" value={currentSemester} />
          </>
        );
      })()
    : (() => {
        const { department, designation } = data as FacultySchemaType;
        console.log(department, designation);
        
        return (
          <>
            <InfoItem label="Department" value={department} />
            <InfoItem label="Designation" value={designation} />
          </>
        );
      })();

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="px-1 rounded-2xl shadow-md border border-gray-200 dark:border-gray-800">
        <CardBody className="space-y-6">
          <section>
            <h3 className="text-lg font-medium mb-2">Basic Information</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <InfoItem label="Username" value={data.username} />
              <InfoItem label="Email" value={data.email} />
              <InfoItem label="Phone" value={data.phone} />
              <InfoItem
                label="Role"
                value={<Chip size="sm">{data.role}</Chip>}
              />
            </div>
          </section>

          {(data.role === "Student" || data.role === "Faculty") && (
            <>
              <Divider />

              <section>
                <h3 className="text-lg font-medium mb-2">
                  Role-Specific Information
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  {roleSpecificFields}
                </div>
              </section>
            </>
          )}

          <Controller
            control={control}
            name="isChecked"
            render={({
              field: { name, value, onChange, onBlur, ref },
              fieldState: { invalid, error },
            }) => (
              <Checkbox
                color="success"
                ref={ref}
                isRequired
                isInvalid={invalid}
                name={name}
                validationBehavior="aria"
                value={value.toString()}
                onBlur={onBlur}
                onChange={onChange}
              >
                All the details above are correct.
              </Checkbox>
            )}
            rules={{ required: "Checkbox must be checked" }}
          />
          {errors.isChecked && (
            <p className="text-red-500 text-sm mt-1 ml-7">
              {errors.isChecked.message}
            </p>
          )}
        </CardBody>
      </Card>
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: React.ReactNode }) {
  console.log(label, value);
  
  return (
    <div className="space-y-1">
      <p className="text-gray-500 text-xs">{label}</p>
      <div className="font-medium">
        {value || <span className="text-gray-400">—</span>}
      </div>
    </div>
  );
}
