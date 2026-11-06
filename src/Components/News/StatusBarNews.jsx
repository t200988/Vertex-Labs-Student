import { Grid2X2, List } from "lucide-react";
import SearchBar from "./SearchBar";
import { Check, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

const searchValidationSchema = Yup.object({
  search: Yup.string()
    .trim()
    .max(50, "عبارت جستجو نمی‌تواند بیشتر از ۵۰ کاراکتر باشد"),
});
const SortDropdown = ({
  value,
  onChange,
  options,
  width = "w-32",
  placeholder = "انتخاب کنید",
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = options.find((option) => option.value === value);

  return (
    <div
      className={`relative ${width} rounded-xl border border-gray-300 bg-white`}
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-10 w-full cursor-pointer items-center justify-between rounded-xl px-3 text-sm text-[#848484] transition-colors hover:bg-gray-50"
        aria-expanded={isOpen}
      >
        <span>{selectedOption?.label || placeholder}</span>

        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      {isOpen && (
        <div className="absolute right-0 top-full z-50 mt-2 w-full overflow-hidden rounded-xl border border-gray-100 bg-white p-1.5 shadow-lg shadow-black/5 animate-in fade-in slide-in-from-top-1 duration-200">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
              className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-right text-sm transition-colors ${
                value === option.value
                  ? "bg-[#008F7A]/10 font-semibold text-[#008F7A]"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              {option.label}

              {value === option.value && (
                <Check size={15} className="text-[#008F7A]" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
const StatusBarNews = ({
  activeTab,
  setActiveTab,
  search,
  setSearch,
  sortBy,
  setSortBy,
  rowsPerPage,
  setRowsPerPage,
  setCurrentPage,
}) => {
  const formik = useFormik({
    initialValues: {
      search: search,
    },
    validationSchema: searchValidationSchema,
    enableReinitialize: true,
    onSubmit: () => {},
  });
  return (
    <div className="mt-10 w-full">
      <div
        dir="rtl"
        className="relative mx-auto flex w-full max-w-[1460px] flex-col items-stretch gap-4 px-3 sm:px-6 lg:mr-[20px] lg:ml-auto lg:flex-row lg:items-center lg:gap-8"
      >
        {/* Search */}
        <div
          dir="ltr"
          className="relative w-full min-w-0 lg:w-auto lg:shrink-0"
        >
          <SearchBar
            value={formik.values.search}
            onChange={(e) => {
              const value = e.target.value;

              formik.setFieldValue("search", value, true);
              setCurrentPage(1);

              if (value.length <= 50) {
                setSearch(value);
              }
            }}
            onBlur={formik.handleBlur}
          />
          {formik.touched.search && formik.errors.search && (
            <p className="mt-2 text-right text-xs text-red-500">
              {formik.errors.search}
            </p>
          )}
        </div>

        {/* Status Bar */}
        <div className="relative z-10 flex w-full min-w-0 flex-col items-stretch gap-3 rounded-2xl bg-white p-4 shadow-sm lg:ml-auto lg:w-100 lg:flex-1 lg:flex-row lg:flex-nowrap lg:items-center lg:gap-4 lg:h-[75px] lg:px-5 lg:py-3">
          <h1 className="shrink-0 text-sm font-medium text-[#1E1E1E] lg:text-subtitle">
            مرتب سازی بر اساس :
          </h1>

          {/* Sort */}
          <SortDropdown
            value={sortBy}
            onChange={setSortBy}
            width="w-full sm:w-32"
            options={[
              { label: "جدیدترین‌ها", value: "newest" },
              { label: "قدیمی‌ترین‌ها", value: "oldest" },
            ]}
          />

          {/* Display Count */}
          <SortDropdown
            placeholder="تعداد دوره"
            value={rowsPerPage}
            onChange={(value) => {
              setRowsPerPage(Number(value));
              setCurrentPage(1);
            }}
            width="w-full sm:w-28"
            options={[
              { label: "۵ دوره", value: 5 },
              { label: "۱۲ دوره", value: 12 },
            ]}
          />

          {/* View Buttons */}
          <div className="flex items-center justify-end gap-3 lg:mr-auto">
            <button
              type="button"
              aria-label="نمایش لیستی"
              onClick={() => setActiveTab("reviews")}
              className={`cursor-pointer rounded-full border border-gray-400 p-1 transition-colors ${
                activeTab === "reviews"
                  ? "bg-[#008C78] text-white"
                  : "bg-white text-[#848484]"
              }`}
            >
              <List size={28} />
            </button>

            <button
              type="button"
              aria-label="نمایش مربعی"
              onClick={() => setActiveTab("details")}
              className={`cursor-pointer rounded-full border border-gray-400 p-1 transition-colors ${
                activeTab === "details"
                  ? "bg-[#008C78] text-white"
                  : "bg-white text-[#848484]"
              }`}
            >
              <Grid2X2 size={28} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatusBarNews;
