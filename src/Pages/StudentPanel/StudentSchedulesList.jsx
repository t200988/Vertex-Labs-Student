
import { useState } from "react";

import SearchBar2 from "../../Components/StudentPanel/SearchBar2/SearchBar2";
import QuantityButton from "./FilterButton/QuantityButton";

import useStudentSchedules from "../../hooks/Dashboard/useStudentSchedules";
import useStudentCourses from "../../hooks/Dashboard/useStudentCourses";

const StudentSchedulesList = () => {
  const [rowsOfPage, setRowsOfPage] = useState(10);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const {
    data: schedules,
    isPending: schedulesPending,
    isError: schedulesError,
  } = useStudentSchedules();

  const {
    data: coursesData,
    isPending: coursesPending,
    isError: coursesError,
  } = useStudentCourses();

  // اطلاعات دوره‌ها و جلسات
  const courses = coursesData?.listOfMyCourses ?? [];
  const scheduleList = Array.isArray(schedules) ? schedules : [];

  // اتصال هر جلسه به نام دوره
  const schedulesWithCourse = scheduleList.map((schedule) => {
    const course = courses.find(
      (item) => item.courseGroupId === schedule.courseGroupId
    );

    return {
      ...schedule,
      courseTitle: course?.courseTitle ?? course?.course?.title ?? "نامشخص",
    };
  });

  // جست‌وجو و مرتب‌سازی
  const filteredSchedules = schedulesWithCourse
    .filter((item) => {
      const searchValue = search.trim().toLowerCase();

      return (
        item.courseTitle.toLowerCase().includes(searchValue) ||
        item.startDate.includes(searchValue) ||
        item.startTime.includes(searchValue)
      );
    })
    .sort((a, b) => {
      const dateA = new Date(a.startDate).getTime();
      const dateB = new Date(b.startDate).getTime();

      if (filter === "newest") return dateB - dateA;
      return dateA - dateB;
    });

  // تعداد ردیف‌های قابل نمایش
  const displayedSchedules = filteredSchedules.slice(0, rowsOfPage);

  return (
    <div dir="rtl">
      {/* Search and Filter */}
      <div className="flex items-center">
        <div className="pr-5">
          <SearchBar2
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Schedule Table */}
      <div className="mt-7 overflow-x-auto rounded-2xl bg-white p-5">
        <div className="grid min-w-[700px] grid-cols-4 items-center gap-6 border-b border-gray-200 pb-4 font-bold">
          <span>نام دوره</span>
          <span>تاریخ برگزاری</span>
          <span>ساعت شروع</span>
          <span>ساعت پایان</span>
        </div>

        {schedulesPending || coursesPending ? (
          <p className="py-5 text-center">
            در حال دریافت برنامه کلاسی...
          </p>
        ) : schedulesError || coursesError ? (
          <p className="py-5 text-center text-red-500">
            خطا در دریافت برنامه کلاسی.
          </p>
        ) : filteredSchedules.length === 0 ? (
          <p className="py-5 text-center text-gray-500">
            {search
              ? "جلسه‌ای با این عبارت پیدا نشد."
              : "برنامه کلاسی شما خالی است."}
          </p>
        ) : (
          displayedSchedules.map((item) => (
            <div
              key={item.id}
              className="grid min-w-[700px] grid-cols-4 items-center gap-6 border-b border-gray-200 py-4"
            >
              <span className="truncate">{item.courseTitle}</span>

              <span>
                {item.startDate
                  ? new Date(item.startDate).toLocaleDateString("fa-IR", {
                      timeZone: "Asia/Tehran",
                    })
                  : "—"}
              </span>

              <span dir="ltr" className="text-right">
                {item.startTime ?? "—"}
              </span>

              <span dir="ltr" className="text-right">
                {item.endTime ?? "—"}
              </span>
            </div>
          ))
        )}
      </div>

      {/* Quantity */}
      <div className="mt-5 flex">
        <div className="mr-auto">
          <QuantityButton
            rowsOfPage={rowsOfPage}
            setRowsOfPage={setRowsOfPage}
          />
        </div>
      </div>
    </div>
  );
};

export default StudentSchedulesList;
