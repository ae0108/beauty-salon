import { forwardRef } from "react";

const FormInput = forwardRef(
  ({ label, error, className = "", ...inputProps }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block mb-2 text-sm font-medium text-textDark">
            {label}
          </label>
        )}

        <input
          ref={ref}
          {...inputProps}
          className={`w-full px-4 py-4 rounded-2xl border border-pink-100 bg-white text-textDark placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-accent/30 ${className}`}
        />

        {error && (
          <p className="text-red-500 text-sm mt-2">{error.message}</p>
        )}
      </div>
    );
  }
);

FormInput.displayName = "FormInput";

export default FormInput;