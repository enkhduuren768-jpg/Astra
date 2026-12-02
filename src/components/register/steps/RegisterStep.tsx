import { StepPersonal } from "./StepPersonal";
import { StepProfile } from "./StepProfile";
import { StepSecurity } from "./StepSecurity";
import { StepSuccess } from "./StepSuccess";
import { copy } from "@/constants";
import type { UseFormReturn } from "react-hook-form";  


const stepComponents = [StepPersonal, StepSecurity, StepProfile, StepSuccess] as const;

type RegisterStepProps = {
  step: FormStep | 3;
  form: UseFormReturn<RegisterValues>;
  startOver: () => void;
} & StepComponentProps;


export const RegisterStep = ({ step, form , startOver}: RegisterStepProps) => {
  if (step === 3) {
    const Success = stepComponents[step];
    return <Success startOver={startOver} />;
  }
  const { title, description } = copy[step];
  const ActiveStep = stepComponents[step];

  return(
   
    <header className="mb-4 pt-10">
    <p className="mb-3 text-xs font-semibold tracking-widest text-[#c5a6ff] uppercase">Step {step + 1} of 3</p>
    <h2 className="text-3xl  font-semibold tracking-tight">{title}</h2>
    <p className="mt-2 pb-4 text-xs leading-5 text-[#c3b7d4]">{description}</p>
    <ActiveStep form={form} />
  </header>
   
  )
  
};
