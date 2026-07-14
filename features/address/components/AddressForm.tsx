"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Map, X } from "lucide-react";
import { useForm } from "react-hook-form";

import { Button } from "@/shared/components/ui/button";
import TextField from "@/shared/components/ui/TextField";

import { useCreateAddressMutation } from "@/features/address/hooks/useCreateAddressMutation";
import { CreateAddressInput, createAddressSchema } from "@/features/address/schemas/address.schema";

interface AddressFormProps {
  onSuccess: () => void; 
}

export function AddressForm({ onSuccess }: AddressFormProps) {
  const { mutate: createAddress, isPending } = useCreateAddressMutation();

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<CreateAddressInput>({
    resolver: zodResolver(createAddressSchema),
  });

  const onSubmit = (data: CreateAddressInput) => {
    createAddress(data, {
      onSuccess: () => {
        onSuccess();
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-right" dir="rtl">
      <TextField
        name="title"
        register={register}
        placeholder="عنوان آدرس (مثلا: خانه، محل کار)"
        error={errors.title?.message}
      />

      <div className="grid grid-cols-2 gap-3">
        <TextField
          name="province"
          register={register}
          placeholder="استان"
          error={errors.province?.message}
        />
        <TextField 
          name="city" 
          register={register} 
          placeholder="شهر" 
          error={errors.city?.message} 
        />
      </div>

      <TextField
        name="postalAddress"
        register={register}
        placeholder="آدرس دقیق پستی"
        error={errors.postalAddress?.message}
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <TextField
          name="postalCode"
          register={register}
          placeholder="کد پستی (۱۰ رقمی)"
          error={errors.postalCode?.message}
        />
        <TextField
          name="phoneNumber"
          register={register}
          placeholder="شماره موبایل گیرنده"
          error={errors.phoneNumber?.message}
        />
      </div>

      <div className="flex items-center gap-2 justify-end pt-2">
        <Button
          type="button"
          variant="ghost"
          onClick={onSuccess}
          size="sm"
          className="gap-1 rounded-xl text-xs font-semibold"
        >
          <X className="icon_size" />
          <span>انصراف</span>
        </Button>

        <Button
          type="submit"
          disabled={isPending}
          loading={isPending}
          size="sm"
          className="min-w-25 gap-1.5 rounded-xl text-xs font-bold"
        >
          <Map className="icon_size" />
          <span>ذخیره آدرس</span>
        </Button>
      </div>
    </form>
  );
}