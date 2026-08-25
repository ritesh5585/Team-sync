const RadioStatus = () => {
    return (
      <div>
  
        <label className="block mb-2 sm:mb-4 text-xs sm:text-sm font-semibold text-[var(--text-secondary)]">
          Employment Status
        </label>
  
        <div className="flex items-center gap-4 sm:gap-8 flex-wrap">
  
          <label className="flex items-center gap-2 sm:gap-3 cursor-pointer">
  
            <input
              type="radio"
              name="status"
              defaultChecked
              className="w-4 h-4 sm:w-5 sm:h-5 accent-[var(--primary)]"
            />
  
            <span className="text-sm sm:text-base md:text-lg text-[var(--text-primary)]">
              Active
            </span>
  
          </label>
  
          <label className="flex items-center gap-2 sm:gap-3 cursor-pointer">
  
            <input
              type="radio"
              name="status"
              className="w-4 h-4 sm:w-5 sm:h-5 accent-[var(--primary)]"
            />
  
            <span className="text-sm sm:text-base md:text-lg text-[var(--text-primary)]">
              Inactive
            </span>
  
          </label>
  
        </div>
  
      </div>
    );
  };
  
  export default RadioStatus;