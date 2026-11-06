import SearchBar2 from "../../Components/StudentPanel/SearchBar2/SearchBar2";
import { Eye, Trash2 } from "lucide-react";
import FilterButton from "../StudentPanel/FilterButton/FilterButton";
import QuantityButton from "../StudentPanel/FilterButton/QuantityButton";
import { useMyCourseComments } from "../../hooks/Dashboard/useMyCourseComments";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCourseComment } from "../../Api/courseComments";
import { toast } from "sonner";

const MyCoursesComments = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [rowsOfPage, setRowsOfPage] = useState(10);

  const [selectedComment, setSelectedComment] = useState(null);
  const [commentToDelete, setCommentToDelete] = useState(null);

  const {
    data: comments = [],
    isPending,
    isError,
    error,
  } = useMyCourseComments();

  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: (commentId) => deleteCourseComment(commentId),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["myCourseComments"],
      });
      setCommentToDelete(null);
      setSelectedComment(null);
      toast.success("دیدگاه با موفقیت حذف شد.");
    },

    onError: (error) => {
      toast.error(error.response?.data?.message || "خطا در حذف دیدگاه");
    },
  });

  // جستجو و فیلتر
  const filteredComments = comments.filter((item) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      item.course?.title?.toLowerCase().includes(searchValue) ||
      item.title?.toLowerCase().includes(searchValue) ||
      item.describe?.toLowerCase().includes(searchValue);

    const matchesFilter =
      filter === "all" ||
      (filter === "accepted" && item.accept) ||
      (filter === "pending" && !item.accept);

    return matchesSearch && matchesFilter;
  });

  // تعداد نمایش
  const visibleComments = filteredComments.slice(0, rowsOfPage);

  // ساختار مشترک ستون‌ها
  const gridColumns =
    "grid grid-cols-[1.3fr_1.2fr_2fr_1.2fr_1fr_0.8fr] items-center gap-3";

  if (isError) {
    return (
      <p className="py-8 text-center text-red-500">خطا در دریافت دیدگاه‌ها</p>
    );
  }

  return (
    <div className="w-full min-w-0">
      {/* Search and Filter */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="pr-5">
          <SearchBar2
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="sm:mr-auto">
          <FilterButton
            value={filter}
            onChange={setFilter}
            options={[
              { label: "همه دیدگاه‌ها", value: "all" },
              { label: "تأیید شده", value: "accepted" },
              { label: "در انتظار تأیید", value: "pending" },
            ]}
          />
        </div>
      </div>

      {/* Comment Details */}
      {selectedComment && (
        <div className="mt-6 rounded-2xl bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-bold">جزئیات دیدگاه</h3>

            <button
              onClick={() => setSelectedComment(null)}
              className="text-sm text-gray-500 hover:text-red-500"
            >
              بستن
            </button>
          </div>

          <p className="mb-3 font-bold">عنوان: {selectedComment.title}</p>

          <p className="leading-8 text-gray-600">
            متن دیدگاه: {selectedComment.describe}
          </p>
        </div>
      )}

      {/* Delete Confirmation */}
      {commentToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div
            dir="rtl"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <h3 className="text-lg font-bold text-gray-800">حذف دیدگاه</h3>

            <p className="mt-4 leading-7 text-gray-600">
              آیا مطمئن هستید که می‌خواهید دیدگاه «{commentToDelete.title}» را
              حذف کنید؟
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setCommentToDelete(null)}
                disabled={deleteMutation.isPending}
                className="rounded-xl border border-gray-300 px-5 py-2 text-gray-600"
              >
                انصراف
              </button>

              <button
                onClick={() => deleteMutation.mutate(commentToDelete.id)}
                disabled={deleteMutation.isPending}
                className="rounded-xl bg-red-600 px-5 py-2 text-white disabled:opacity-50"
              >
                {deleteMutation.isPending ? "در حال حذف..." : "بله، حذف شود"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="mt-7 overflow-x-auto rounded-2xl bg-[#ffffff] p-5">
        <div className="min-w-[1000px]">
          {/* Header */}
          <div
            className={`${gridColumns} border-b border-gray-200 px-3 pb-4 text-center font-bold`}
          >
            <span>عنوان دوره</span>
            <span>عنوان دیدگاه</span>
            <span>متن دیدگاه</span>
            <span>وضعیت</span>
            <span>تاریخ</span>
            <span>عملیات</span>
          </div>

          {/* Empty State */}
          {!isPending && filteredComments.length === 0 && (
            <p className="py-8 text-center text-gray-500">
              {comments.length === 0
                ? "هنوز دیدگاهی ثبت نکرده‌اید."
                : "دیدگاهی با این مشخصات پیدا نشد."}
            </p>
          )}
          {isPending && (
            <p className="py-8 text-center text-gray-500">
              در حال دریافت دیدگاه‌ها...
            </p>
          )}

          {/* Rows */}
          {visibleComments.map((item) => (
            <div
              key={item.id}
              className={`${gridColumns} min-h-[75px] border-b border-gray-200 px-3 py-3 text-center text-sm`}
            >
              {/* Course */}
              <span
                title={item.course?.title}
                className="min-w-0 break-words line-clamp-2 leading-6"
              >
                {item.course?.title || "—"}
              </span>

              {/* Comment Title */}
              <span
                title={item.title}
                className="min-w-0 break-words line-clamp-2 leading-6"
              >
                {item.title || "—"}
              </span>

              {/* Comment Description */}
              <span
                title={item.describe}
                className="min-w-0 break-words line-clamp-3 leading-6 text-black"
              >
                {item.describe || "—"}
              </span>

              {/* Status */}
              <span
                className={`mx-auto w-full max-w-[145px] rounded-xl px-2 py-3 text-xs ${
                  item.accept
                    ? "bg-[#cdfff5] text-[#008C78]"
                    : "bg-[#FFECEC] text-[#E7000B]"
                }`}
              >
                {item.accept ? "تأیید شده" : "در انتظار تأیید"}
              </span>

              {/* Date */}
              <span className="whitespace-nowrap text-xs">
                {item.insertDate
                  ? new Date(item.insertDate).toLocaleDateString("fa-IR")
                  : "—"}
              </span>

              {/* Actions */}
              <div className="flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedComment(item)}
                  title="مشاهده دیدگاه"
                >
                  <Eye
                    className="text-[#008C78] transition hover:scale-110"
                    size={24}
                  />
                </button>

                <button
                  type="button"
                  onClick={() => setCommentToDelete(item)}
                  disabled={deleteMutation.isPending}
                  className="disabled:opacity-50"
                  title="حذف دیدگاه"
                >
                  <Trash2
                    className="text-[#008C78] transition hover:scale-110"
                    size={23}
                  />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div className="flex">
        <div className="mr-auto mt-5">
          <QuantityButton
            rowsOfPage={rowsOfPage}
            setRowsOfPage={setRowsOfPage}
          />
        </div>
      </div>
    </div>
  );
};

export default MyCoursesComments;
