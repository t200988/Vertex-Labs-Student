import { X } from "lucide-react";

function SearchResultsModal({ isOpen, onClose, searchType, children }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-start justify-center bg-black/40 px-4 pt-24 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        dir="rtl"
        className="relative max-h-[75vh] w-full max-w-5xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="mb-6 flex items-center justify-between border-b border-gray-200 pb-4">
          <h2 className="text-xl font-bold text-gray-900">
            نتایج جستجوی {searchType === "news" ? "اخبار" : "دوره‌ها"}
          </h2>

          <button
            onClick={onClose}
            className="rounded-full cursor-pointer p-2 transition hover:bg-red-500"
          >
            <X size={22} />
          </button>
        </div>

        {/* Search Results */}
        <div>{children}</div>
      </div>
    </div>
  );
}

export default SearchResultsModal;
