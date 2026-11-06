
import SearchBar2 from "../../Components/Common/SearchBar2";
import AppButton from "../Common/AppButton";
import { useState } from "react";

const Header = ({
  search,
  setSearch,
  setSubmittedSearch,
  rowsPerPage,
  setRowsPerPage,
}) => {  
  const [isOpen, setIsOpen] = useState(false);
  const [canOpenOnHover, setCanOpenOnHover] = useState(true);

  const handleSearch = () => {
    setSubmittedSearch(search.trim());
  };

  const handleSelect = (count) => {
    setRowsPerPage(count);
    setIsOpen(false);
    setCanOpenOnHover(false);
  };

  return (
    <div className="flex w-full flex-col items-center gap-8">
      <nav className="mt-15 flex justify-center text-smalSubtitle font-normal text-[#008C78]">
        <span className="mx-1">صفحه اصلی /</span>
        <span className="mx-1">اساتید</span>
      </nav>

      <h1 className="text-[32px] font-bold text-[#1E1E1E] max-sm:text-2xl">
        اساتید
      </h1>

      <div
        dir="rtl"
        className="flex w-[95%] flex-row items-center gap-4 rounded-2xl bg-white px-4 py-3 sm:min-h-18 max-sm:flex-wrap"
      >
        {/* Search */}
        <div
          dir="ltr"
          className="min-w-0 w-full flex-1 max-w-162 max-sm:order-2 max-sm:basis-full max-sm:max-w-none"
        >
          <SearchBar2
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Display Count Dropdown */}
        <div
          className="relative shrink-0 max-sm:order-1"
          onMouseEnter={() => {
            if (canOpenOnHover) setIsOpen(true);
          }}
          onMouseLeave={() => {
            setIsOpen(false);
            setCanOpenOnHover(true);
          }}
        >
          <button
            type="button"
            aria-expanded={isOpen}
            onClick={() => {
              setIsOpen((prev) => !prev);
              setCanOpenOnHover(false);
            }}
            className="rounded-xl border border-gray-300 bg-[#ffffff] px-5 py-3 text-sm text-[#848484] transition-colors hover:border-[#008C78]"
          >
            {rowsPerPage === null
              ? "تعداد نمایش"
              : `${rowsPerPage} استاد`}
          </button>

          {isOpen && (
            <div className="absolute top-full right-0 z-20 w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md">
              {[4, 8, 16].map((count) => (
                <button
                  key={count}
                  type="button"
                  onClick={() => handleSelect(count)}
                  className={`block w-full px-3 py-3 text-center text-sm transition-colors hover:bg-gray-100 ${
                    rowsPerPage === count
                      ? "bg-[#EEFFFC] font-bold text-[#008C78]"
                      : "text-[#848484]"
                  }`}
                >
                  {count} استاد
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Search Button */}
        <div className="mr-auto shrink-0 max-sm:order-1">
          <AppButton
            onClick={handleSearch}
            className="bg-[#008C78] text-white"
          >
            جستجو
          </AppButton>
        </div>
      </div>
    </div>
  );
};

export default Header;
