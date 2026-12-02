import { Field, FieldError, FieldLabel } from "../../ui/field";
import { Input } from "../../ui/input";
import { useController } from "react-hook-form";
import { User } from "lucide-react";

export const NameInput = ({ control, name }: RegistrationFieldProps<"firstName" | "lastName">) => {
  const { field, fieldState } = useController({ control, name });

  const isFirstName = field.name === "firstName";

  return (
    <Field className={fieldState.invalid ? "text-[#ff92a7]" : "gap-2"}>
      <FieldLabel htmlFor={field.name}>{isFirstName ? "First Name" : "Last Name"}</FieldLabel>
      <div className="relative">
        <User className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#c3b7d4]" />
        <Input className="pl-10 border-[#ff92a7]" id={field.name} {...field}
         placeholder={isFirstName ? "e.g. Alex" : "e.g. Morgan"} />
      </div>

      <FieldError>{fieldState.error?.message} </FieldError>
    </Field>
  );
};
