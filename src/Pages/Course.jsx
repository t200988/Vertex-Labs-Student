import Navbar from "../Components/Layout/Navbar";
import Footer from "../Components/Layout/Footer";
import {
  ChevronUp,
  Search,
  ChevronLeft,
  ChevronRight,
  Grid2X2,
  List,
} from "lucide-react";
import {
  DateField,
  Label,
  Checkbox,
  CheckboxGroup,
  Slider,
  Select,
} from "@heroui/react";
import { Calendar } from "@gravity-ui/icons";
import { useState } from "react";
import CourseCards from "../Components/Landing/CourseCards";
import AppButton from "../Components/Common/AppButton";
import useCourses from "../hooks/Courses/useCourses";
import { parseDate } from "@internationalized/date";

const normalizeDate = (date) => {
  if (!date) return "";

  const parts = date.split("-").map(Number);

  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return "";
  }

  const [year, month, day] = parts;

  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
};

// عنوان هر فیلتر
const FilterTitle = ({ title, filter, isOpen, toggleFilter }) => (
  <button
    type="button"
    onClick={() => toggleFilter(filter)}
    aria-expanded={isOpen}
    className="flex w-full items-center justify-between gap-3 text-right"
  >
    <span className="text-base font-semibold text-[#202020]">{title}</span>

    <ChevronUp
      size={20}
      className={`shrink-0 transition-transform duration-300 ${
        isOpen ? "" : "rotate-180"
      }`}
    />
  </button>
);

// کارت فیلتر
const FilterCard = ({
  title,
  filter,
  children,
  isOpen,
  toggleFilter,
  className = "",
}) => (
  <div
    className={`w-full rounded-xl bg-white p-[clamp(16px,2vw,24px)] shadow-sm ${className}`}
  >
    <FilterTitle
      title={title}
      filter={filter}
      isOpen={isOpen[filter]}
      toggleFilter={toggleFilter}
    />

    {isOpen[filter] && <div className="mt-4">{children}</div>}
  </div>
);

const Course = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("newest");
  const [rowsPerPage, setRowsPerPage] = useState(12);

  const [isOpen, setIsOpen] = useState({
    date: true,
    level: true,
    teachers: true,
    technologies: true,
    price: true,
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [selectedLevels, setSelectedLevels] = useState([]);
  const [selectedTeachers, setSelectedTeachers] = useState([]);
  const [selectedTechnologies, setSelectedTechnologies] = useState([]);
  const [priceRange, setPriceRange] = useState([20, 80]);

  const cardsPerPage = rowsPerPage;

  const { data, isLoading, isError } = useCourses(
    currentPage,
    cardsPerPage,
    searchQuery,
  );

  const allCourses = data?.courseFilterDtos ?? [];
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const courses = allCourses.filter((course) => {
    const matchesTeacher =
      selectedTeachers.length === 0 ||
      selectedTeachers.includes(course.teacherName);

    const matchesTechnology =
      selectedTechnologies.length === 0 ||
      selectedTechnologies.some((technology) =>
        course.technologyList?.toLowerCase().includes(technology.toLowerCase()),
      );

    const matchesLevel =
      selectedLevels.length === 0 || selectedLevels.includes(course.levelName);

    const searchableText = [
      course.title,
      course.miniDescribe,
      course.teacherName,
      course.technologyList,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    const matchesSearch =
      !normalizedQuery || searchableText.includes(normalizedQuery);

    const courseStart = course.startTime?.slice(0, 10) ?? "";
    const courseEnd = course.endTime?.slice(0, 10) ?? "";

    const start = normalizeDate(startDate);
    const end = normalizeDate(endDate);

    const matchesStartDate = !start || courseStart >= start;
    const matchesEndDate = !end || courseEnd <= end;

    return (
      matchesSearch &&
      matchesLevel &&
      matchesTeacher &&
      matchesTechnology &&
      matchesStartDate &&
      matchesEndDate
    );
  });

  const totalCards = normalizedQuery ? courses.length : (data?.totalCount ?? 0);

  const totalPages = Math.ceil(totalCards / cardsPerPage);

  const sortedCourses = [...courses].sort((a, b) => {
    if (sortBy === "newest") {
      return new Date(b.startTime || 0) - new Date(a.startTime || 0);
    }

    if (sortBy === "oldest") {
      return new Date(a.startTime || 0) - new Date(b.startTime || 0);
    }

    if (sortBy === "cheapest") {
      return (a.cost ?? 0) - (b.cost ?? 0);
    }

    if (sortBy === "expensive") {
      return (b.cost ?? 0) - (a.cost ?? 0);
    }

    return 0;
  });

  const toggleFilter = (filter) => {
    setIsOpen((prev) => ({
      ...prev,
      [filter]: !prev[filter],
    }));
  };

  return (
    <div className="relative min-h-screen bg-[#f3f3f3]">
      <Navbar />

      {/* عنوان صفحه */}
      <div className="mx-auto max-w-7xl px-4 py-10">
        <h1 className="text-center text-[clamp(24px,3vw,32px)] font-bold text-[#202020]">
          دوره های آموزشی
        </h1>
      </div>

      {/* جستجو و مرتب‌سازی */}
      <div className="mx-auto flex max-w-[1500px] flex-col gap-4 px-[clamp(16px,4vw,50px)] lg:flex-row-reverse lg:items-center">
        <div className="flex h-12 w-full items-center gap-3 rounded-xl bg-white px-4 shadow-sm lg:order-1 lg:max-w-[280px]">
          <Search size={20} className="shrink-0 text-gray-500" />

          <input
            type="text"
            dir="rtl"
            placeholder="جستجو ..."
            autoComplete="off"
            value={searchQuery}
            onChange={(event) => {
              setSearchQuery(event.target.value);
              setCurrentPage(1);
            }}
            className="min-w-0 flex-1 bg-transparent text-sm outline-none"
          />
        </div>

        <div
          dir="rtl"
          className="flex min-w-0 flex-1 flex-wrap items-center gap-3 rounded-2xl bg-white p-3 sm:p-4"
        >
          <h2 className="text-sm text-[#202020]">مرتب سازی بر اساس:</h2>

          <div className="rounded-xl border border-gray-300 bg-white w-[128px] ">
            <select
              aria-label="مرتب‌سازی دوره‌ها"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="h-10 rounded-xl bg-white px-3 text-sm text-[#848484] outline-none"
              dir="rtl"
            >
              <option value="newest">جدیدترین‌ها</option>
              <option value="oldest">قدیمی‌ترین‌ها</option>
              <option value="cheapest">ارزان‌ترین‌ها</option>
              <option value="expensive">گران‌ترین‌ها</option>
            </select>
          </div>

          <div className="rounded-xl border border-gray-300 bg-white">
            <select
              aria-label="تعداد دوره در هر صفحه"
              value={rowsPerPage}
              onChange={(event) => {
                setRowsPerPage(Number(event.target.value));
                setCurrentPage(1);
              }}
              className="h-10 rounded-xl bg-white px-3 text-sm text-[#848484] outline-none"
              dir="rtl"
            >
              <option value={5}>۵ دوره</option>
              <option value={12}>۱۲ دوره</option>
              <option value={24}>۲۴ دوره</option>
            </select>
          </div>

          <div className="mr-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setViewMode("list");
                setCurrentPage(1);
              }}
              aria-label="نمایش لیستی"
              className={`rounded-full border p-1 ${
                viewMode === "list"
                  ? "border-[#009E89] bg-[#009E89]"
                  : "border-gray-400 bg-white"
              }`}
            >
              <List
                className={
                  viewMode === "list" ? "text-white" : "text-[#848484]"
                }
                size={26}
              />
            </button>

            <button
              type="button"
              onClick={() => {
                setViewMode("grid");
                setCurrentPage(1);
              }}
              aria-label="نمایش شبکه‌ای"
              className={`rounded-full border p-1 ${
                viewMode === "grid"
                  ? "border-[#009E89] bg-[#009E89]"
                  : "border-gray-400 bg-white"
              }`}
            >
              <Grid2X2
                className={
                  viewMode === "grid" ? "text-white" : "text-[#848484]"
                }
                size={26}
              />
            </button>
          </div>
        </div>
      </div>

      {/* فیلترها و کارت‌ها */}
      <div className="mx-auto mt-8 flex max-w-[1500px] flex-col gap-8 px-[clamp(16px,4vw,50px)] lg:flex-row-reverse lg:items-start">
        {/* کارت‌های دوره */}
        <main className="min-w-0 flex-1">
          <div
            key={`${currentPage}-${viewMode}`}
            className={`cards-animation w-full min-w-0 gap-6 ${
              viewMode === "grid"
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                : "flex flex-col items-stretch"
            }`}
          >
            {isLoading && (
              <p className="col-span-full py-10 text-center">
                درحال دریافت دوره ها...
              </p>
            )}

            {isError && (
              <p className="col-span-full py-10 text-center text-red-500">
                دریافت دوره ها ناموفق بود
              </p>
            )}

            {!isLoading && !isError && courses.length === 0 && (
              <p className="col-span-full py-10 text-center text-gray-500">
                دوره‌ای با این عبارت پیدا نشد.
              </p>
            )}

            {!isLoading &&
              !isError &&
              sortedCourses.map((course) => (
                <CourseCards
                  key={course.courseId}
                  course={course}
                  viewMode={viewMode}
                />
              ))}
          </div>

          {/* صفحه‌بندی */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
              disabled={currentPage <= 1}
              aria-label="صفحه قبلی"
              className="rounded-[13px] border bg-[#EAEAEA] p-2 shadow-sm disabled:opacity-40"
            >
              <ChevronRight size={20} />
            </button>

            {Array.from({ length: totalPages }, (_, index) => (
              <button
                type="button"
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
              type="button"
              onClick={() =>
                setCurrentPage((page) => Math.min(totalPages, page + 1))
              }
              disabled={totalPages === 0 || currentPage >= totalPages}
              aria-label="صفحه بعدی"
              className="rounded-[13px] border bg-[#EAEAEA] p-2 shadow-sm disabled:opacity-40"
            >
              <ChevronLeft size={20} />
            </button>
          </div>
        </main>

        {/* فیلترها */}
        <aside className="flex w-full shrink-0 flex-col gap-5 lg:w-[clamp(240px,23vw,280px)]">
          <FilterCard
            title="تاریخ شروع برگزاری و پایان"
            filter="date"
            isOpen={isOpen}
            toggleFilter={toggleFilter}
          >
            <DateField
              className="w-full gap-3"
              name="start-date"
              value={startDate ? parseDate(startDate) : null}
              onChange={(value) => {
                setStartDate(value?.toString() ?? "");
                setCurrentPage(1);
              }}
            >
              <Label className="text-sm">شروع</Label>
              <DateField.Group className="w-full">
                <DateField.Input>
                  {(segment) => <DateField.Segment segment={segment} />}
                </DateField.Input>
                <DateField.Suffix>
                  <Calendar className="size-4 text-muted" />
                </DateField.Suffix>
              </DateField.Group>
            </DateField>

            <DateField
              className="mt-3 w-full gap-3"
              name="end-date"
              value={endDate ? parseDate(endDate) : null}
              onChange={(value) => {
                setEndDate(value?.toString() ?? "");
                setCurrentPage(1);
              }}
            >
              <Label className="text-sm">پایان</Label>
              <DateField.Group className="w-full">
                <DateField.Input>
                  {(segment) => <DateField.Segment segment={segment} />}
                </DateField.Input>
                <DateField.Suffix>
                  <Calendar className="size-4 text-muted" />
                </DateField.Suffix>
              </DateField.Group>
            </DateField>
          </FilterCard>

          {/* سطح دوره */}
          <FilterCard
            title="سطح دوره"
            filter="level"
            isOpen={isOpen}
            toggleFilter={toggleFilter}
          >
            <CheckboxGroup
              name="level"
              aria-label="سطح دوره"
              className="flex flex-col gap-3"
              value={selectedLevels}
              onChange={(levels) => {
                setSelectedLevels(levels);
                setCurrentPage(1);
              }}
            >
              <Checkbox value="Legend">
                <Checkbox.Content>
                  <Checkbox.Control className="size-5 shrink-0 rounded-sm border-2 border-gray-400">
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  حرفه‌ای
                </Checkbox.Content>
              </Checkbox>

              <Checkbox value="متوسط">
                <Checkbox.Content>
                  <Checkbox.Control className="size-5 shrink-0 rounded-sm border-2 border-gray-400">
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  متوسط
                </Checkbox.Content>
              </Checkbox>

              <Checkbox value="پروژه محور">
                <Checkbox.Content>
                  <Checkbox.Control className="size-5 shrink-0 rounded-sm border-2 border-gray-400">
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  پروژه محور
                </Checkbox.Content>
              </Checkbox>

              <Checkbox value="دشوار">
                <Checkbox.Content>
                  <Checkbox.Control className="size-5 shrink-0 rounded-sm border-2 border-gray-400">
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  دشوار
                </Checkbox.Content>
              </Checkbox>
            </CheckboxGroup>
          </FilterCard>

          {/* اساتید */}
          <FilterCard
            title="اساتید"
            filter="teachers"
            isOpen={isOpen}
            toggleFilter={toggleFilter}
          >
            <CheckboxGroup
              name="teachers"
              aria-label="اساتید"
              className="flex flex-col gap-3"
              value={selectedTeachers}
              onChange={(teachers) => {
                setSelectedTeachers(teachers);
                setCurrentPage(1);
              }}
            >
              <Checkbox value="محمدرضا ساداتی">
                <Checkbox.Content>
                  <Checkbox.Control className="size-5 shrink-0 rounded-sm border-2 border-gray-400">
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  محمدرضا ساداتی
                </Checkbox.Content>
              </Checkbox>

              <Checkbox value="استاد نیگرزاده">
                <Checkbox.Content>
                  <Checkbox.Control className="size-5 shrink-0 rounded-sm border-2 border-gray-400">
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  استاد نیگرزاده
                </Checkbox.Content>
              </Checkbox>
            </CheckboxGroup>
          </FilterCard>

          {/* تکنولوژی‌ها */}
          <FilterCard
            title="تکنولوژی‌ها"
            filter="technologies"
            isOpen={isOpen}
            toggleFilter={toggleFilter}
          >
            <CheckboxGroup
              name="technologies"
              aria-label="تکنولوژی‌ها"
              className="flex flex-col gap-3"
              value={selectedTechnologies}
              onChange={(technologies) => {
                setSelectedTechnologies(technologies);
                setCurrentPage(1);
              }}
            >
              <Checkbox value="Front-End">
                <Checkbox.Content>
                  <Checkbox.Control className="size-5 shrink-0 rounded-sm border-2 border-gray-400">
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  فرانت‌اند
                </Checkbox.Content>
              </Checkbox>

              <Checkbox value="Back-End">
                <Checkbox.Content>
                  <Checkbox.Control className="size-5 shrink-0 rounded-sm border-2 border-gray-400">
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  بک‌اند
                </Checkbox.Content>
              </Checkbox>

              <Checkbox value="UX UI">
                <Checkbox.Content>
                  <Checkbox.Control className="size-5 shrink-0 rounded-sm border-2 border-gray-400">
                    <Checkbox.Indicator />
                  </Checkbox.Control>
                  UX UI
                </Checkbox.Content>
              </Checkbox>
            </CheckboxGroup>
          </FilterCard>

          {/* رنج قیمت */}
          <FilterCard
            title="رنج قیمت (تومان)"
            filter="price"
            isOpen={isOpen}
            toggleFilter={toggleFilter}
          >
            <Slider
              value={priceRange}
              onChange={setPriceRange}
              minValue={0}
              maxValue={100}
              step={1}
              aria-label="بازه قیمت"
            >
              <Slider.Track>
                {({ state }) => (
                  <>
                    <Slider.Fill />
                    {state.values.map((value, index) => (
                      <Slider.Thumb key={index} index={index} />
                    ))}
                  </>
                )}
              </Slider.Track>
            </Slider>

            <div className="mt-4 flex items-center justify-between px-2 text-xl font-medium text-black">
              <span>{priceRange[1].toLocaleString("fa-IR")}</span>
              <span>{priceRange[0].toLocaleString("fa-IR")}</span>
            </div>
          </FilterCard>
        </aside>
      </div>

      <Footer />
    </div>
  );
};

export default Course;
