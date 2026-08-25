import { User } from "lucide-react";

import UploadPhoto from "./UploadPhoto";
import FormInput from "./FormInput";
import FormTextarea from "./FormTextarea";

const PersonalInfoForm = ({
  register,
  errors,
  setValue,
  watch,
}) => {
  return (
    <div className="bg-[var(--bg-surface)] border border-[var(--border-color)] rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8">

      {/* TITLE */}
      <div className="flex items-center gap-3 sm:gap-4 pb-4 sm:pb-6 border-b border-[var(--border-color)]">

        <User
          size={24}
          className="text-[var(--primary)] sm:w-7 sm:h-7 flex-shrink-0"
        />

        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[var(--text-primary)]">
          Personal Information
        </h2>

      </div>

      {/* CONTENT */}
      <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] lg:grid-cols-[220px_1fr] gap-6 lg:gap-10 mt-6 sm:mt-8">

        {/* IMAGE */}
        <UploadPhoto
          setValue={setValue}
          watch={watch}
        />

        {/* FORM */}
        <div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">

            <FormInput
              label="Full Name *"
              placeholder="e.g. Sarah Jenkins"
              register={register}
              name="name"
              errors={errors}
            />

            <FormInput
              label="Email Address *"
              placeholder="sarah@gmail.com"
              type="email"
              register={register}
              name="email"
              errors={errors}
            />

          </div>

          <div className="mt-4 sm:mt-6">

            <FormTextarea
              label="Bio / About"
              placeholder="Tell us about employee..."
              register={register}
              name="bio"
            />

          </div>

        </div>

      </div>
    </div>
  );
};

export default PersonalInfoForm;