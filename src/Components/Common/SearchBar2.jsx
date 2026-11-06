import { Search } from "lucide-react";

function SearchBar2({ value, onChange }) {
  return (
    <div className="flex h-11 w-full min-w-0 items-center overflow-hidden rounded-[15px] border border-gray-300 bg-[#ffffff]">
      <Search className="mx-3 shrink-0 text-gray-400" size={22} />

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

export default SearchBar2;
