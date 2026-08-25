import { Camera, Pencil } from "lucide-react";

const UploadPhoto = () => {
  return (
    <div className="flex flex-col items-center md:items-start">

      <div className="relative w-[140px] h-[140px] sm:w-[170px] sm:h-[170px] rounded-2xl sm:rounded-3xl border-2 border-dashed border-[var(--border-color)] bg-[var(--bg-main)] flex flex-col items-center justify-center">

        <Camera
          size={36}
          className="text-[var(--text-muted)] sm:w-10 sm:h-10"
        />

        <p className="mt-2 sm:mt-4 text-xs sm:text-sm text-[var(--text-secondary)] font-medium">
          Upload Photo
        </p>

        <button
          type="button"
          className="absolute -bottom-2 -right-2 w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[var(--primary)] text-white flex items-center justify-center shadow-md active:scale-95 transition-transform"
        >
          <Pencil size={18} />
        </button>

      </div>

      <p className="mt-3 sm:mt-5 text-xs sm:text-sm font-medium text-[var(--text-secondary)] text-center md:text-left">
        JPG or PNG. Max size of 800K.
      </p>

    </div>
  );
};

export default UploadPhoto;