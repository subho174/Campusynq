import z from "zod";

export const programs = ["B.Tech", "M.Tech", "B.Sc.", "M.Sc.", "Ph.D."];
export const roles = ["Student", "Faculty", "Admin", "Staff"];
export const departments = ["CSE", "EE", "ECE", "CE", "ME", "MME", "MNC"];
export const designations = [
  "Professor",
  "Associate Professor",
  "Assistant Professor",
];

export const baseUserSchema = z.object({
  email: z.string().trim().email({ message: "Invalid email address" }),
  password: z.string().min(6, "Password must contain at least 6 characters"),
  // role: z.enum(roles),
  role: z
    .string()
    .min(1, "Account type is required")
    .refine((val) => roles.includes(val), {
      message: "Account type is required",
    }),
  username: z.string().trim().min(3, "Username must contain at least 3 characters"),
  phone: z.string().refine((val) => /^\d{10}$/.test(val), {
    message: "Phone number must contain 0-9 digits only",
  }),
});

export const studentSchema = baseUserSchema.extend({
  rollNumber: z
    .string()
    .trim()
    .min(8, "Roll number must contain at least 8 characters"),
  program: z
    .string()
    .min(1, "Program is required")
    .refine((val) => programs.includes(val), {
      message: "Program must be chosen",
    }),
  department: z
    .string()
    .min(1, "Department is required")
    .refine((val) => departments.includes(val), {
      message: "Department must be chosen",
    }),
  admissionYear: z
    .number()
    .int()
    .gte(1990, "Admission year looks wrong")
    .lte(new Date().getFullYear() + 1)
    .default(new Date().getFullYear()),
  currentSemester: z
    .number()
    .int()
    .min(1, "Semester must be at least 1")
    .max(10, "Semester cannot be greater than 10"),
});

export const facultySchema = baseUserSchema.extend({
  department: z
    .string()
    .min(1, "Department is required")
    .refine((val) => departments.includes(val), {
      message: "Department must be chosen",
    }),
  designation: z
    .string()
    .min(1, "Designation is required")
    .refine((val) => designations.includes(val), {
      message: "Designation must be chosen",
    }),
});

export const reviewSchema = z.object({
  isChecked: z.boolean().refine((val) => val === true, {
    message: "Review all fields and mark this box as checked",
  }),
});

export type BaseUserSchemaType = z.infer<typeof baseUserSchema>;

export type StudentSchemaType = z.infer<typeof studentSchema>;

export type FacultySchemaType = z.infer<typeof facultySchema>;

export type ReviewSchemaType = z.infer<typeof reviewSchema>;
