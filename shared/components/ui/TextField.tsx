"use client";

import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  name: string;
  placeholder: string;
  placeholderPosition?: "text-right" | "text-left";
  type?: "text" | "password" | "tel" | "number";
  LeftIcon?: any;
  RightIcon?: any;
  dir?: "ltr" | "rtl";
  label?: string;
  error?: string | undefined;
  register?: any;
}

const TextField = ({
  name,
  placeholder,
  RightIcon,
  LeftIcon,
  placeholderPosition = "text-right",
  type = "text",
  dir = "rtl",
  label,
  error,
  register,
  className,
  ...props
}: TextFieldProps) => {
  const [isShowPass, setIsShowPass] = useState(false);

  const isPassword = type === "password";
  const inputType = isPassword ? (isShowPass ? "text" : "password") : type;

  const registerProps = register && typeof register === "function" ? register(name) : register;

  return (
    <div className="w-full space-y-2 flex flex-col items-start text-right">
      {label && (
        <Label htmlFor={name} className="text-sm font-medium text-foreground/90 mr-1">
          {label}
        </Label>
      )}
      <div className="relative w-full flex items-center">
        {RightIcon && (
          <div className="absolute right-3 text-muted-foreground pointer-events-none">
            <RightIcon className="h-5 w-5" />
          </div>
        )}

        <Input
          id={name}
          name={name}
          dir={dir}
          type={inputType}
          placeholder={placeholder}
          {...registerProps}
          {...props}
          className={`w-full h-12 bg-background/50 border focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-0 transition-all rounded-xl ${
            error ? "border-destructive/60 focus-visible:ring-destructive" : "border-border"
          } ${RightIcon ? "pr-10" : "pr-4"} ${
            LeftIcon || isPassword ? "pl-10" : "pl-4"
          } ${placeholderPosition} ${className}`}
        />

        {LeftIcon && !isPassword && (
          <div className="absolute left-3 text-muted-foreground pointer-events-none">
            <LeftIcon className="h-5 w-5" />
          </div>
        )}

        {isPassword && (
          <button
            type="button"
            onClick={() => setIsShowPass(!isShowPass)}
            className="absolute left-3 text-muted-foreground hover:text-foreground transition-colors focus:outline-none"
          >
            {isShowPass ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        )}
      </div>

      {error && (
        <p className="text-xs font-medium text-destructive mt-1 mr-1 animate-in fade-in-50 slide-in-from-top-1">
          {error}
        </p>
      )}
    </div>
  );
};

export default TextField;
