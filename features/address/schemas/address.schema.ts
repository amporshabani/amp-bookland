import { requiredString } from "@/shared/lib/requiredString";
import { z } from "zod";

export const createAddressSchema = z.object({
  title: requiredString("عنوان الزامی است"),
  province: requiredString("استان الزامی است"),
  city: requiredString("شهر الزامی است"),
  postalAddress: requiredString("آدرس پستی الزامی است"),
  postalCode: requiredString("کد پستی الزامی است")
    .length(10, { error: "کد پستی باید دقیقاً ۱۰ رقم باشد" })
    .regex(/^[0-9]+$/, { error: "کد پستی فقط باید شامل اعداد باشد" }),
  phoneNumber: requiredString("شماره تلفن الزامی است").regex(/^0[0-9]{10}$/, {
    error: "شماره تلفن معتبر نیست",
  }),
});

export type CreateAddressInput = z.infer<typeof createAddressSchema>;
