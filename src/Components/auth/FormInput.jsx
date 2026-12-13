import { TextField, Input } from "@heroui/react";
import { useState } from "react";

const FormInput = ({
  placeholder,
  name = "email",
  type = "text",
  icon,
  value,
  onChange,
  onBlur,
  error,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <TextField className="w-full">
      <div className="relative">
        <Input
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          aria-label={placeholder}
          type={type === "password" && !showPassword ? "password" : "text"}
          placeholder={placeholder}
          className={`h-12.5 w-full rounded-full px-5 pr-12 text-sm text-gray-700 placeholder:text-gray-400 outline-none ring-0 focus:outline-none focus:ring-0 focus-visible:outline-none focus-visible:ring-0 ${
            error
              ? "border-2 border-[#E53935] bg-[#FFF5F5]"
              : "border-2 border-transparent bg-[#F3F3F3] focus:border-[#009E89]"
          }`}
        />

        {type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#888888]"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 3l18 18" />
              <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
              <path d="M9.9 4.2A10.8 10.8 0 0 1 12 4c5 0 8.5 4 9.5 6a11.8 11.8 0 0 1-3.1 3.8" />
              <path d="M6.6 6.6C4.6 8 3.3 9.7 2.5 10.8c1 2 4.5 6 9.5 6 1 0 2-.2 2.9-.5" />
            </svg>
          </button>
        )}

        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
          {icon}
        </div>
      </div>
    </TextField>
  );
};

export default FormInput;
