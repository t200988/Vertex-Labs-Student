// import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { useRef, useEffect } from "react";
import "swiper/css";
import "swiper/css/navigation";
import techer1 from "../../assets/Images/Rectangle 56.png";
import techer2 from "../../assets/Images/Rectangle 58.png";
import techer3 from "../../assets/Images/Rectangle 60.png";
import techer4 from "../../assets/Images/Rectangle 39.png";
import AppButton from "../Common/AppButton";
const Teachers = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);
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
        <AppButton className="text-[#848484] text-[14px] max-w-7xl px-10 relative top-10">
          {" "}
          مشاهده همه دوره ها
        </AppButton>{" "}
        <div className="mb-6 mr-10 flex items-center gap-3">
          <button
            ref={prevRef}
            className="flex h-10 w-10 items-center justify-center text-[#008C78]"
          >
            <span className="text-4xl font-bold">→</span>
          </button>

          <button
            ref={nextRef}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#008C78] text-white"
          >
            <span className="text-4xl font-bold">←</span>
          </button>
        </div>
        <Swiper
          modules={[Navigation]}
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
          <SwiperSlide>
            <div className="rounded-2xl bg-white p-3 border border-gray-200 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
              <img
                className="h-45 rounded-xl w-full object-cover object-top "
                src={techer4}
                alt="استاد برنامه نویسی"
              />
              <h3 className="mt-4 text-center font-bold">دکتر جردن توماس</h3>
              <p className="mt-2 text-center text-sm text-[#008C78]">
                پروفایل لیندکین
              </p>
              <div className="mt-5 flex items-center justify-center gap-10 text-center">
                <div>
                  <p className="text-lg text-gray-700">3</p>
                  <p className="mt-2 text-sm text-gray-400">دوره‌ها</p>
                </div>
                <div>
                  <p className="text-lg text-gray-700">8</p>
                  <p className="mt-2 text-sm text-gray-400">مقالات</p>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="rounded-2xl bg-white p-3 border border-gray-200 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
              <img
                className="h-45 rounded-xl w-full object-cover"
                src={techer3}
                alt="استاد برنامه نویسی"
              />
              <h3 className="mt-4 text-center font-bold">خانم لینا سیمون</h3>
              <p className="mt-2 text-center text-sm text-[#008C78]">
                پروفایل لیندکین
              </p>
              <div className="mt-5 flex items-center justify-center gap-10 text-center">
                <div>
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
                src={techer2}
                alt="استاد برنامه نویسی"
              />
              <h3 className="mt-4 text-center font-bold">مهندس ترنر میجی</h3>
              <p className="mt-2 text-center text-sm text-[#008C78]">
                پروفایل لیندکین
              </p>
              <div className="mt-5 flex items-center justify-center gap-10 text-center">
                <div>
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
                src={techer1}
                alt="استاد برنامه نویسی"
              />
              <h3 className="mt-4 text-center font-bold">
                دکتر محمد حسین بحرالعلومی
              </h3>
              <p className="mt-2 text-center text-sm text-[#008C78]">
                پروفایل لیندکین
              </p>
              <div className="mt-5 flex items-center justify-center gap-10 text-center">
                <div>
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
        </Swiper>
      </div>
    </section>
  );
};

export default Teachers;
