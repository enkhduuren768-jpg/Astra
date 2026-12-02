import { StepLine } from "./StepLine";
import { StepIndicator } from "./StepIndicator";
import { STEPS } from "../../../constants/steps";

type StepperProps = {
  step: number;
};

export const Stepper = ({ step }: StepperProps) => {
  return (
    <div className="relative h-10 w-full">
      <div className="absolute top-2.5 flex bg-[#49375c] h-0.5 w-full">
        <StepLine filled={step > 1} />
        <StepLine filled={step > 2} />
      </div>
      <div className=" absolute flex w-full  items-center justify-between">
        {STEPS.map(({ Icon, label }, index) => (
          <StepIndicator key={index} Icon={Icon} label={label} number={index + 1} step={step} />
        ))}
      </div>
    </div>
  );
};
