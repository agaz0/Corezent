import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Please share your name."),
  email: z.string().email("Please provide a valid email."),
  company: z.string().optional(),
  message: z.string().min(10, "Please add a little more detail."),
  budget: z.string().optional()
});
