import { Search } from "lucide-react";

function SearchBar2({ value, onChange }) {
  return (
    <div dir="ltr" className="flex w-full min-w-0 relative">
      <div className="flex h-12 w-full mb-6 items-center gap-3 rounded-xl bg-[#ffffff] shadow-sm lg:order-1 lg:max-w-70">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center">
          <Search size={20} className="shrink-0 text-gray-500" />
        </div>

        <input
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

export default SearchBar2;
