import { Swiper, SwiperSlide } from "swiper/react";
import { useRef, useEffect } from "react";
import { Navigation } from "swiper/modules";

import Course1 from "../../assets/Images/Rectangle 16.png";
import Course2 from "../../assets/Images/Rectangle 15.png";
import Course3 from "../../assets/Images/Rectangle 37.png";
import Course4 from "../../assets/Images/Rectangle 35.png";
import Vector8 from "../../assets/Images/Vector8.png";
import Group80 from "../../assets/Images/Group 80.png";
import Vector11 from "../../assets/Images/Vector11.png";
import Vector12 from "../../assets/Images/Vector12.png";

const NewsCards = () => {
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

  const courses = [
    {
      image: Course1,
      title: "دوره اتصال React به PHP به همراه 3 پروژه عملی",
      description:
        "ری‌اکت یک فریمورک قدرتمند و مدرن جاوااسکریپت است که برای ساخت رابط‌های کاربری تعاملی و واکنش‌گرا طراحی شده است. با استفاده از معماری مبتنی ...",
      teacher: "محسن اسفندیاری",
      level: "مبتدی",
      rating: "3.1",
      price: "100,000",
    },
    {
      image: Course2,
      title: "دوره آموزش تصویرسازی با هوش مصنوعی",
      description:
        "آیا تا به حال به این فکر کرده‌اید که چگونه برخی افراد بدون کوچک‌ترین تجربه‌ای در طراحی یا استفاده از نرم‌افزارهای پیچیده گرافیکی، تصاویر فوق‌العاده و خیره‌کننده‌ای ...",
      teacher: "مهدی اصغری",
      level: "حرفه‌ای",
      rating: "3.1",
      price: "1,500,000",
    },
    {
      image: Course3,
      title: "آموزش تبدیل گفتار به نوشتار با پایتون",
      description:
        "در دنیای امروز، تعامل انسان و ماشین به یکی از موضوعات جذاب و پرکاربرد تبدیل شده است. یکی از مهم‌ترین جنبه‌های این تعامل، توانایی سیستم‌ها ...",
      teacher: "محسن اسفندیاری",
      level: "مبتدی",
      rating: "3.1",
      price: "300,000",
    },
    {
      image: Course4,
      title: "دوره آموزش جامع HTML5",
      description:
        "خواه شما مبتدی باشید یا به دنبال پیشرفت در مهارت‌های برنامه‌نویسی خود باشید، دوره‌های آموزشی ما شما را در هر مرحله همراهی می‌کنند.",
      teacher: "دکتر بحرالعلومی",
      level: "پیشرفته",
      rating: "3.1",
      price: "500,000",
    },
  ];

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
        navigation={false}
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
        {courses.map((course, index) => (
          <SwiperSlide key={index} className="h-auto">
            <div className="flex h-full min-h-[clamp(390px,42vw,448px)] flex-col rounded-2xl border border-gray-200 bg-white p-[clamp(10px,1.5vw,14px)] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <img
                className="h-[clamp(140px,17vw,180px)] w-full rounded-xl object-cover"
                src={course.image}
                alt={course.title}
              />

              <h3 className="mt-4 line-clamp-2 text-right text-[clamp(13px,1.4vw,16px)] font-bold leading-7">
                {course.title}
              </h3>

              <p className="mt-2 line-clamp-3 text-right text-[clamp(12px,1.2vw,14px)] leading-6 text-gray-600">
                {course.description}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-[clamp(10px,1vw,12px)] text-gray-500">
                <span className="flex min-w-0 items-center gap-1">
                  <img
                    src={Group80}
                    alt=""
                    className="h-5 w-5 shrink-0 object-contain"
                  />
                  <img
                    src={Vector12}
                    alt=""
                    className="h-4 w-4 shrink-0 object-contain"
                  />
                  <span className="truncate">{course.teacher}</span>
                </span>

                <span className="flex shrink-0 items-center gap-1">
                  <img
                    src={Vector11}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                  {course.level}
                </span>
              </div>

              <div
                dir="ltr"
                className="mt-auto flex items-end justify-between gap-2 pt-5"
              >
                <div className="flex shrink-0 items-center gap-1 text-sm text-gray-600">
                  <img
                    src={Vector8}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                  <span>{course.rating}</span>
                </div>

                <div dir="rtl" className="min-w-0 text-right">
                  <p className="text-xs text-gray-500">قیمت</p>
                  <p className="mt-1 whitespace-nowrap text-[clamp(12px,1.4vw,18px)] font-bold text-[#008C78]">
                    {course.price} تومان
                  </p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default NewsCards;
