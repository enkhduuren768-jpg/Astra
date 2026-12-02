import { registrationSchema, verifyPassword } from "@/schema/register.schema";
import { z } from "zod";
import { UseFormReturn , Control } from "react-hook-form";

declare global {
  type FormStep = 0 | 1 | 2;

  type RegisterValues = z.infer<typeof registrationSchema>;

  type FormStep = 0 | 1 | 2;

  type StepComponentProps = { form: UseFormReturn<RegisterValues> };

  type RegistrationFieldProps<Name extends keyof RegisterValues> = { control: Control<RegisterValues>; name: Name };
}
