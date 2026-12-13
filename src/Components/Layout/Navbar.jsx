import AppButton from "../Common/AppButton";
import SearchBar from "../Common/SearchBar";
import logo from "../../assets/Images/logo.png";
import ThemeToggle from "../Common/CircularThemeToggle";
import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import useProfileInfo from "../../hooks/Dashboard/useProfileInfo";
import pinki from "../../assets/Images/Dashboard/pinki.jpg";
import { toast } from "sonner";
import useSearchNews from "../../hooks/News/useSearchNews";
import useSearchCourses from "../../hooks/Courses/useSearchCourses";
import SearchResultsModal from "../Common/SearchResultsModal";
import CourseCards from "../Landing/CourseCards";
import NewsCard from "../News/NewsCard";
import news1 from "../../assets/Images/Rectangle 52.png";
import { Link } from "react-router-dom";

function Navbar({ variant = "light" }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { data } = useProfileInfo();

  const profileImage = data?.userPicture?.some(
    (photo) => photo.puctureAddress === data?.currentPictureAddress,
  )
    ? data.currentPictureAddress
    : pinki;

  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true",
  );

  const [showRegisterHint, setShowRegisterHint] = useState(false);

  const [search, setSearch] = useState("");
  const [searchType, setSearchType] = useState("news");
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const {
    data: searchResults = [],
    isLoading,
    isError,
  } = useSearchNews(searchType === "news" ? search : "");

  const {
    data: courseResults,
    isLoading: isCoursesLoading,
    isError: isCoursesError,
  } = useSearchCourses(searchType === "courses" ? search : "");
  const courses = courseResults?.courseFilterDtos ?? [];

  useEffect(() => {
    const checkLogin = () => {
      setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
    };

    window.addEventListener("auth-change", checkLogin);

    return () => {
      window.removeEventListener("auth-change", checkLogin);
    };
  }, []);
  useEffect(() => {
    if (location.pathname === "/" && !isLoggedIn) {
      setShowRegisterHint(true);
    } else {
      setShowRegisterHint(false);
    }
  }, [location.pathname, isLoggedIn]);

  return (
    <nav
      dir="rtl"
      className={`w-full dark:bg-[#111827]! ${
        variant === "mint" ? "bg-[#EEFFFC]" : "bg-[#F3F4F6]"
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-3 gap-y-3 px-[clamp(12px,2vw,24px)] pt-[clamp(12px,1.5vw,20px)] pb-[clamp(4px,0.6vw,8px)] lg:grid lg:grid-cols-[auto_auto_minmax(0,1fr)_auto] lg:items-center lg:justify-normal lg:gap-x-4">
        {/* Logo */}
        <div className="flex shrink-0 items-center gap-2">
          <img
            className="relative -top-1 h-auto w-[clamp(32px,4vw,56px)]"
            src={logo}
            alt="آکادمی بحر"
          />

          <div className="whitespace-nowrap text-title font-bold">
            آکادمی بحر
          </div>
        </div>

        {/* Menu */}
        <div className="hidden shrink-0 cursor-pointer items-center gap-[clamp(8px,1.2vw,18px)] min-[470px]:flex">
          <a
            onClick={() => navigate("/")}
            className={`whitespace-nowrap text-subtitle ${
              location.pathname === "/" ? "font-bold text-[#008C78]" : ""
            }`}
          >
            صفحه اصلی
          </a>

          <a
            onClick={() => navigate("/course")}
            className={`whitespace-nowrap text-subtitle ${
              location.pathname.startsWith("/course")
                ? "font-bold text-[#008C78]"
                : ""
            }`}
          >
            دوره‌ها
          </a>

          <a
            onClick={() => navigate("/news")}
            className={`whitespace-nowrap text-subtitle ${
              location.pathname.startsWith("/news")
                ? "font-bold text-[#008C78]"
                : ""
            }`}
          >
            اخبار
          </a>
                              <a
            onClick={() => navigate("/contactus")}
            className={`whitespace-nowrap text-subtitle ${
              location.pathname.startsWith("/contactus")
                ? "font-bold text-[#008C78]"
                : ""
            }`}
          >
            ارتباط با ما
          </a>
        </div>

        {/* Search */}
        <div
          dir="ltr"
          className="relative z-60 order-last w-full min-w-0 lg:order-none lg:w-full lg:min-w-0"
        >
          <SearchBar
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setIsSearchModalOpen(e.target.value.trim().length > 0);
            }}
            searchType={searchType}
            onSearchTypeChange={setSearchType}
          />
        </div>

                {/* Login / Profile */}
        <div className="flex shrink-0 items-center gap-3">
          <ThemeToggle />
          {isLoggedIn ? (
            <button
              type="button"
              onClick={() => navigate("/student")}
              aria-label="داشبورد کاربر"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#008C78] text-white transition hover:bg-[#007565]"
            >
              <img
                src={profileImage}
                alt="عکس پروفایل"
                className="h-full w-full rounded-full object-cover"
              />
            </button>
          ) : (
            <div className="relative">
              {showRegisterHint && (
                <div className="absolute top-full left-0 right-auto z-70 mt-3 w-[min(16rem,calc(100vw-2rem))] rounded-xl bg-white p-3 text-right shadow-xl ring-1 ring-gray-200 sm:left-auto sm:right-1/2 sm:w-64 sm:translate-x-1/2 sm:p-4 animate-register-hint">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="text-sm font-bold leading-6 text-[#008C78] sm:text-base">
                      🤨
                    </span>
                    <span className="font-bold text-[#008C78]">
                      هنوز ثبت نام نکردی؟
                    </span>
                  </div>

                  <p className="text-xs leading-6 text-gray-600 sm:text-sm">
                 برای استفاده از امکانات این سایت باید ثبت نام کنی !
                  </p>

                  <button
                    type="button"
                    onClick={() => setShowRegisterHint(false)}
                    className="absolute left-2 cursor-pointer top-2 text-gray-400 hover:text-gray-700"
                    aria-label="بستن پیام"
                  >
                    ✕
                  </button>

                  <div className="absolute -top-2 left-12 z-10 h-4 w-4 rotate-45 bg-white ring-1 ring-gray-200 sm:left-1/2 sm:-translate-x-1/2" />
                </div>
              )}

              <AppButton
                onClick={() => {
                  toast.info(
                    "برای ورود به حساب کاربری، اطلاعات خود را وارد کنید.",
                  );
                  navigate("/login");
                }}
                className="h-8 w-25 bg-[#008C78] text-sm text-white sm:h-11 sm:w-35 sm:text-heading"
              >
                ورود/ثبت نام
              </AppButton>
            </div>
          )}
        </div>
      </div>
      
      <SearchResultsModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        searchType={searchType}
      >
        {/* News Results */}
        {searchType === "news" && (
          <>
            {isLoading ? (
              <p className="py-10 text-center text-gray-500">
                در حال دریافت اخبار...
              </p>
            ) : isError ? (
              <p className="py-10 text-center text-red-500">
                دریافت اخبار با خطا مواجه شد.
              </p>
            ) : searchResults.length === 0 ? (
              <p className="py-10 text-center text-gray-500">خبری یافت نشد.</p>
            ) : (
              <div
                dir="ltr"
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {searchResults.map((news) => (
                  <Link
                    key={news.id}
                    to={`/newsdetail/${news.id}`}
                    className="block"
                    onClick={() => setIsSearchModalOpen(false)}
                  >
                    <NewsCard
                      newsId={news.id}
                      image={news1}
                      title={news.title}
                      subtitle={news.miniDescribe}
                      star={
                        news.newsRate?.avg != null
                          ? Number(news.newsRate.avg)
                              .toFixed(2)
                              .replace(/\.?0+$/, "")
                          : 0
                      }
                      date={
                        news.insertDate
                          ? new Date(news.insertDate).toLocaleDateString(
                              "fa-IR",
                            )
                          : "—"
                      }
                      eye={news.currentView ?? 0}
                      type={news.newsCatregoryName}
                    />
                  </Link>
                ))}
              </div>
            )}
          </>
        )}
        {searchType === "courses" && (
          <>
            {isCoursesLoading ? (
              <p className="py-8 text-center">در حال جستجوی دوره‌ها...</p>
            ) : isCoursesError ? (
              <p className="py-8 text-center text-red-500">
                دریافت دوره‌ها با خطا مواجه شد.
              </p>
            ) : courses.length > 0 ? (
              <div
                dir="rtl"
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {courses.map((course) => (
                  <CourseCards
                    key={course.courseId}
                    course={course}
                    onCourseClick={() => setIsSearchModalOpen(false)}
                  />
                ))}
              </div>
            ) : (
              <p className="py-8 text-center text-gray-500">
                دوره‌ای با این عنوان پیدا نشد.
              </p>
            )}
          </>
        )}{" "}
      </SearchResultsModal>
    </nav>
  );
}

export default Navbar;
