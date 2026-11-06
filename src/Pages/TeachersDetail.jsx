import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";

import useTeacherDetail from "../hooks/TeachersDetails/useTeacherDetail";

import Navbar from "../Components/Layout/Navbar";
import Footer from "../Components/Layout/Footer";
import AppButton from "../Components/Common/AppButton";
import CourseCards from "../Components/Landing/CourseCards";
import Loading from "../Components/auth/Loading";
import NotFound from "../Components/auth/NotFound";

import teacher4 from "../assets/Images/Rectangle 39.jpg";

const TeachersDetail = () => {
  const { id } = useParams();

  const { data: teacher, isPending, isError } = useTeacherDetail(id);

  const [search, setSearch] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const [rowsPerPage, setRowsPerPage] = useState(12);
  const [currentPage, setCurrentPage] = useState(1);

  const [isOpen, setIsOpen] = useState(false);
  const [canOpenOnHover, setCanOpenOnHover] = useState(true);

  // دوره‌های واقعی استاد از API
  const courses = teacher?.courses ?? [];

  // جست‌وجو در دوره‌ها
  const filteredCourses = courses.filter((course) =>
    (course.title ?? "")
      .toLowerCase()
      .includes(submittedSearch.trim().toLowerCase()),
  );

  // محاسبه تعداد صفحات
  const totalPages = Math.ceil(filteredCourses.length / rowsPerPage);

  // دوره‌های قابل نمایش در صفحه فعلی
  const startIndex = (currentPage - 1) * rowsPerPage;

  const currentCourses = filteredCourses.slice(
    startIndex,
    startIndex + rowsPerPage,
  );

  // جست‌وجو
  const handleSearch = () => {
    setSubmittedSearch(search.trim());
    setCurrentPage(1);
  };

  // تغییر تعداد نمایش
  const handleSelect = (count) => {
    setRowsPerPage(count);
    setCurrentPage(1);
    setIsOpen(false);
    setCanOpenOnHover(false);
  };

  if (isPending) {
    return <Loading />;
  }

  if (isError || !teacher) {
    return <NotFound />;
  }

  return (
    <div dir="rtl" className="min-h-screen">
      <Navbar />

      <div className="mx-auto max-w-350 px-[clamp(16px,4vw,50px)] py-10">
        {/* عنوان صفحه */}
        <div className="flex flex-col items-center gap-6">
          <nav className="text-smalSubtitle font-normal text-[#008C78]">
            <span className="mx-1">صفحه اصلی /</span>
            <span className="mx-1">اساتید /</span>
            <span className="mx-1">{teacher.fullName}</span>
          </nav>

          <h1 className="text-center text-[clamp(24px,3vw,32px)] font-bold text-black">
            {teacher.fullName}
          </h1>
        </div>

        {/* اطلاعات استاد و دوره‌ها */}
        <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-start">
          {/* کارت استاد */}
          <div className="mx-auto w-full max-w-70 shrink-0 rounded-2xl bg-white p-5 text-center lg:mx-0">
            <img
              className="mx-auto mt-1 h-[clamp(120px,14vw,160px)] w-[clamp(120px,14vw,160px)] rounded-full object-cover"
              src={teacher.pictureAddress || teacher4}
              alt={teacher.fullName || "تصویر استاد"}
            />

            <h2 className="mt-4 text-[15px] font-bold text-[#1E1E1E]">
              {teacher.fullName}
            </h2>

            {teacher.linkdinProfileLink && (
              <a
                href={teacher.linkdinProfileLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-[12px] text-[#008C78]"
              >
                پروفایل لینکدین
              </a>
            )}

            <div className="mt-5 flex justify-around">
              <div className="text-center">
                <h3 className="font-bold">{courses.length}</h3>
                <p className="text-gray-500">دوره‌ها</p>
              </div>

              <div className="text-center">
                <h3 className="font-bold">—</h3>
                <p className="text-gray-500">مقالات</p>
              </div>
            </div>
          </div>

          {/* بخش دوره‌ها */}
          <div className="min-w-0 flex-1">
            {/* جست‌وجو و تعداد نمایش */}
            <div className="flex w-full flex-col gap-3 rounded-[15px] bg-white p-4 shadow-sm sm:flex-row sm:items-center">
              {/* Search Input */}
              <div className="flex h-11 w-full min-w-0 bg-[#ffffff] items-center overflow-hidden rounded-[15px] border border-gray-300 sm:w-125 sm:flex-none">
                <Search className="mx-3 shrink-0 text-gray-400" size={22} />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSearch();
                  }}
                  type="text"
                  placeholder="نام دوره..."
                  className="min-w-0 flex-1 px-2 text-right text-gray-500 outline-none"
                  dir="rtl"
                />
              </div>

              {/* Display Count Dropdown */}
              <div
                className="relative shrink-0"
                onMouseEnter={() => {
                  if (canOpenOnHover) setIsOpen(true);
                }}
                onMouseLeave={() => {
                  setIsOpen(false);
                  setCanOpenOnHover(true);
                }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => {
                    setIsOpen((prev) => !prev);
                    setCanOpenOnHover(false);
                  }}
                  className="w-full rounded-xl border border-gray-300 bg-[#ffffff] px-5 py-3 text-sm text-[#848484] transition-colors hover:border-[#008C78]"
                >
                  {rowsPerPage} دوره
                </button>

                {isOpen && (
                  <div className="absolute right-0 top-full z-20 mt-1 w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md">
                    {[3, 5, 10].map((count) => (
                      <button
                        key={count}
                        type="button"
                        onClick={() => handleSelect(count)}
                        className={`block w-full px-3 py-3 text-center text-sm transition-colors hover:bg-gray-100 ${
                          rowsPerPage === count
                            ? "bg-[#EEFFFC] font-bold text-[#008C78]"
                            : "text-[#848484]"
                        }`}
                      >
                        {count} دوره
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Search Button */}
              <div className="mr-auto w-full sm:w-auto">
                <AppButton
                  onClick={handleSearch}
                  className="w-full bg-[#008C78] text-white"
                >
                  جستجو
                </AppButton>
              </div>
            </div>

            {/* کارت‌های دوره */}
            {currentCourses.length > 0 ? (
              <div
                key={currentPage}
                className="cards-animation mt-8 grid w-full grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
              >
                {currentCourses.map((course) => (
                  <Link
                    key={course.courseId}
                    to={`/coursedetails/${course.courseId}`}
                    className="block h-full"
                  >
                    <CourseCards course={course} />
                  </Link>
                ))}
              </div>
            ) : (
              <div className="mt-8 rounded-xl bg-white p-10 text-center text-gray-500">
                دوره‌ای پیدا نشد.
              </div>
            )}

            {/* صفحه‌بندی */}
            {totalPages > 1 && (
              <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(1, prev - 1))
                  }
                  disabled={currentPage === 1}
                  className="cursor-pointer rounded-[13px] border bg-[#EAEAEA] p-2 shadow-sm disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="صفحه قبلی"
                >
                  <ChevronRight size={20} />
                </button>

                {Array.from({ length: totalPages }, (_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setCurrentPage(index + 1)}
                    className={`cursor-pointer rounded-[13px] px-3 py-2 shadow-sm sm:px-4 ${
                      currentPage === index + 1
                        ? "bg-[#009E89] text-white"
                        : "bg-[#EAEAEA] text-gray-700"
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                  }
                  disabled={currentPage === totalPages}
                  className="cursor-pointer rounded-[13px] border bg-[#EAEAEA] p-2 shadow-sm disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="صفحه بعدی"
                >
                  <ChevronLeft size={20} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default TeachersDetail;
