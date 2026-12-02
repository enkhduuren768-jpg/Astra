"use client";

import { UseFormReturn } from "react-hook-form";
import { PasswordInput } from "../inputs";

type StepSecurityType = { form: UseFormReturn<RegisterValues> };

export const StepSecurity = ({ form }: StepComponentProps) => {
  return (
    <div className="space-y-5 ">
      <PasswordInput control={form.control} name="password" />
      <PasswordInput control={form.control} name="confirmPassword" />
    </div>
  );
};
