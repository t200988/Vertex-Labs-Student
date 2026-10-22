import { Search } from "lucide-react";

function SearchBar() {
  return (
    <div className="dark:bg-white! flex h-11 w-full min-w-0 items-center overflow-hidden rounded-full bg-white">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#008C78]">
        <Search className="text-white" size={26} />
      </div>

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
