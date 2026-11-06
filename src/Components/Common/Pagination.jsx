import { ChevronLeft, ChevronRight } from "lucide-react";

const Pagination = ({ currentPage, setCurrentPage, totalPages }) => {
  if (totalPages <= 1) return null;

  return (
    <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
      <button
        type="button"
        onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
        disabled={currentPage <= 1}
        aria-label="صفحه قبلی"
        className="rounded-[13px] cursor-pointer border bg-[#EAEAEA] p-2 shadow-sm disabled:opacity-40"
      >
        <ChevronRight size={25} />
      </button>

      {Array.from({ length: totalPages }, (_, index) => (
        <button
          type="button"
          key={index}
          onClick={() => setCurrentPage(index + 1)}
          className={`rounded-[13px] cursor-pointer px-3 py-2 h-11 w-11 shadow-sm sm:px-4 ${
            currentPage === index + 1
              ? "bg-[#009E89] text-white"
              : "bg-[#EAEAEA] text-gray-700"
          }`}
        >
          {index + 1}
        </button>
      ))}

      <button
        type="button"
        onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
        disabled={currentPage >= totalPages}
        aria-label="صفحه بعدی"
        className="rounded-[13px] cursor-pointer border bg-[#EAEAEA] p-2 shadow-sm disabled:opacity-40"
      >
        <ChevronLeft size={25} />
      </button>
    </div>
  );
};

export default Pagination;
