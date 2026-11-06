import { Search } from "lucide-react";

function SearchBar({ value, onChange, onBlur }) {
  return (
    <div dir="ltr" className="flex w-full min-w-0 relative">
      <div className="flex h-12 w-full min-w-0 mb-2 items-center gap-3 rounded-xl bg-white px-4 shadow-sm sm:mb-4 lg:order-1 lg:mb-6 lg:ml-auto lg:w-100 lg:max-w-70">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center">
          <Search size={20} className="shrink-0 text-gray-500" />
        </div>

        <input
          onBlur={onBlur}
          value={value}
          onChange={onChange}
          type="text"
          placeholder="جستجو ..."
          dir="rtl"
          className="min-w-0 flex-1 bg-transparent px-2 text-right text-sm text-gray-500 outline-none"
        />
      </div>
    </div>
  );
}

export default SearchBar;
