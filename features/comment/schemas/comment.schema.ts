import { requiredString } from "@/shared/lib/requiredString";
import z from "zod";

export const createCommentSchema = z
  .object({
    bookId: requiredString("ایدی کتاب الزامی است"),
    text: z.string().trim().optional(),
    parentId: z.string().nullable().optional(),
    rating: z
      .number()
      .min(1)
      .max(5)
      .refine((val) => val % 0.5 === 0, {
        message: "امتیاز باید عدد کامل یا نیم‌ستاره باشد",
      })
      .optional(),
  })
  .refine((data) => data.text?.trim() || data.rating, {
    message: "لطفاً متن نظر یا امتیاز را وارد کنید.",
    path: ["text"],
  });

export type CreateCommentInput = z.infer<typeof createCommentSchema>;
