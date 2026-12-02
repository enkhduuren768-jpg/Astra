"use client";

import { type UseFormReturn } from "react-hook-form";
import { DteOfBirthInput, PhoneNumberInput, ProfileImageInput } from "../inputs";

type StepProfileType = {
  form: UseFormReturn<RegisterValues>;
};

export const StepProfile = ({ form }: StepComponentProps) => {
  return (
    <div className="space-y-5 ">
      <PhoneNumberInput control={form.control} name={"phoneNumber"} />
      <DteOfBirthInput control={form.control} name={"date0fBirth"} />
      <ProfileImageInput control={form.control} name={"profileImage"} />
    </div>
  );
};
