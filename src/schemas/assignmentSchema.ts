import z from "zod";

export const assignmentSchema = z.object({
  title: z.string().trim().min(4, "Title must contain at least 4 characters"),
  description: z
    .string()
    .trim()
    .max(100, "Description cannot exceed 100 characters")
    .optional(),
  subject: z.string().length(24, "Invalid subject Id"),
  dueDate: z
    .preprocess(
      (val) => {
        if (!val) return undefined;

        const date = new Date(val as string);
        return isNaN(date.getTime()) ? undefined : date;
      },
      z.date().refine(
        (val) => {
          const today = new Date();
          today.setHours(0, 0, 0, 0); // midnight today
          const minDate = new Date(today);
          minDate.setDate(today.getDate() + 1); // tomorrow
          return val >= minDate;
        },
        {
          message: "Due date must be in the future",
        }
      )
    )
    .optional(),
  maxMarks: z.number().int().min(0, "Max marks cannot be negative").optional(),
  allowLateSubmission: z.boolean().default(false),
  attachment: z.preprocess(
    (val) => (val && Object.keys(val).length === 0 ? undefined : val),
    z
      .object({
        filename: z.string().min(1, "Filename cannot be empty"),
        url: z.string().url("Invalid URL format"),
      })
      .optional()
  ),
});

export type AssignmentSchemaType = z.infer<typeof assignmentSchema>;
