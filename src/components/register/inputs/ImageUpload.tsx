

"use client";

import { UploadCloud } from "lucide-react";

type ImageUploadProps = {
  triggerFile: () => void;
};

export const ImageUpload = ({ triggerFile }: ImageUploadProps) => {
  return (
    <button
      type="button"
      onClick={triggerFile}
      className="flex w-full cursor-pointer flex-col items-center rounded-[9px] border border-dashed border-[#d8c1f459] bg-[#110c1861] px-4 py-6 text-center hover:border-[#c5a6ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c5a6ff]"
    >
      <span className="grid mb-3 rounded-full size-9 place-items-center bg-[#c5a6ff]/10 text-[#C5A6FF]">
        <UploadCloud className="shrink-0" size={18} />
      </span>

      <span className="text-xs">
        <strong className="font-semibold text-[#C5A6FF]">Choose a photo</strong>
        <div className="font-normal text-[10px] text-[#261432]">JPG, PNG or WebP · Up to 1 MB</div>
      </span>
    </button>
  );
};