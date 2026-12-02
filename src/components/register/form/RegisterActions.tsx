import { ArrowRight, LockKeyhole } from "lucide-react";
import { ArrowLeft } from "lucide-react";

type RegisterActionsProps = {
  step: FormStep | 3;
  loading: boolean;
  onBack: () => void;
};

export const RegisterActions = ({ step, onBack, loading }: RegisterActionsProps) => {
  let label = step === 2 ? "Create my profile" : "Continue";

  const loadingText = loading ? "Loading..." : label;
  if (step === 3) return null;
  return (
    <>
      <div className="flex gap-4 ">
        {step > 0 && (
          <button type="button"
           className=" flex items-center gap-2 bg-[#34253F] border boder-[#90A1B9] w-21 h-11 gap-x-4 text-[#FAF5FF] text-sm font-normal rounded-xl top-[13px] left-[13px]  "
           onClick={onBack}>
            <ArrowLeft className="shrink-o  "
             size={15} />
            Back
          </button>
        )}

        <button type="submit" className="flex  h-11 items-center rounded-xl  justify-center top-91 left-30 text-sm gap-x-3 font-normal bg-[#BE94FD] flex-1 text-[#261432] shrink-0 ">
          {loadingText}
          <ArrowRight className="shrink-0 size-4 " />
        </button>
      </div>

      <p className="mt-5 flex items-center justify-center gap-1.5 text-xs text-[#c3b7d4]">
        <LockKeyhole size={11} />
        Progress is saved when you click Continue.
      </p>
    </>
  );
};
