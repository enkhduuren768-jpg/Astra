"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Stepper } from "../stepper/Stepper";
import { useState, useEffect } from "react";
import { RegisterActions } from "./RegisterActions";
import { RegisterStep } from "../steps/RegisterStep";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registrationSchema } from "@/schema/register.schema";
import { defaults, fields } from "@/constants";
import { saveDraft, loadDraft, deleteDraft } from "@/lib/local-storage";
import { saveValues, uploadImage } from "@/lib/cloud-storage";

export const RegisterForm = () => {
  const form = useForm<RegisterValues>({
    resolver: zodResolver(registrationSchema),
    mode: "onChange",
    defaultValues: defaults,
  });

  const [step, setStep] = useState<FormStep | 3>(0);

  const submit = async (values: RegisterValues) => {
    console.log(values);
    const uploadedImage = values.profileImage;
    const imagePathname = await uploadImage(uploadedImage);

    const { email, firstName, lastName, phoneNumber, date0fBirth } = values;
    await saveValues({ email, firstName, lastName, phoneNumber, date0fBirth, profileImage: imagePathname });

    deleteDraft();
    form.reset(defaults);
    setStep(3);
  };

  const startOver = () => {
    setStep(0);
  };

  useEffect(() => {
    const savedValues = loadDraft();
    if (savedValues) {
      form.reset({ ...defaults, ...savedValues.values });
      setStep(savedValues.step);
    }
  }, []);

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step === 3) return;
    if (step === 2) return form.handleSubmit(submit)(event);

    const value = await form.trigger(fields[step], { shouldFocus: true });
    if (!value) return;

    const nextStep = step === 0 ? 1 : 2;
    saveDraft(nextStep, form.getValues());
    setStep(nextStep);
  };

  const handleBack = () => {
    setStep(step === 2 ? 1 : 0);
  };

  return (
    <Card className="relative gap-0 rounded-[20px] border-[#ddc2ff5c] bg-transparent py-0">
      <CardContent className="  p-4 sm:p-6 ">
        <Stepper step={step + 1} />

        <form className="w-103 flex flex-col" onSubmit={handleSubmit}>
          <RegisterStep step={step} form={form} startOver={startOver}/>

          <RegisterActions step={step} onBack={handleBack} loading={form.formState.isSubmitting} />
        </form>
      </CardContent>
    </Card>
  );
};
