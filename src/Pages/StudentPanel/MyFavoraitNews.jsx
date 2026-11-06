import SearchBar2 from "../../Components/StudentPanel/SearchBar2/SearchBar2";
import { Eye, Trash2 } from "lucide-react";
import FilterButton from "../StudentPanel/FilterButton/FilterButton";
import QuantityButton from "../StudentPanel/FilterButton/QuantityButton";
import { useMyFavoriteNews } from "../../hooks/Dashboard/useMyFavoriteNews";
import { useDeleteFavoriteNews } from "../../hooks/Dashboard/useDeleteFavoriteNews";
import { getNews } from "../../Api/news";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { useState } from "react";
const MyFavoraitNews = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [rowsOfPage, setRowsOfPage] = useState(10);
  const [newsToDelete, setNewsToDelete] = useState(null);

  const {
    data: favorites = [],
    isPending: isFavoritesPending,
    isError,
  } = useMyFavoriteNews();

  const { mutate: deleteFavorite, isPending: isDeleting } =
    useDeleteFavoriteNews();

  const { data: newsData, isPending: isNewsPending } = useQuery({
    queryKey: ["news"],
    queryFn: getNews,
    staleTime: 60000,
  });

  const news = newsData?.news ?? [];

  const handleDelete = (newsItem) => {
    if (isDeleting) return;
    setNewsToDelete(newsItem);
  };

  // اتصال اطلاعات خبر به علاقه‌مندی
  const favoriteNews = favorites.map((item) => {
    const currentNews = news.find((newsItem) => newsItem.id === item.newsId);

    const newsDetails = item.news ?? currentNews;

    return {
      ...item,
      newsDetails,
      title: newsDetails?.title ?? item.title ?? "بدون عنوان",
      views: newsDetails?.currentView ?? currentNews?.currentView ?? 0,
      commentsCount:
        newsDetails?.commentsCount ?? currentNews?.commentsCount ?? 0,
      likes:
        newsDetails?.currentLikeCount ?? currentNews?.currentLikeCount ?? 0,
      updateDate: newsDetails?.updateDate ?? newsDetails?.insertDate ?? "-",
    };
  });

  // جستجو
  const searchedNews = favoriteNews.filter((item) =>
    item.title.toLowerCase().includes(search.trim().toLowerCase()),
  );

  // فیلتر
  const filteredNews = [...searchedNews].sort((a, b) => {
    if (filter === "mostViewed") return b.views - a.views;
    if (filter === "mostLiked") return b.likes - a.likes;
    if (filter === "newest") {
      return (
        new Date(b.updateDate).getTime() - new Date(a.updateDate).getTime()
      );
    }
    return 0;
  });

  // صفحه‌بندی
  const visibleNews = filteredNews.slice(0, rowsOfPage);

  const gridColumns =
    "grid grid-cols-[2fr_1fr_1fr_1fr_1.3fr_0.8fr] items-center gap-3";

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
              { label: "همه اخبار", value: "all" },
              { label: "جدیدترین", value: "newest" },
              { label: "پربازدیدترین", value: "mostViewed" },
              { label: "بیشترین لایک", value: "mostLiked" },
            ]}
          />
        </div>
      </div>

      {/* Delete Confirmation */}
      {newsToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div
            dir="rtl"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <h3 className="text-lg font-bold text-gray-800">
              حذف خبر از علاقه‌مندی‌ها
            </h3>

            <p className="mt-4 leading-7 text-gray-600">
              آیا مطمئن هستید که می‌خواهید خبر «{newsToDelete.title}» را حذف
              کنید؟
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setNewsToDelete(null)}
                disabled={isDeleting}
                className="rounded-xl border border-gray-300 px-5 py-2 text-gray-600"
              >
                انصراف
              </button>

              <button
                type="button"
                onClick={() => {
                  deleteFavorite(newsToDelete.id, {
                    onSuccess: (response) => {
                      if (response.success) {
                        setNewsToDelete(null);
                      }
                    },
                  });
                }}
                disabled={isDeleting}
                className="rounded-xl bg-red-600 px-5 py-2 text-white disabled:opacity-50"
              >
                {isDeleting ? "در حال حذف..." : "بله، حذف شود"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="mt-5 overflow-x-auto rounded-2xl bg-[#ffffff] p-5">
        <div className="min-w-[1000px]">
          {/* Header */}
          <div
            className={`${gridColumns} border-b border-gray-200 px-3 pb-4 text-center font-bold`}
          >
            <span>عنوان خبر</span>
            <span>تعداد نظر</span>
            <span>تعداد بازدید</span>
            <span>تعداد لایک</span>
            <span>آخرین بروزرسانی</span>
            <span>عملیات</span>
          </div>

          {isNewsPending && (
            <p className="py-4 text-center text-gray-500">
              در حال دریافت اطلاعات اخبار...
            </p>
          )}

          {!isNewsPending && filteredNews.length === 0 && (
            <p className="py-8 text-center text-gray-500">
              {search
                ? "خبری با این عنوان پیدا نشد."
                : "هنوز خبری به علاقه‌مندی‌ها اضافه نکرده‌اید."}
            </p>
          )}

          {/* Rows */}
          {!isNewsPending &&
            visibleNews.map((item) => (
              <div
                key={item.id}
                className={`${gridColumns} min-h-[70px] border-b border-gray-200 px-3 py-3 text-center text-sm`}
              >
                <span
                  title={item.title}
                  className="min-w-0 break-words line-clamp-2 leading-6"
                >
                  {item.title}
                </span>

                <span>{item.commentsCount.toLocaleString("fa-IR")}</span>

                <span>{item.views.toLocaleString("fa-IR")}</span>

                <span>{item.likes.toLocaleString("fa-IR")}</span>

                <span className="whitespace-nowrap text-xs">
                  {item.updateDate !== "-"
                    ? new Date(item.updateDate).toLocaleDateString("fa-IR")
                    : "—"}
                </span>

                <div className="flex items-center justify-center gap-4">
                  <Link
                    to={`/newsdetail/${item.newsId}`}
                    title="مشاهده جزئیات خبر"
                  >
                    <Eye
                      className="text-[#008C78] transition hover:scale-110"
                      size={24}
                    />
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleDelete(item)}
                    disabled={isDeleting}
                    className="cursor-pointer disabled:opacity-50"
                    title="حذف از علاقه‌مندی‌ها"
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

export default MyFavoraitNews;
