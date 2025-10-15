import z from "zod";

export const electiveRegisterSchema = z.object({
  subjectId: z.string().length(24, "Invalid subject Id"),
  maxSeats: z.number().int().min(1, "Max seats must be at least 1"),
});

export type ElectiveRegisterSchemaType = z.infer<typeof electiveRegisterSchema>;
