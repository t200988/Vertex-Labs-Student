// import React from 'react'
import { useState } from "react";
import { ChevronDown } from "lucide-react";
const FilterButton = ({ options = [], value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative rounded-2xl bg-white transition-colors duration-200 dark:bg-[#00061f]">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex cursor-pointer items-center gap-3 rounded-2xl bg-transparent p-3 dark:bg-[#141929]"
      >
        {options.find((option) => option.value === value)?.label ?? "فیلترها"}
        <ChevronDown
          size={20}
          className={`transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full z-20 mt-2 w-max min-w-full overflow-hidden rounded-xl bg-white p-1 shadow-lg dark:bg-[#111827]">
          {" "}
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                onChange?.(option.value);
                setIsOpen(false);
              }}
              className={`block w-full cursor-pointer rounded-lg p-3 text-right transition-colors duration-200 ${
                value === option.value
                  ? "bg-[#EEFFFC] text-[#008C78]"
                  : "hover:bg-[#EEFFFC] hover:text-[#008C78]"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default FilterButton;
