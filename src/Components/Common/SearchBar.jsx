import { Search } from "lucide-react";
import { ChevronDown, Check } from "lucide-react";
import { useState } from "react";

const SearchTypeDropdown = ({ searchType, onSearchTypeChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const options = [
    { label: "دوره‌ها", value: "courses" },
    { label: "خبرها", value: "news" },
  ];

  const selectedOption = options.find((option) => option.value === searchType);

  return (
    <div className="relative w-28">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-10 w-full cursor-pointer items-center justify-between rounded-xl  bg-white px-3 text-sm text-gray-600 transition-all duration-200 hover:border-[#008C78]/60 hover:bg-gray-50"
        aria-expanded={isOpen}
      >
        <span>{selectedOption?.label}</span>

        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${
            isOpen ? "rotate-180 text-[#008C78]" : "text-gray-400"
          }`}
        />
      </button>
      {isOpen && (
        <div className="absolute right-0 top-full z-50 mt-2 w-full overflow-hidden rounded-xl border border-gray-100 bg-white p-1.5 shadow-lg shadow-black/10 animate-in fade-in slide-in-from-top-1 duration-200">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                onSearchTypeChange(option.value);
                setIsOpen(false);
              }}
              className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-right text-sm transition-all duration-200 ${
                searchType === option.value
                  ? "bg-[#008C78]/10 font-semibold text-[#008C78]"
                  : "text-gray-600 hover:bg-gray-50 hover:text-[#008C78]"
              }`}
            >
              <span>{option.label}</span>

              {searchType === option.value && (
                <Check size={15} className="text-[#008C78]" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
function SearchBar({ value, onChange, searchType, onSearchTypeChange }) {
  return (
    <div className="dark:bg-[#1f2937]! relative flex h-11 w-full min-w-0 items-center rounded-full border border-gray-200 bg-white">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#008C78]">
        <Search className="text-white" size={26} />
      </div>

      <SearchTypeDropdown
        searchType={searchType}
        onSearchTypeChange={onSearchTypeChange}
      />

      <input
        type="text"
        placeholder="جستجو کنید..."
        className="min-w-0 flex-1 px-2 text-right text-gray-500 outline-none"
        dir="rtl"
        value={value}
        onChange={onChange}
      />
    </div>
  );
}

export default SearchBar;
