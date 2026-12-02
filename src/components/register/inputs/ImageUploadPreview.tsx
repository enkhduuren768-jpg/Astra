import { X } from "lucide-react";

type ImageUploadPreviewProps = {
  file: File;
  triggerFile: () => void;
  removeFile: () => void;
};

export const ImageUploadPreview = ({ file, triggerFile, removeFile }: ImageUploadPreviewProps) => {
  const attachImage = (element: HTMLImageElement | null) => {
    if (!element) return;
    const url = URL.createObjectURL(file);
    element.src = url;
    return () => URL.revokeObjectURL(url);
  };
  return (
    <div>
      <div className=" flex items-center p-4 rounded-xl   gap-4 border border-[#c3b7d4] w-103 h-22.5">
        <img ref={attachImage} className="size-16 object-over rounded-full " />
        <div className="min-w-0 flex-1 pt-3">
          <h4 className="text-sm w-40 truncate">{file.name}</h4>
          <button type="button" className="text-sm" onClick={triggerFile}>
            Choose another photo
          </button>
        </div>
        <div>
          <button type="button" className="pt-5 text-[#45556C] " onClick={removeFile}>
            <X />
          </button>
        </div>
      </div>
    </div>
  );
};
