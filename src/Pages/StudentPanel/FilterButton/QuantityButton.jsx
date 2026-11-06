// import React from 'react'
import { ChevronDown } from "lucide-react";
import { useState } from "react";
const QuantityButton = ({ rowsOfPage, setRowsOfPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="relative flex items-center justify-between rounded-xl bg-white transition-colors duration-200 dark:bg-[#00061f]">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl bg-transparent px-4 py-3 dark:bg-[#141929]"
      >
        <span>تعداد نمایش: {rowsOfPage}</span>
        <ChevronDown
          size={18}
          className={`text-gray-500 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>{" "}
      {isOpen && (
        <div className="absolute right-0 top-full z-20 mt-2 w-full overflow-hidden rounded-xl bg-white p-1 shadow-lg dark:bg-[#111827]">
          {[5, 10, 20].map((number) => (
            <button
              key={number}
              onClick={() => {
                setRowsOfPage(number);
                setIsOpen(false);
              }}
              className={`block w-full cursor-pointer rounded-lg p-2 text-center transition-colors duration-200 ${
                rowsOfPage === number
                  ? "bg-[#EEFFFC] text-[#008C78]"
                  : "hover:bg-[#EEFFFC] hover:text-[#008C78]"
              }`}
            >
              {number}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default QuantityButton;
