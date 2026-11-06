import SearchBar2 from "../../Components/StudentPanel/SearchBar2/SearchBar2";
import FilterButton from "../StudentPanel/FilterButton/FilterButton";
import QuantityButton from "../StudentPanel/FilterButton/QuantityButton";
// import { Eye, BookOpenText, CreditCard } from "lucide-react";
import useMyCourses from "../../hooks/Dashboard/useMyCourses";
import { useState } from "react";
const MyCourses = () => {
  const [rowsOfPage, setRowsOfPage] = useState(10);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const { data, isPending, isError } = useMyCourses(1, rowsOfPage, search);
  const courses = data?.listOfMyCourses ?? [];

  console.log("First Course:", courses[0]);
  console.log("Course Fields:", Object.keys(courses[0] ?? {}));

  return (
    <div>
      <div className="flex">
        <div className="pr-5">
          <SearchBar2
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="mr-auto">
          {" "}
          <FilterButton
            value={filter}
            onChange={setFilter}
            options={[
              { label: "همه دوره‌ها", value: "all" },
              { label: "پرداخت شده", value: "paid" },
              { label: "پرداخت نشده", value: "unpaid" },
            ]}
          />
        </div>
      </div>

      <div className="mt-7 overflow-x-auto rounded-2xl bg-[#ffffff] p-5">
        {courses.length > 0 && (
          <div className="grid min-w-210 grid-cols-6 font-bold items-center gap-13 border-b border-gray-200 pb-4">
            <span>نام دوره</span>
            <span>استاد</span>
            <span>وضعیت پرداخت</span>
            <span>قیمت (تومان)</span>
            <span>آخرین بروزرسانی</span>
            <span>عملیات</span>
          </div>
        )}

        {isPending ? (
          <p className="py-8 text-center">در حال دریافت دوره‌ها...</p>
        ) : isError ? (
          <p className="py-8 text-center text-red-500">خطا در دریافت دوره‌ها</p>
        ) : courses.length === 0 ? (
          <p className="py-8 text-center text-gray-500">
            هنوز در هیچ دوره‌ای ثبت‌نام نکرده‌اید.
          </p>
        ) : null}

        {courses.map((course) => (
          <div
            key={course.id}
            className="grid min-w-210 grid-cols-6 items-center gap-13 border-b border-gray-200 py-3"
          >
            <span>{course.courseTitle}</span>

            <span>{course.fullName}</span>

            <span
              className={`rounded-2xl p-2 text-center ${
                course.paymentStatus === "پرداخت شده"
                  ? "bg-[#cdfff5] text-[#008C78]"
                  : "bg-[#FFECEC] text-[#E7000B]"
              }`}
            >
              {course.paymentStatus}
            </span>

            <span>{course.cost?.toLocaleString("fa-IR")}</span>

            <span>
              {course.lastUpdate
                ? new Date(course.lastUpdate).toLocaleDateString("fa-IR")
                : "-"}
            </span>

            <span>عملیات</span>
          </div>
        ))}
      </div>

      {/* {courses.length > 0 && ()} */}
      <div className="flex">
        <div className="mr-auto mt-5">
          <QuantityButton
            rowsOfPage={rowsOfPage}
            setRowsOfPage={setRowsOfPage}
          />
        </div>
      </div>
    </div>
  );
};

export default MyCourses;
