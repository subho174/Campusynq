import z from "zod";

export const subjectTypes = ["Core", "Elective", "Breadth", "Lab", "Project"];

export const subjectSchema = z.object({
  title: z.string().trim().min(4, "Title must contain at least 4 characters"),
  code: z
    .string()
    .trim()
    .regex(/^[A-Za-z]{2}\d[LlPp]\d{3}$/, {
      message: "Code must be in the format AB1P001 or AB1L001",
    }),
  semester: z
    .number()
    .int()
    .min(1, "Semester must be at least 1")
    .max(10, "Semester cannot be greater than 10"),
  credits: z
    .number()
    .int()
    .min(1, "Semester must be at least 1")
    .max(4, "Semester cannot be greater than 4"),
  facultyId: z.array(z.string()).min(1, "Select at least one faculty"),
  subjectType: z.enum(subjectTypes, "Subject type is required"),
});

export type SubjectSchemaType = z.infer<typeof subjectSchema>;
