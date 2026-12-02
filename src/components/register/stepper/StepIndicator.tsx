import { LucideIcon } from "lucide-react";
import { Check } from "lucide-react";
import { cn } from "cn";
import { STEPS } from "@/constants";
type StepIndicatorProps = {
  label: string;
  number: number;
  step: number;
  Icon: LucideIcon;
};

export const StepIndicator = ({  number, step }: StepIndicatorProps) => {
  const { label, Icon } = STEPS[number - 1];
  return (
   <div className="flex flex-col items-center gap-2.5 first:items-start last:items-end">
      <span
        className={cn(
          "relative z-10 grid size-8 place-items-center rounded-full border border-[#49375c] text-xs font-semibold",
          step >= number ? "border-[#c5a6ff] bg-[#c5a6ff] text-[#211030] " : "border-[#49375c] bg-[#16121d] text-[#c3b7d4]",
        )}
      >
        {step > number ? <Check size={15} /> : number}
      </span>
      <span className={cn("flex items-center gap-1.5 text-xs", step === number ? "font-semibold text-[#f6f2ff]" : "text-[#c3b7d4]")}>
        <Icon size={12} />
        {label}
      </span>
      </div>
  );
};
