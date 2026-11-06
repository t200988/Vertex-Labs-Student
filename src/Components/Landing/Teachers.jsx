// import React from 'react'
import { useQuery } from "@tanstack/react-query";
import { getTeachers } from "../../Api/teachers";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { useRef } from "react";
import "swiper/css";
import "swiper/css/navigation";
import teacher1 from "../../assets/Images/Rectangle 56.png";
import teacher2 from "../../assets/Images/Rectangle 58.png";
import teacher3 from "../../assets/Images/Rectangle 60.png";
import teacher4 from "../../assets/Images/Rectangle 39.jpg";
import AppButton from "../Common/AppButton";
import TeacherCard from "../Common/TeacherCard";
import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";

const TeacherSkeleton = () => {
  return (
    <div className="rounded-2xl border opacity-60 border-gray-200 bg-white p-3 shadow-sm">
      {/* تصویر */}
      <div className="h-45 w-full rounded-xl skeleton-shimmer" />

      {/* نام استاد */}
      <div className="mx-auto mt-4 h-5 w-2/3 rounded-md skeleton-shimmer" />

      {/* لینکدین */}
      <div className="mx-auto mt-4 h-4 w-1/3 rounded-md skeleton-shimmer" />

      {/* آمار */}
      <div className="mt-5 flex justify-center gap-10">
        <div className="flex flex-col items-center gap-2 border-l-2 border-gray-200 pl-10">
          <div className="h-5 w-8 rounded-md skeleton-shimmer" />
          <div className="h-4 w-12 rounded-md skeleton-shimmer" />
        </div>

        <div className="flex flex-col items-center gap-2">
          <div className="h-5 w-8 rounded-md skeleton-shimmer" />
          <div className="h-4 w-12 rounded-md skeleton-shimmer" />
        </div>
      </div>
    </div>
  );
};

const TeachersSkeleton = () => {
  return (
    <section className="mt-15">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <h2 className="text-heading font-bold text-[#008C78]">
          آشنایی با اساتید حرفه‌ای ما
        </h2>

        <p className="mt-3 text-title text-[#353535]">
          یادگیری از برترین مدرسین با تجربه و دانش به‌روز
        </p>
      </div>

      <div className="mx-auto mt-10 grid max-w-7xl grid-cols-1 gap-6 px-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <TeacherSkeleton key={item} />
        ))}
      </div>
    </section>
  );
};

const TeachersError = ({ onRetry, isFetching }) => {
  return (
    <section
      dir="rtl"
      className="mt-15 flex flex-col items-center gap-3 py-10 text-center"
    >
      <h3 className="text-lg font-bold text-red-500">
        دریافت اطلاعات اساتید با مشکل مواجه شد!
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
const Teachers = () => {
  const { data, isPending, isError, isFetching, refetch } = useQuery({
    queryKey: ["teachers"],
    queryFn: getTeachers,
    staleTime: 60000,
  });
  const navigate = useNavigate();
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);
  if (isPending) {
    return <TeachersSkeleton />;
  }

  if (isError) {
    return <TeachersError onRetry={refetch} isFetching={isFetching} />;
  }

  return (
    <section className="mt-15">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <h2 className="text-heading font-bold text-[#008C78]">
          آشنایی با اساتید حرفه‌ای ما
        </h2>
        <p className="mt-3 text-title text-[#353535]">
          یادگیری از برترین مدرسین با تجربه و دانش به‌روز
        </p>
      </div>
      <div className="mx-auto mt-10 w-full max-w-7xl text-left">
        <AppButton
          onClick={() => navigate("/teachers")}
          className="text-[#848484] text-[14px] max-w-7xl px-10 relative top-10"
        >
          {" "}
          مشاهده همه اساتید
          <ChevronLeft className="w-5! h-5!" strokeWidth={3} />
        </AppButton>{" "}
        <div className="mb-6 mr-10 flex items-center gap-3">
          <button
            ref={prevRef}
            className="flex h-10 w-10 cursor-pointer items-center justify-center text-[#008C78]"
          >
            <span className="text-4xl font-bold">→</span>
          </button>

          <button
            ref={nextRef}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#008C78] text-white"
          >
            <span className="text-4xl font-bold">←</span>
          </button>
        </div>
        <Swiper
          modules={[Navigation]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;

            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;

            swiper.navigation.init();
            swiper.navigation.update();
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
          {data?.map((teacher) => (
            <SwiperSlide
              key={teacher.teacherId}
              onClick={() => navigate(`/teachersdetail/${teacher.teacherId}`)}
              className="cursor-pointer"
            >
              <TeacherCard
                name={teacher.fullName}
                coursesCount={teacher.courseCounts}
                articlesCount={teacher.articlesCount}
                linkedin={teacher.linkdinProfileLink}
                image={teacher.pictureAddress || teacher4}
              />
            </SwiperSlide>
          ))}
          {data?.length > 0 && (
            <>
              <SwiperSlide>
                <div className="rounded-2xl bg-white p-3 border border-gray-200 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
                  <img
                    className="h-45 rounded-xl w-full object-cover"
                    src={teacher3}
                    alt="استاد برنامه نویسی"
                  />
                  <h3 className="mt-4 text-center font-bold">
                    خانم لینا سیمون
                  </h3>
                  <div className="flex justify-center items-center   gap-1">
                    <FaLinkedin className="text-[#008C78]" size={19} />
                    <p className="mt-2 text-center text-sm text-[#008C78]">
                      پروفایل لیندکین
                    </p>
                  </div>
                  <div className=" mt-5 flex items-center justify-center gap-10 text-center">
                    <div className="border-l-2 border-gray-300 pl-10">
                      <p className="text-lg text-gray-700">15</p>
                      <p className="mt-2 text-sm text-gray-400">دوره‌ها</p>
                    </div>
                    <div>
                      <p className="text-lg text-gray-700">5</p>
                      <p className="mt-2 text-sm text-gray-400">مقالات</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="rounded-2xl bg-white p-3 border border-gray-200 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
                  <img
                    className="h-45 rounded-xl w-full object-cover"
                    src={teacher2}
                    alt="استاد برنامه نویسی"
                  />
                  <h3 className="mt-4 text-center font-bold">
                    مهندس ترنر میجی
                  </h3>
                  <div className="flex justify-center items-center   gap-1">
                    <FaLinkedin className="text-[#008C78]" size={19} />
                    <p className="mt-2 text-center text-sm text-[#008C78]">
                      پروفایل لیندکین
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-center gap-10 text-center">
                    <div className="border-l-2 border-gray-300 pl-10">
                      <p className="text-lg text-gray-700">5</p>
                      <p className="mt-2 text-sm text-gray-400">دوره‌ها</p>
                    </div>
                    <div>
                      <p className="text-lg text-gray-700">0</p>
                      <p className="mt-2 text-sm text-gray-400">مقالات</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="rounded-2xl bg-white p-3 border border-gray-200 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
                  <img
                    className="h-45 rounded-xl w-full object-cover"
                    src={teacher1}
                    alt="استاد برنامه نویسی"
                  />
                  <h3 className="mt-4 text-center font-bold">
                    دکتر محمد حسین بحرالعلومی
                  </h3>
                  <div className="flex justify-center items-center   gap-1">
                    <FaLinkedin className="text-[#008C78]" size={19} />
                    <p className="mt-2 text-center text-sm text-[#008C78]">
                      پروفایل لیندکین
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-center gap-10 text-center">
                    <div className="border-l-2 border-gray-300 pl-10">
                      <p className="text-lg text-gray-700">12</p>
                      <p className="mt-2 text-sm text-gray-400">دوره‌ها</p>
                    </div>
                    <div>
                      <p className="text-lg text-gray-700">3</p>
                      <p className="mt-2 text-sm text-gray-400">مقالات</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            </>
          )}
        </Swiper>
      </div>
    </section>
  );
};

export default Teachers;
