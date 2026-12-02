"use client";

import { EmailInput, NameInput } from "../inputs";
import type { UseFormReturn } from "react-hook-form";

type StepPersonalType = { form: UseFormReturn<RegisterValues> };

export const StepPersonal = ({ form }: StepComponentProps) => {
  return (
    <div className="space-y-5">
      <div className="grid gap-5  pt-3 sm:grid-cols-2">
        <NameInput control={form.control} name="firstName" />
        <NameInput control={form.control} name="lastName" />
      </div>
      < EmailInput control={form.control}  name="email" />
    </div>
  );
};
