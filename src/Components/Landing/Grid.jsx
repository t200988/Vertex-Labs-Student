import Rectangle52 from "../../assets/Images/Rectangle 52.png";
import Vector8 from "../../assets/Images/Vector8.png";
import Vector9 from "../../assets/Images/Vector9.png";

import { useQuery } from "@tanstack/react-query";
import { getNews } from "../../Api/news";
import HeartButton from "../Common/HeartButton";
import { Link } from "react-router-dom";
import AppButton from "../Common/AppButton";

import { useMyFavoriteNews } from "../../hooks/Dashboard/useMyFavoriteNews";
import { useAddFavoriteNews } from "../../hooks/Dashboard/useAddFavoriteNews";
import { useDeleteFavoriteNews } from "../../hooks/Dashboard/useDeleteFavoriteNews";

const NewsError = ({ onRetry, isFetching }) => {
  return (
    <section
      dir="rtl"
      className="mt-15 flex flex-col items-center gap-3 py-10 text-center"
    >
      <h3 className="text-lg font-bold text-red-500">
        دریافت اخبار با مشکل مواجه شد!
      </h3>

      <p className="text-sm text-gray-500">
        لطفاً اتصال اینترنت خود را بررسی کنید.
      </p>

      <AppButton onClick={onRetry} disabled={isFetching}>
        {isFetching ? "در حال تلاش..." : "تلاش مجدد"}
      </AppButton>
    </section>
  );
};
const NewsSkeleton = () => {
  return (
    <section className="mt-20 w-full px-5 py-12" dir="rtl">
      <div className="mx-auto max-w-325">
        {/* عنوان و توضیحات */}
        <div className="mb-10 text-center">
          <h1 className="mb-3 text-heading font-bold text-[#008C78] md:text-3xl">
            اخبار و مقالات
          </h1>

          <h2 className="text-title text-[#353535] md:text-base">
            با تازه‌ترین اخبار و مقالات برنامه‌نویسی به‌روز بمانید
          </h2>
        </div>

        {/* کارت‌های اسکلتون */}
        <div dir="ltr" className="grid grid-cols-1 gap-6 md:grid-cols-6">
          {[1, 2, 3, 4, 5].map((item, index) => (
            <div
              key={item}
              className={`relative h-87.5 overflow-hidden rounded-3xl skeleton-shimmer ${
                index === 0 ? "md:col-span-4" : "md:col-span-2"
              }`}
            >
              <div className="absolute inset-x-5 bottom-5 flex flex-col gap-3">
                <div className="h-5 w-20 rounded-full bg-white/30" />
                <div className="h-6 w-3/4 rounded-md bg-white/30" />
                <div className="h-4 w-full rounded-md bg-white/20" />
                <div className="h-4 w-2/3 rounded-md bg-white/20" />
                <div className="mt-3 flex justify-between">
                  <div className="h-4 w-12 rounded-md bg-white/30" />
                  <div className="h-4 w-12 rounded-md bg-white/30" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
const Grid = () => {
  const { data, isLoading, isError, refetch, isFetching } = useQuery({
    queryKey: ["news"],
    queryFn: getNews,
    staleTime: 60000,
  });

  const newsItems = data?.news?.slice(0, 5) ?? [];

  const { data: favorites = [] } = useMyFavoriteNews();

  const addFavorite = useAddFavoriteNews();
  const deleteFavorite = useDeleteFavoriteNews();

  const isPending = addFavorite.isPending || deleteFavorite.isPending;

  const handleFavoriteClick = (e, newsId, favorite) => {
    e.preventDefault();
    e.stopPropagation();

    if (isPending) return;

    if (favorite) {
      deleteFavorite.mutate(favorite.id);
    } else {
      addFavorite.mutate(newsId);
    }
  };

  if (isLoading) {
    return <NewsSkeleton />;
  }
  if (isError) {
    return <NewsError onRetry={refetch} isFetching={isFetching} />;
  }
  if (!newsItems.length) {
    return (
      <section
        className="mt-20 flex min-h-60 w-full flex-col items-center justify-center gap-3 px-5 text-center"
        dir="rtl"
      >
        <h2 className="text-xl font-bold text-gray-700">
          هنوز خبری منتشر نشده است!
        </h2>

        <p className="text-sm text-gray-500">
          به‌زودی اخبار و مقالات جدیدی در این بخش قرار می‌گیرند.
        </p>
      </section>
    );
  }

  return (
    <section className="mt-20 w-full px-5 py-12" dir="rtl">
      <div className="mx-auto max-w-325">
        <div className="mb-10 text-center">
          <h1 className="mb-3 text-heading font-bold text-[#008C78] md:text-3xl">
            اخبار و مقالات
          </h1>

          <h2 className="text-title text-[#353535] md:text-base">
            با تازه‌ترین اخبار و مقالات برنامه‌نویسی به‌روز بمانید
          </h2>
        </div>

        <div dir="ltr" className="grid grid-cols-1 gap-6 md:grid-cols-6">
          {newsItems.map((news, index) => {
            const favorite = favorites.find((item) => item.newsId === news.id);

            const isLiked = Boolean(favorite);

            return (
              <Link
                key={news.id}
                to={`/newsdetail/${news.id}`}
                dir="rtl"
                className={`group relative flex h-87.5 min-w-0 cursor-pointer
                  flex-col overflow-hidden rounded-3xl
                  transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl
                  ${index === 0 ? "md:col-span-4" : "md:col-span-2"}`}
              >
                {/* تصویر خبر */}
                <img
                  src={Rectangle52}
                  alt={news.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* افکت تصویر */}
                <div
                  className="pointer-events-none absolute inset-0
                     bg-linear-to-r from-black/50 via-black/10 to-black/50
                     opacity-0 transition-opacity duration-700
                     group-hover:opacity-100"
                />

                {/* قلب علاقه‌مندی */}
                <div className="absolute right-4 top-4 z-20 cursor-pointer rounded-full bg-gray-400 p-5.5">
                  <HeartButton
                    isLiked={isLiked}
                    disabled={isPending}
                    onClick={(e) => handleFavoriteClick(e, news.id, favorite)}
                  />
                </div>

                {/* گرادینت برای خوانایی متن */}
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/95 via-black/35 to-transparent" />

                {/* محتوای کارت */}
                <div className="relative z-10 mt-auto w-full p-5 text-right text-white">
                  {/* دسته‌بندی */}
                  <div className="mb-3">
                    <span className="inline-block rounded-full border border-teal-300 px-3 py-1 text-xs text-teal-200">
                      {news.newsCatregoryName || "اخبار"}
                    </span>
                  </div>
                  {/* عنوان */}
                  <h3 className="mb-2 line-clamp-2 text-base font-bold leading-7 md:text-lg">
                    {news.title}
                  </h3>

                  {/* توضیحات */}
                  <p className="line-clamp-2 text-xs leading-6 text-white/85 md:text-sm">
                    {news.miniDescribe || news.describe}
                  </p>

                  {/* امتیاز و بازدید */}
                  <div className="mt-4 flex items-center justify-between text-xs text-white/80">
                    <div className="flex items-center gap-2">
                      <img src={Vector8} alt="" className="h-4 w-4" />
                      <span>{news.newsRate?.avg ?? 0}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span>{news.currentView ?? 0}</span>
                      <img src={Vector9} alt="" className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Grid;
