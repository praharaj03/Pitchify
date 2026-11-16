import { z } from "zod";

export const formSchema = z.object({
  title: z.string().trim().min(3).max(100),
  description: z.string().trim().min(20).max(500),
  category: z.string().trim().min(3).max(20),
  link: z
    .string()
    .url()
    .refine((url) => new URL(url).protocol === "https:", "Use an HTTPS image URL"),
  pitch: z.string().trim().min(10).max(20000),
});
