import { Swiper, SwiperSlide } from "swiper/react";

import { Navigation } from "swiper/modules";

import { useRef } from "react";

import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";

import "swiper/css/navigation";
import CourseCards from "./CourseCards";
import AppButton from "../Common/AppButton";
import { useNavigate } from "react-router-dom";

import { useQuery } from "@tanstack/react-query";
import getCourses from "../../Api/courseApi";

const CoursesSkeleton = () => {
  return (
    <section className="mt-15">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="flex h-110 min-h-90 w-full flex-col overflow-hidden opacity-60 blur-[0.5px] rounded-3xl border border-gray-200 bg-white shadow-sm "
          >
            {/* تصویر دوره */}
            <div className="h-55 w-full skeleton-shimmer" />

            <div className="relative z-10 -mt-8 flex flex-1 flex-col rounded-t-[28px] bg-white px-5 pb-4 pt-5">
              {/* عنوان دوره */}
              <div className="mt-2 h-5 w-3/4 rounded-md skeleton-shimmer" />

              {/* توضیحات دوره */}
              <div className="mt-4 space-y-3">
                <div className="h-3 w-full rounded-md skeleton-shimmer" />
                <div className="h-3 w-full rounded-md skeleton-shimmer" />
                <div className="h-3 w-2/3 rounded-md skeleton-shimmer" />
              </div>

              {/* مدرس و سطح دوره */}
              <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                <div className="h-4 w-24 rounded-md skeleton-shimmer" />

                <div className="h-4 w-20 rounded-md skeleton-shimmer" />
              </div>

              {/* امتیاز و قیمت */}
              <div className="mt-5 flex items-end justify-between gap-3">
                {/* امتیاز */}
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 rounded-full skeleton-shimmer" />
                  <div className="h-4 w-8 rounded-md skeleton-shimmer" />
                  <div className="h-3 w-14 rounded-md skeleton-shimmer" />
                </div>

                {/* قیمت */}
                <div className="flex flex-col items-end gap-2">
                  <div className="h-3 w-10 rounded-md skeleton-shimmer" />
                  <div className="h-5 w-28 rounded-md skeleton-shimmer" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const CoursesError = ({ onRetry, isFetching }) => {
  return (
    <section className="mt-15 flex flex-col items-center gap-3 py-10 text-center">
      <h3 className="text-lg font-bold text-red-500">
        دریافت دوره‌ها با مشکل مواجه شد!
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
const Courses = ({ variant = "landing" }) => {
  const { data, isPending, isError, refetch, isFetching } = useQuery({
    queryKey: ["courses", 1, 4],
    queryFn: () => getCourses(1, 4),
    staleTime: 60000,
  });

  const navigate = useNavigate();

  const prevRef = useRef(null);

  const nextRef = useRef(null);

  const swiperRef = useRef(null);

  if (isPending) {
    return <CoursesSkeleton />;
  }

  if (isError) {
    return <CoursesError onRetry={refetch} isFetching={isFetching} />;
  }

  if (!data?.courseFilterDtos?.length) {
    return (
      <section className="mt-15 py-10 text-center">
        <h3 className="text-lg font-bold text-[#008C78]">
          دوره‌ای برای نمایش وجود ندارد.
        </h3>
        <p className="mt-2 text-sm text-gray-500">
          در حال حاضر دوره‌ای برای نمایش پیدا نشد.
        </p>
      </section>
    );
  }
  return (
    <section className="mt-15">
      {variant === "landing" && (
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h2 className="text-heading font-bold text-[#008C78]">
            دوره‌های آموزشی برنامه‌نویسی
          </h2>
          <p className="mt-3 text-title font-normal text-[#353535]">
            دوره‌هایی برای همه: یاد بگیر، تمرین کن، پروژه بزن!
          </p>
        </div>
      )}

      <div
        className={`mx-auto w-full max-w-7xl text-left ${variant === "landing" ? "mt-10" : "mt-4"}`}
      >
        {variant === "landing" ? (
          <AppButton
            onClick={() => navigate("/course")}
            className="relative z-30 top-10 max-w-7xl text-[14px] text-[#848484]"
          >
            مشاهده همه دوره ها
            <ChevronLeft className="w-5! h-5!" strokeWidth={3} />
          </AppButton>
        ) : (
          <h2 className="relative top-10 px-10 text-[20px] font-bold text-[#008C78]">
            دوره‌های مرتبط
          </h2>
        )}

        <div className="relative z-20 mb-6 mr-10 flex items-center gap-3">
          <button
            ref={prevRef}
            aria-label="دوره قبلی"
            className="relative z-20 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center text-[#008C78]"
          >
            <span className="text-4xl font-bold">→</span>
          </button>

          <button
            ref={nextRef}
            aria-label="دوره بعدی"
            className="relative z-20 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#008C78] text-white"
          >
            <span className="text-4xl font-bold">←</span>
          </button>
        </div>

        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            600: {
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
          {data?.courseFilterDtos?.map((course) => (
            <SwiperSlide key={course.courseId} className="cursor-pointer">
              <CourseCards course={course} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Courses;
