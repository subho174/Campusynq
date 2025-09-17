"use client";

import { Input } from "@heroui/input";
import { Select, SelectItem } from "@heroui/react";
import React, { useState } from "react";
import { Controller, useFormContext } from "react-hook-form";

import { BaseUserSchemaType, roles } from "@/src/schemas/userSchema";
import { EyeFilledIcon, EyeSlashFilledIcon } from "@/src/icons/icons";

const UserStepper = () =>
  //   {
  //   selectedRole = "Student",
  //   setselectedRole,
  // }: {
  //   selectedRole: UserRoleType
  //   setselectedRole: Dispatch<SetStateAction<UserRoleType>>;
  // }
  {
    const form = useFormContext<BaseUserSchemaType>();

    const [isVisible, setIsVisible] = useState(false);

    const toggleVisibility = () => setIsVisible(!isVisible);

    // const roles = [
    //   { key: "student", label: "Student" },
    //   { key: "faculty", label: "Faculty" },
    //   { key: "admin", label: "Admin" },
    //   { key: "staff", label: "Staff" },
    // ];

    return (
      <>
        <div className="flex gap-4">
          <Controller
            control={form.control}
            name="username"
            render={({
              field: { name, value, onChange, onBlur, ref },
              fieldState: { invalid, error },
            }) => (
              <Input
                ref={ref}
                isRequired
                errorMessage={error?.message}
                isInvalid={invalid}
                label="Username"
                name={name}
                validationBehavior="aria"
                value={value}
                onBlur={onBlur}
                onChange={onChange}
              />
            )}
            rules={{ required: "Username is required." }}
          />
          <Controller
            control={form.control}
            name="email"
            render={({
              field: { name, value, onChange, onBlur, ref },
              fieldState: { invalid, error },
            }) => (
              <Input
                ref={ref}
                isRequired
                errorMessage={error?.message}
                isInvalid={invalid}
                label="Email"
                name={name}
                validationBehavior="aria"
                value={value}
                onBlur={onBlur}
                onChange={onChange}
              />
            )}
            rules={{ required: "Email is required." }}
          />
        </div>
        <Controller
          control={form.control}
          name="password"
          render={({
            field: { name, value, onChange, onBlur, ref },
            fieldState: { invalid, error },
          }) => (
            <Input
              ref={ref}
              isRequired
              endContent={
                <button
                  aria-label="toggle password visibility"
                  className="focus:outline-solid outline-transparent"
                  type="button"
                  onClick={toggleVisibility}
                >
                  {isVisible ? <EyeSlashFilledIcon /> : <EyeFilledIcon />}
                </button>
              }
              errorMessage={error?.message}
              isInvalid={invalid}
              label="Password"
              name={name}
              type={isVisible ? "text" : "password"}
              validationBehavior="aria"
              value={value}
              variant="bordered"
              onBlur={onBlur}
              onChange={onChange}
            />
          )}
          rules={{ required: "Password is required." }}
        />
        <div className="flex gap-4">
          <Controller
            control={form.control}
            name="phone"
            render={({
              field: { name, value, onChange, onBlur, ref },
              fieldState: { invalid, error },
            }) => (
              <Input
                ref={ref}
                isRequired
                errorMessage={error?.message}
                isInvalid={invalid}
                label="Phone number"
                name={name}
                validationBehavior="aria"
                value={value}
                onBlur={onBlur}
                onChange={onChange}
              />
            )}
            rules={{ required: "Phone Number is required." }}
          />
          <Controller
            control={form.control}
            name="role"
            render={({
              field: { value, onChange },
              fieldState: { invalid, error },
            }) => (
              <Select
                isRequired
                errorMessage={error?.message}
                isInvalid={invalid}
                placeholder="Select a type"
                onSelectionChange={({ currentKey: currentRole }) =>
                  onChange(currentRole)
                }
                selectedKeys={[value]}
                // defaultSelectedKeys={["Student"]}
                label="Account Type"
              >
                {roles.map((role) => (
                  <SelectItem key={role}>{role}</SelectItem>
                ))}
              </Select>
            )}
            rules={{ required: "Account Type is required." }}
          />
        </div>
      </>
    );
  };

export default UserStepper;
