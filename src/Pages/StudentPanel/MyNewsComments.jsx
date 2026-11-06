import SearchBar2 from "../../Components/StudentPanel/SearchBar2/SearchBar2";
import { Eye, Trash2 } from "lucide-react";
import FilterButton from "../StudentPanel/FilterButton/FilterButton";
import QuantityButton from "../StudentPanel/FilterButton/QuantityButton";
import { getNews } from "../../Api/news";
import { useMyNewsComments } from "../../hooks/Dashboard/useMyNewsComments";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { toast } from "sonner";

const MyNewsComments = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [rowsOfPage, setRowsOfPage] = useState(10);
  const [selectedComment, setSelectedComment] = useState(null);

  const { data: newsData, isPending: isNewsPending } = useQuery({
    queryKey: ["news"],
    queryFn: getNews,
    staleTime: 60000,
  });

  const {
    data: comments = [],
    isPending,
    isError,
    error,
  } = useMyNewsComments();

  console.log("My News Comments:", comments);

  // جستجو و فیلتر
  const filteredComments = comments.filter((item) => {
    const relatedNews = newsData?.news?.find((news) => news.id === item.newsId);

    const searchValue = search.toLowerCase();

    const matchesSearch =
      relatedNews?.title?.toLowerCase().includes(searchValue) ||
      item.title?.toLowerCase().includes(searchValue) ||
      item.describe?.toLowerCase().includes(searchValue);

    // فعلاً وضعیت تأیید در اطلاعات ارسالی مشخص نیست.
    const matchesFilter = filter === "all";

    return matchesSearch && matchesFilter;
  });

  // تعداد نمایش
  const visibleComments = filteredComments.slice(0, rowsOfPage);

  // ساختار مشترک ستون‌ها
  const gridColumns =
    "grid grid-cols-[1.3fr_1.2fr_2fr_1.2fr_1fr_0.8fr] items-center gap-3";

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
            options={[{ label: "همه دیدگاه‌ها", value: "all" }]}
          />
        </div>
      </div>

      {/* Comment Details */}
      {selectedComment && (
        <div className="mt-6 rounded-2xl bg-[#ffffff] p-5 shadow-sm">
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

      {/* Table */}
      <div className="mt-7 overflow-x-auto rounded-2xl bg-[#ffffff] p-5">
        <div className="min-w-[1000px]">
          {/* Header */}
          <div
            className={`${gridColumns} border-b border-gray-200 px-3 pb-4 text-center font-bold`}
          >
            <span>عنوان خبر</span>
            <span>عنوان دیدگاه</span>
            <span>متن دیدگاه</span>
            <span>وضعیت</span>
            <span>تاریخ</span>
            <span>عملیات</span>
          </div>

          {/* Empty State */}
          {!isPending && !isError && filteredComments.length === 0 && (
            <p className="py-8 text-center text-gray-500">
              {comments.length === 0
                ? "هنوز دیدگاهی ثبت نکرده‌اید."
                : "دیدگاهی با این مشخصات پیدا نشد."}
            </p>
          )}
          {/* Loading */}
          {isPending && (
            <p className="py-8 text-center text-gray-500">
              در حال دریافت دیدگاه‌ها...
            </p>
          )}

          {/* Error */}
          {isError && (
            <p className="py-8 text-center text-red-500">
              خطا در دریافت دیدگاه‌ها
            </p>
          )}

          {/* Rows */}
          {!isPending &&
            !isError &&
            visibleComments.map((item) => {
              const relatedNews = newsData?.news?.find(
                (news) => news.id === item.newsId,
              );

              const commentDate = item.insertDate || item.inserDate;

              return (
                <div
                  key={item.id}
                  className={`${gridColumns} min-h-[75px] border-b border-gray-200 px-3 py-3 text-center text-sm`}
                >
                  {/* News Title */}
                  <span
                    title={relatedNews?.title}
                    className="min-w-0 break-words line-clamp-2 leading-6"
                  >
                    {relatedNews?.title ||
                      (isNewsPending ? "در حال دریافت خبر..." : "خبر یافت نشد")}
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
                  <span className="mx-auto w-full max-w-[145px] rounded-xl bg-gray-100 px-2 py-3 text-xs text-gray-500">
                    نامشخص
                  </span>

                  {/* Date */}
                  <span className="whitespace-nowrap text-xs">
                    {commentDate
                      ? new Date(commentDate).toLocaleDateString("fa-IR")
                      : "—"}
                  </span>

                  {/* Actions */}
                  <div className="flex items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={() => setSelectedComment(item)}
                      title="مشاهده دیدگاه"
                    >
                      <Link
                        to={`/newsdetail/${item.newsId}`}
                        title="مشاهده جزئیات خبر"
                      >
                        <Eye
                          className="text-[#008C78] transition hover:scale-110"
                          size={24}
                        />
                      </Link>
                    </button>

                    <Trash2
                      className="text-[#008C78] transition hover:scale-110"
                      size={23}
                    />
                  </div>
                </div>
              );
            })}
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

export default MyNewsComments;
