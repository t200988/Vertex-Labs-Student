import { Swiper, SwiperSlide } from "swiper/react";
import { useRef, useEffect } from "react";
import { Navigation } from "swiper/modules";

import Course1 from "../../assets/Images/Rectangle 52.png";
import Vector8 from "../../assets/Images/Vector8.png";
import useNews from "../../hooks/News/useNews";
import { Link } from "react-router-dom";

const NewsCards = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  const { data, isLoading, isError } = useNews();

  const newsList = data?.news ?? [];

  useEffect(() => {
    const swiper = swiperRef.current;

    if (!swiper || !prevRef.current || !nextRef.current) return;

    swiper.params.navigation.prevEl = prevRef.current;
    swiper.params.navigation.nextEl = nextRef.current;

    swiper.navigation.destroy();
    swiper.navigation.init();
    swiper.navigation.update();
  }, []);

  return (
    <div className="mx-auto mt-10 w-full max-w-7xl min-w-0">
      {/* عنوان و دکمه‌های اسلایدر */}
      <div className="mb-6 flex items-center justify-between gap-3">
        <h2 className="text-[clamp(18px,2.5vw,22px)] font-bold text-[#008C78]">
          اخبار مرتبط
        </h2>

        <div className="flex shrink-0 items-center gap-2">
          <button
            ref={prevRef}
            aria-label="مورد قبلی"
            className="flex h-[clamp(32px,4vw,40px)] w-[clamp(32px,4vw,40px)] items-center justify-center text-[#008C78]"
          >
            <span className="text-[clamp(24px,3vw,32px)] font-bold">→</span>
          </button>

          <button
            ref={nextRef}
            aria-label="مورد بعدی"
            className="flex h-[clamp(32px,4vw,40px)] w-[clamp(32px,4vw,40px)] items-center justify-center rounded-full bg-[#008C78] text-white"
          >
            <span className="text-[clamp(24px,3vw,32px)] font-bold">←</span>
          </button>
        </div>
      </div>

      {/* اسلایدر دوره‌ها */}
      <Swiper
        modules={[Navigation]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        spaceBetween={12}
        slidesPerView={1}
        breakpoints={{
          480: {
            slidesPerView: 1.5,
            spaceBetween: 14,
          },
          640: {
            slidesPerView: 2,
            spaceBetween: 16,
          },
          900: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
          1200: {
            slidesPerView: 3.5,
            spaceBetween: 24,
          },
        }}
      >
        {newsList.slice(0, 4).map((news) => (
          <SwiperSlide key={news.id} className="h-auto">
            <Link
              to={`/newsdetail/${news.id}`}
              className="relative flex h-110 min-h-90 w-full min-w-0 cursor-pointer flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white p-0 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg"
            >
              <img
                className="h-55 w-full shrink-0 rounded-none object-cover"
                // src={news.currentImageAddress}
                src={Course1}
                alt={news.title}
              />
              <div className="relative z-10 -mt-8 flex w-full min-w-0 flex-1 flex-col rounded-t-[28px] bg-white px-5 pb-4 pt-5">
                <h3 className="mt-2 w-full truncate text-right text-[18px] font-bold text-[#1E1E1E]">
                  {news.title}
                </h3>

                <p className="mt-2 h-18 w-full shrink-0 overflow-hidden text-right text-[16px] leading-6 text-gray-600">
                  <span className="line-clamp-3">
                    {news.miniDescribe || "توضیحی ثبت نشده است."}
                  </span>
                </p>

                <div className="mt-auto flex w-full items-center justify-between gap-2 border-t border-gray-100 pt-4 text-sm text-gray-500">
                  <span>{news.newsCatregoryName || "اخبار"}</span>

                  <span className="flex items-center gap-1">
                    <img
                      src={Vector8}
                      alt=""
                      className="h-4 w-4 shrink-0 object-contain"
                    />

                    {Number(news.newsRate?.avg ?? 0).toFixed(1)}
                  </span>
                </div>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default NewsCards;
