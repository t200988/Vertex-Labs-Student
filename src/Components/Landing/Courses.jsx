// import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { useRef, useEffect } from "react";
import "swiper/css";
import "swiper/css/navigation";
import Course1 from "../../assets/Images/Rectangle 16.png";
import Course2 from "../../assets/Images/Rectangle 15.png";
import Course3 from "../../assets/Images/Rectangle 37.png";
import Course4 from "../../assets/Images/Rectangle 35.png";
import Vector8 from "../../assets/Images/Vector8.png";
import Group80 from "../../assets/Images/Group 80.png";
import Vector11 from "../../assets/Images/Vector11.png";
import Vector12 from "../../assets/Images/Vector12.png";
import AppButton from "../Common/AppButton";
import { Link } from "react-router-dom";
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
          دوره‌های آموزشی برنامه‌نویسی
        </h2>
        <p className="mt-3 text-title font-normal text-[#353535]">
          دوره‌هایی برای همه: یاد بگیر، تمرین کن، پروژه بزن!
        </p>
      </div>
      <div className="mx-auto mt-10 w-full max-w-7xl text-left">
        <Link to="/course">
          <AppButton className="text-[#848484] text-[14px] max-w-7xl px-10 relative top-10">
            مشاهده همه دوره ها
          </AppButton>
        </Link>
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
            <div className="h-112 rounded-2xl text-[clamp(10px,3vw,16px)] bg-white p-3 border border-gray-200 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
              <img
                className="h-45 rounded-xl w-full object-cover"
                src={Course1}
                alt="استاد برنامه نویسی"
              />
              <h3 className="mt-4 text-right font-bold">
                دوره اتصال React به PHP به همراه 3 پروژه عملی
              </h3>
              <p className="mt-2 text-right text-sm  text-gray-600">
                ری‌اکت یک فریمورک قدرتمند و مدرن جاوااسکریپت است که برای ساخت
                رابط‌های کاربری تعاملی و واکنش‌گرا طراحی شده است. با استفاده از
                معماری مبتنی ...
              </p>
              <div className="mt-10 flex items-center justify-between text-sm text-gray-500">
                <span className="flex items-center gap-2">
                  <img
                    src={Group80}
                    alt=""
                    className="h-5 w-5 object-contain"
                  />
                  <img
                    src={Vector12}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                  محسن اسفندیاری
                </span>
                <span className="flex items-center gap-2">
                  <img
                    src={Vector11}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                  مبتدی
                </span>
              </div>
              <div
                dir="ltr"
                className="mt-auto flex items-end justify-between pt-5"
              >
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <img
                    src={Vector8}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                  <span>3.1</span>
                </div>

                <div dir="rtl" className="text-right">
                  <p className="text-xs text-gray-500">قیمت</p>
                  <p className="mt-1 text-lg font-bold text-[#008C78]">
                    100,000 تومان
                  </p>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="h-112 rounded-2xl bg-white p-3 border border-gray-200  shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
              <img
                className="h-45 rounded-xl w-full object-cover"
                src={Course2}
                alt="استاد برنامه نویسی"
              />
              <h3 className="mt-4 text-right font-bold">
                دوره آموزش تصویرسازی با هوش مصنوعی
              </h3>
              <p className="mt-2 text-right text-sm  text-gray-600">
                آیا تا به حال به این فکر کرده‌اید که چگونه برخی افراد بدون
                کوچک‌ترین تجربه‌ای در طراحی یا استفاده از نرم‌افزارهای پیچیده
                گرافیکی، تصاویر فوق‌العاده و خیره‌کننده‌ای ...
              </p>
              <div className="mt-5 flex items-center justify-between text-sm text-gray-500">
                <span className="flex items-center gap-2">
                  <img
                    src={Group80}
                    alt=""
                    className="h-5 w-5 object-contain"
                  />
                  <img
                    src={Vector12}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                  مهدی اصغری
                </span>
                <span className="flex items-center gap-2">
                  <img
                    src={Vector11}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                  حرفه ای
                </span>
              </div>
              <div
                dir="ltr"
                className="mt-auto flex items-end justify-between pt-5"
              >
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <img
                    src={Vector8}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                  <span>3.1</span>
                </div>

                <div dir="rtl" className="text-right">
                  <p className="text-xs text-gray-500">قیمت</p>
                  <p className="mt-1 text-lg font-bold text-[#008C78]">
                    1,500,000 تومان
                  </p>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="h-112 rounded-2xl bg-white p-3 border border-gray-200 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
              <img
                className="h-45 rounded-xl w-full object-cover"
                src={Course3}
                alt="استاد برنامه نویسی"
              />
              <h3 className="mt-4 text-right font-bold">
                آموزش تبدیل گفتار به نوشتار با پایتون
              </h3>
              <p className="mt-2 text-right text-sm text-gray-600">
                در دنیای امروز، تعامل انسان و ماشین به یکی از موضوعات جذاب و
                پرکاربرد تبدیل شده است. یکی از مهم‌ترین جنبه‌های این تعامل،
                توانایی سیستم‌ها ...
              </p>
              <div className="mt-10 flex items-center justify-between text-sm text-gray-500">
                <span className="flex items-center gap-2">
                  <img
                    src={Group80}
                    alt=""
                    className="h-5 w-5 object-contain"
                  />
                  <img
                    src={Vector12}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                  محسن اسفندیاری
                </span>
                <span className="flex items-center gap-2">
                  <img
                    src={Vector11}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                  مبتدی
                </span>
              </div>
              <div
                dir="ltr"
                className="mt-auto flex items-end justify-between pt-5"
              >
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <img
                    src={Vector8}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                  <span>3.1</span>
                </div>

                <div dir="rtl" className="text-right">
                  <p className="text-xs text-gray-500">قیمت</p>
                  <p className="mt-1 text-lg font-bold text-[#008C78]">
                    300,000 تومان
                  </p>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="h-112 rounded-2xl bg-white p-3 border border-gray-200 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
              <img
                className="h-45 rounded-xl w-full object-cover"
                src={Course4}
                alt="استاد برنامه نویسی"
              />
              <h3 className="mt-4 text-right font-bold">
                دوره آموزش جامع HTML5
              </h3>
              <p className="mt-2 text-right text-sm text-gray-600">
                خواه شما مبتدی باشید یا به دنبال پیشرفت در مهارت‌های
                برنامه‌نویسی خود باشید، دوره‌های آموزشی ما شما را در هر مرحله
                همراهی می‌کنند.
              </p>
              <div className="mt-10 flex items-center justify-between text-sm text-gray-500">
                <span className="flex items-center gap-2">
                  <img
                    src={Group80}
                    alt=""
                    className="h-5 w-5 object-contain"
                  />
                  <img
                    src={Vector12}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                  دکتر بحرالعلومی
                </span>
                <span className="flex items-center gap-2">
                  <img
                    src={Vector11}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                  پیشرفته
                </span>
              </div>
              <div
                dir="ltr"
                className="mt-auto flex items-end justify-between pt-5"
              >
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <img
                    src={Vector8}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                  <span>3.1</span>
                </div>

                <div dir="rtl" className="text-right">
                  <p className="text-xs text-gray-500">قیمت</p>
                  <p className="mt-1 text-lg font-bold text-[#008C78]">
                    500,000 تومان
                  </p>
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
