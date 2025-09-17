"use client";

import {
  departments,
  designations,
  FacultySchemaType,
  programs,
  StudentSchemaType,
} from "@/src/schemas/userSchema";
import { UserRoleType } from "@/src/types/user";
import { Input } from "@heroui/input";
import { Button, NumberInput, Select, SelectItem } from "@heroui/react";
import React from "react";
import { Controller, useFieldArray, useFormContext } from "react-hook-form";

const RoleStepper = ({ role }: { role: UserRoleType }) => {
  const { control } = useFormContext<StudentSchemaType | FacultySchemaType>();
//   const { fields, append, remove } = useFieldArray({
//     control,
//     name: "subjects",
//   });

  if (role === "Student")
    return (
      <>
        <Controller
          control={control}
          name="rollNumber"
          render={({
            field: { name, value, onChange, onBlur, ref },
            fieldState: { invalid, error },
          }) => (
            <Input
              ref={ref}
              isRequired
              errorMessage={error?.message}
              validationBehavior="aria"
              isInvalid={invalid}
              label="Roll Number"
              name={name}
              value={value}
              onBlur={onBlur}
              onChange={onChange}
            />
          )}
          rules={{ required: "Roll Number is required." }}
        />
        <Controller
          control={control}
          name="program"
          render={({ field: { onChange, value } }) => (
            <Select
              isRequired
              onSelectionChange={({ currentKey: currentProgram }) => {
                //   setselectedProgram(currentProgram as ProgramType);
                onChange(currentProgram);
              }}
              selectedKeys={[value]}
              //   defaultSelectedKeys={["B.Tech"]}
              label="Program"
              placeholder="Select a program"
            >
              {programs.map((program) => (
                <SelectItem key={program}>{program}</SelectItem>
              ))}
            </Select>
          )}
          rules={{ required: "Program is required." }}
        />
        <Controller
          control={control}
          name="department"
          render={({ field: { onChange, value } }) => (
            <Select
              isRequired
              onSelectionChange={({ currentKey: currentDept }) => {
                //   setselectedDept(currentDept as DepartmentType);
                onChange(currentDept);
                console.log(currentDept);
              }}
              selectedKeys={[value]}
              //   defaultSelectedKeys={["CSE"]}
              label="Department"
              placeholder="Select a department"
            >
              {departments.map((department) => (
                <SelectItem key={department}>{department}</SelectItem>
              ))}
            </Select>
          )}
          rules={{ required: "Department is required." }}
        />
        <div className="flex gap-4">
          <Controller
            control={control}
            name="admissionYear"
            render={({ fieldState: { invalid, error } }) => (
              <NumberInput
                formatOptions={{ useGrouping: false }}
                isRequired
                defaultValue={new Date().getFullYear()}
                minValue={1990}
                maxValue={new Date().getFullYear() + 1}
                errorMessage={error?.message}
                isInvalid={invalid}
                label="Admission Year"
                placeholder="Enter admission year"
              />
            )}
            rules={{
              required: "Admission year is required",
              minLength: {
                value: 4,
                message: "Please enter a valid admission year",
              },
            }}
          />

          <Controller
            control={control}
            name="currentSemester"
            render={({ fieldState: { invalid, error } }) => (
              <NumberInput
                isRequired
                defaultValue={1}
                minValue={1}
                maxValue={10}
                errorMessage={error?.message}
                isInvalid={invalid}
                label="Current Semester"
                placeholder="Enter current semester"
              />
            )}
            rules={{ required: "Current Semester is required." }}
          />
        </div>
      </>
    );
  else
    return (
      <>
        <Controller
          control={control}
          name="department"
          render={({ field: { onChange, value } }) => (
            <Select
              isRequired
              onSelectionChange={({ currentKey: currentDept }) =>
                onChange(currentDept)
              }
              selectedKeys={[value]}
              //   defaultSelectedKeys={["CSE"]}
              label="Department"
              placeholder="Select a department"
            >
              {departments.map((department) => (
                <SelectItem key={department}>{department}</SelectItem>
              ))}
            </Select>
          )}
          rules={{ required: "Department is required." }}
        />

        <Controller
          control={control}
          name="designation"
          render={({ field: { onChange, value } }) => (
            <Select
              isRequired
              onSelectionChange={({ currentKey: currentDesg }) =>
                onChange(currentDesg)
              }
              selectedKeys={[value]}
              //   defaultSelectedKeys={["Assistant Professor"]}
              label="Designation"
              placeholder="Select a designation"
            >
              {designations.map((designation) => (
                <SelectItem key={designation}>{designation}</SelectItem>
              ))}
            </Select>
          )}
          rules={{ required: "Designation is required." }}
        />

        {/* {fields.map((field, index) => (
          <div key={field.id} className="flex gap-2 items-center">
            <Controller
              control={control}
              name={`subjects.${index}.name`}
              render={({ field, fieldState: { error } }) => (
                <Input
                  {...field}
                  isRequired
                  label={`Subject ${index + 1}`}
                  placeholder="Enter subject name"
                  errorMessage={error?.message}
                  isInvalid={!!error}
                />
              )}
            />
            <Button type="button" color="danger" onPress={() => remove(index)}>
              Remove
            </Button>
          </div>
        ))}

        <Button type="button" onPress={() => append({ name: "" })}>
          + Add Subject
        </Button>

        <Button type="submit" color="primary">
          Submit
        </Button>
        */}
      </>
    );
};

export default RoleStepper;
