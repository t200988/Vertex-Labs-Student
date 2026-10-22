import Navbar from "../Components/Layout/Navbar";
import Footer from "../Components/Layout/Footer";
import AppButton from "../Components/Common/AppButton";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import CourseCards from "../Components/Landing/CourseCards";
import { useState } from "react";
import teacher4 from "../assets/Images/Rectangle 39.png";
import { useEffect } from "react";

const TeachersDetail = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const cardsPerPage = screenWidth < 640 ? 4 : screenWidth < 1024 ? 8 : 12;

  const totalCards = 36;
  const totalPages = Math.ceil(totalCards / cardsPerPage);
  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(1);
    }
  }, [currentPage, totalPages]);

  const indexOfLastCard = currentPage * cardsPerPage;
  const indexOfFirstCard = indexOfLastCard - cardsPerPage;

  const cards = Array.from({ length: totalCards });
  const currentCards = cards.slice(indexOfFirstCard, indexOfLastCard);

  return (
    <div className="bg-[#f3f3f3] min-h-screen">
      <Navbar />

      <div className="mx-auto max-w-[1400px] px-[clamp(16px,4vw,50px)] py-10">
        {/* عنوان صفحه */}
        <div className="flex flex-col items-center gap-6">
          <nav className="text-smalSubtitle font-normal text-[#008C78]">
            <span className="mx-1">صفحه اصلی /</span>
            <span className="mx-1">اساتید</span>
          </nav>

          <h1 className="text-[clamp(24px,3vw,32px)] font-bold text-center text-[#202020]">
            مهندس نیگرزاده
          </h1>
        </div>

        {/* اطلاعات استاد و دوره‌ها */}
        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-start">
          {/* کارت استاد */}
          <div className="mx-auto w-full max-w-[280px] shrink-0 rounded-2xl bg-white p-5 text-center lg:mx-0">
            <img
              className="mx-auto mt-1 h-[clamp(120px,14vw,160px)] w-[clamp(120px,14vw,160px)] rounded-full object-cover"
              src={teacher4}
              alt="استاد برنامه‌نویسی"
            />

            <h2 className="mt-4 text-[15px] font-bold text-[#202020]">
              مهندس نیگرزاده
            </h2>

            <a href="#" className="mt-2 block text-[12px] text-[#008c62]">
              پروفایل لینکدین
            </a>

            <div className="mt-5 flex justify-around">
              <div className="text-center">
                <h3>8</h3>
                <p className="text-gray-500">دوره‌ها</p>
              </div>

              <div className="text-center">
                <h3>0</h3>
                <p className="text-gray-500">مقالات</p>
              </div>
            </div>
          </div>

          {/* بخش دوره‌ها */}
          <div className="min-w-0 flex-1">
            {/* جستجو */}
            <div
              dir="rtl"
              className="flex w-full flex-col gap-3 rounded-[15px] bg-white p-4 shadow-sm sm:flex-row sm:items-center"
            >
              <div
                dir="ltr"
                className="flex h-11 min-w-0 w-full items-center overflow-hidden rounded-[15px] border border-gray-300 sm:flex-1"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center">
                  <Search className="text-gray-400" size={22} />
                </div>

                <input
                  type="text"
                  placeholder="نام دوره..."
                  className="min-w-0 flex-1 px-2 text-right text-gray-500 outline-none"
                  dir="rtl"
                />
              </div>

              <div className="w-full sm:w-auto">
                <AppButton className="w-full bg-white text-[#848484] border border-gray-300">
                  تعداد نمایش
                </AppButton>
              </div>

              <div className="w-full sm:w-auto">
                <AppButton className="w-full bg-[#008C78] text-white">
                  جستجو
                </AppButton>
              </div>
            </div>

            {/* کارت‌های دوره */}
            <div
              key={currentPage}
              className="mt-8 grid w-full grid-cols-1 gap-6 transition-opacity duration-300 cards-animation sm:grid-cols-2 xl:grid-cols-3"
            >
              {currentCards.map((_, index) => (
                <CourseCards key={index} />
              ))}
            </div>

            {/* صفحه‌بندی */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
              <button
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="rounded-[13px] border bg-[#EAEAEA] p-2 shadow-sm disabled:opacity-40 "
                aria-label="صفحه قبلی"
              >
                <ChevronRight size={20} />
              </button>

              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPage(index + 1)}
                  className={`rounded-[13px] px-3 py-2 shadow-sm sm:px-4 ${
                    currentPage === index + 1
                      ? "bg-[#009E89] text-white"
                      : "bg-[#EAEAEA] text-gray-700"
                  }`}
                >
                  {index + 1}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="rounded-[13px] border bg-[#EAEAEA] p-2 shadow-sm disabled:opacity-40 "
                aria-label="صفحه بعدی"
              >
                <ChevronLeft size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default TeachersDetail;
