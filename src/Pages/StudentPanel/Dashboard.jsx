// import React from 'react'

import useMyCourseReservations from "../../hooks/Dashboard/useMyCourseReservations";
import useMyCourses from "../../hooks/Dashboard/useMyCourses";
import useProfileInfo from "../../hooks/Dashboard/useProfileInfo";
import useMyFavoriteCourses from "../../hooks/Dashboard/useMyFavoriteCourses2";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getNews } from "../../Api/news";
import { useEffect, useState } from "react";
import { animate } from "motion/react";

const Dashboard = () => {
  const {
    data: myCourses,
    isLoading: isCoursesLoading,
    error: coursesError,
  } = useMyCourses();
  const { data: reservations, isLoading, error } = useMyCourseReservations();
  console.log("Reservations:", reservations);
  console.log("Reservations Loading:", isLoading);
  console.log("Reservations Error:", error);
  const { data: profileInfo } = useProfileInfo();
  const percentage = Math.min(
    100,
    Math.max(0, Number(profileInfo?.profileCompletionPercentage) || 0),
  );

  const [animatedPercentage, setAnimatedPercentage] = useState(0);

  useEffect(() => {
    setAnimatedPercentage(0);

    const controls = animate(0, percentage, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate: (value) => {
        setAnimatedPercentage(Math.round(value));
      },
    });

    return () => controls.stop();
  }, [percentage]);
  const {
    data: favoriteCourses,
    isLoading: isFavoriteLoading,
    error: favoriteError,
  } = useMyFavoriteCourses();
  const favoriteCount = favoriteCourses?.favoriteCourseDto?.length ?? 0;
  console.log("Favorite Courses:", favoriteCourses);
  console.log("Favorite Error:", favoriteError);
  console.log("My Courses:", myCourses);
  console.log("Courses Loading:", isCoursesLoading);
  console.log("Courses Error:", coursesError);
  console.log("Reservation Data:", reservations);
  const {
    data: newsData,
    isLoading: isNewsLoading,
    error: newsError,
  } = useQuery({
    queryKey: ["news"],
    queryFn: getNews,
    staleTime: 60000,
  });

  const latestNews = newsData?.news?.slice(0, 3) ?? [];

  const reservedCourses = reservations?.slice(0, 3) ?? [];

  return (
    <div>
      <div className="w-full h-[110px] flex flex-row gap-2 lg:h-[110px] lg:gap-0">
        <div className="flex-1 min-w-0 lg:flex-none lg:w-[250px] bg-[#ffffff] rounded-3xl mr-0 lg:mr-23">
          <Link to="/student/my-courses" className="hidden lg:block">
            <div className="flex items-center justify-start gap-3 mb-2">
              <h2 className="text-[17px] text-black mr-5 mt-3">دوره های من</h2>
              <span className="text-xl mt-3 flex h-6 w-6 items-center justify-center rounded-full border border-gray-500">
                ↖
              </span>
            </div>
          </Link>
          <div className="flex h-full items-center justify-center text-[40px] text-[#008C78] lg:block lg:h-auto lg:mr-5">
            {myCourses?.totalCount ?? 0}
          </div>
        </div>
        <div className="flex-1 min-w-0 lg:flex-none lg:w-[250px] bg-[#ffffff] rounded-3xl mr-0 lg:mr-9">
          <Link to="/student/favorite-courses" className="hidden lg:block">
            <div className="flex items-center justify-start gap-3 mb-2">
              <h2 className="text-[17px] text-black mr-5 mt-3">
                دوره های مورد علاقه
              </h2>
              <span className="text-xl mt-3 flex h-6 w-6 items-center justify-center rounded-full border border-gray-500">
                ↖
              </span>
            </div>
          </Link>
          <div className="flex h-full items-center justify-center text-[40px] text-[#008C78] lg:block lg:h-auto lg:mr-5">
            {favoriteCount}
          </div>
        </div>
        <div className="flex-1 min-w-0 lg:flex-none lg:w-[317px] bg-[#ffffff] rounded-3xl mr-0 lg:mr-8">
          <div className="flex h-full items-center justify-center gap-3 lg:h-auto lg:justify-start lg:mb-2">
            <Link to="/student/user-info" className="hidden lg:block">
              <h2 className="text-[17px] text-black mr-5 mb-12">
                پروفایل تکمیل شده
              </h2>
            </Link>
            <span className="flex mb-12 h-6 w-6 items-center justify-center rounded-full border border-gray-500">
              ↖
            </span>

            <div className="relative mt-5 mr-5 h-20 w-20 shrink-0">
              <>
                {(() => {
                  const radius = 44;
                  const circumference = 2 * Math.PI * radius;

                  return (
                    <>
                      <svg viewBox="0 0 100 100" className="h-full w-full">
                        {/* دایره پس‌زمینه */}
                        <circle
                          cx="50"
                          cy="50"
                          r={radius}
                          fill="none"
                          stroke="#E5E7EB"
                          strokeWidth="8"
                        />

                        {/* دایره متحرک */}
                        <circle
                          cx="50"
                          cy="50"
                          r={radius}
                          fill="none"
                          stroke="#008F7A"
                          strokeWidth="8"
                          strokeLinecap="round"
                          strokeDasharray={circumference}
                          strokeDashoffset={
                            circumference -
                            (animatedPercentage / 100) * circumference
                          }
                          transform="rotate(-90 50 50)"
                        />
                      </svg>

                      {/* عدد متحرک */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-[15px] font-bold text-[#008F7A] tabular-nums">
                          {animatedPercentage}%
                        </span>
                      </div>
                    </>
                  );
                })()}
              </>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full h-auto mt-7 flex flex-col gap-5 lg:h-[350px] lg:flex-row lg:gap-0">
        <div>
          <div className="rounded-[24px] bg-[#ffffff] p-6 w-full lg:w-100 h-auto lg:h-105 mr-0 lg:mr-23">
            <Link to="/student/reserved-courses">
              <div className="flex items-center justify-start gap-3 mb-2">
                <h2 className="text-[17px] text-black mb-8 ">
                  دوره های رزرو شده
                </h2>
                <span className="text-xl mb-8 flex h-6 w-6 items-center justify-center rounded-full border border-gray-500">
                  ↖
                </span>
              </div>
            </Link>
            <div className="flex flex-col gap-3 mt-[-20px]">
              {isLoading ? (
                <p className="py-10 text-center text-gray-500">
                  در حال دریافت اطلاعات...
                </p>
              ) : error ? (
                <p className="py-10 text-center text-red-500">
                  دریافت دوره‌های رزروشده با خطا مواجه شد.
                </p>
              ) : !reservations?.length ? (
                <p className="py-10 text-center text-gray-500">
                  هنوز دوره‌ای رزرو نکرده‌اید.
                </p>
              ) : (
                reservedCourses.map((item) => (
                  <Link
                    key={item.id}
                    to={`/coursedetails/${item.courseId}`}
                    className="flex h-[80px] w-full items-center gap-3 rounded-2xl border border-[#E8E8E8] p-2 transition hover:border-[#008C78]"
                  >
                    <img
                      src={item.image}
                      alt=""
                      className="h-[60px] w-[60px] shrink-0 rounded-xl object-cover"
                    />

                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                      <h3 className="line-clamp-1 text-[13px] font-bold text-black">
                        {item.courseName}
                      </h3>

                      <p className="text-xs">
                        وضعیت:{" "}
                        <span
                          className={
                            item.accept ? "text-[#008C78]" : "text-red-500"
                          }
                        >
                          {item.accept ? "رزرو شده" : "در انتظار تأیید"}
                        </span>
                      </p>
                    </div>
                  </Link>
                ))
              )}
            </div>

            {/* {!error && reservations?.length > 0 && (
              <Link to="/student/reserved-courses">مشاهده همه</Link>
            )} */}
          </div>
        </div>
        <div>
          <div className="rounded-[24px] bg-[#ffffff] p-6 w-full lg:w-100 h-auto lg:h-105 mr-0 lg:mr-20">
            <Link to="/news">
              <div className="flex items-center justify-start gap-3 mb-2">
                <h2 className="text-[17px] text-black mb-[8px]">
                  جدیدترین اخبار
                </h2>
                <span className="text-xl mb-[8px] flex h-6 w-6 items-center justify-center rounded-full border border-gray-500">
                  ↖
                </span>
              </div>
            </Link>
            <div className="flex flex-col gap-3 mt-[11px]">
              {isNewsLoading ? (
                <p className="py-5 text-center text-gray-500">
                  در حال دریافت اخبار...
                </p>
              ) : newsError ? (
                <p className="py-5 text-center text-red-500">
                  دریافت اخبار با خطا مواجه شد.
                </p>
              ) : (
                latestNews.map((item) => (
                  <Link
                    key={item.id}
                    to={`/newsdetail/${item.id}`}
                    className="flex items-center gap-3 rounded-[24px] border border-[#E8E8E8] p-3 h-[90px] w-full hover:border-[#008C78] transition"
                  >
                    <img
                      src={
                        item.currentImageAddressTumb || item.currentImageAddress
                      }
                      alt={item.title}
                      className="w-[70px] h-[70px] shrink-0 rounded-[18px] object-cover"
                    />

                    <div className="flex flex-1 min-w-0 flex-col justify-between gap-2">
                      <h3 className="text-[13px] font-bold leading-6 text-black line-clamp-2">
                        {item.title}
                      </h3>

                      <p
                        dir="ltr"
                        className="text-right text-sm text-[#888888]"
                      >
                        {item.insertDate
                          ? new Date(item.insertDate).toLocaleDateString(
                              "fa-IR",
                            )
                          : "—"}
                      </p>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
