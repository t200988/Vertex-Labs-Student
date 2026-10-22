import { Search } from "lucide-react";

function SearchBar() {
  return (
    <div className="flex h-12 w-full min-w-0 items-center overflow-hidden rounded-full bg-white">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#008C78]">
        <Search className="text-white" size={26} />
      </div>

      <span className="whitespace-nowrap px-3 text-gray-500">اخبار</span>

      <input
        type="text"
        placeholder="جستجو کنید..."
        className="min-w-0 flex-1 px-2 text-right text-gray-500 outline-none"
        dir="rtl"
      />
    </div>
  );
}

export default SearchBar;
