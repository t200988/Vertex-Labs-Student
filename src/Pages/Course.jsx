import Navbar from "../Components/Layout/Navbar";
import Footer from "../Components/Layout/Footer";
import AppButton from "../Components/Common/AppButton";
import { ChevronDown, Check } from "lucide-react";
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
} from "@heroui/react";
import { Calendar } from "@gravity-ui/icons";
import { useState } from "react";
import CourseCards from "../Components/Landing/CourseCards";
import useCourses from "../hooks/Courses/useCourses";
import { parseDate } from "@internationalized/date";
import { toast } from "sonner";
import BackToTop from "../Components/Common/BackToTop";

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
    <span className="text-base font-semibold text-black">{title}</span>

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

const CourseSkeleton = () => {
  return (
    <div className="flex h-110 min-h-90 w-full flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white opacity-60 shadow-sm blur-[0.5px]">
      {/* تصویر دوره */}
      <div className="h-55 w-full skeleton-shimmer" />

      <div className="relative z-10 -mt-8 flex flex-1 flex-col rounded-t-[28px] bg-white px-5 pb-4 pt-5">
        {/* عنوان */}
        <div className="mt-2 h-5 w-3/4 rounded-md skeleton-shimmer" />

        {/* توضیحات */}
        <div className="mt-4 space-y-3">
          <div className="h-3 w-full rounded-md skeleton-shimmer" />
          <div className="h-3 w-full rounded-md skeleton-shimmer" />
          <div className="h-3 w-2/3 rounded-md skeleton-shimmer" />
        </div>

        {/* مدرس و سطح دوره */}
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <div className="h-4 w-24 rounded-md skeleton-shimmer" />
          <div className="h-4 w-20 rounded-md skeleton-shimmer" />
        </div>

        {/* امتیاز و قیمت */}
        <div className="mt-5 flex items-end justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded-full skeleton-shimmer" />
            <div className="h-4 w-8 rounded-md skeleton-shimmer" />
            <div className="h-3 w-14 rounded-md skeleton-shimmer" />
          </div>

          <div className="flex flex-col items-end gap-2">
            <div className="h-3 w-10 rounded-md skeleton-shimmer" />
            <div className="h-5 w-28 rounded-md skeleton-shimmer" />
          </div>
        </div>
      </div>
    </div>
  );
};

const CoursesError = ({ onRetry, isFetching }) => {
  return (
    <section
      dir="rtl"
      className="col-span-full mt-5 flex w-full flex-col items-center gap-3 py-10 text-center"
    >
      <h3 className="text-lg font-bold text-red-500">
        دریافت دوره‌ها با مشکل مواجه شد!
      </h3>

      <p className="text-sm text-gray-500">
        لطفاً اتصال اینترنت خود را بررسی کنید.
      </p>

      <AppButton onClick={onRetry} disabled={isFetching}>
        {isFetching ? "در حال تلاش..." : "تلاش مجدد"}
      </AppButton>
    </section>
  );
};

const SortDropdown = ({ value, onChange, options, width = "w-32" }) => {
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = options.find((option) => option.value === value);

  return (
    <div
      className={`relative ${width} rounded-xl border border-gray-300 bg-white`}
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-10 w-full cursor-pointer items-center justify-between rounded-xl px-3 text-sm text-[#848484] transition-colors hover:bg-gray-50"
        aria-expanded={isOpen}
      >
        <span>{selectedOption?.label}</span>

        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      {isOpen && (
        <div className="absolute right-0 top-full z-50 mt-2 w-full overflow-hidden rounded-xl border border-gray-100 bg-white p-1.5 shadow-lg shadow-black/5 animate-in fade-in slide-in-from-top-1 duration-200">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
              className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-right text-sm transition-colors ${
                value === option.value
                  ? "bg-[#008F7A]/10 font-semibold text-[#008F7A]"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              }`}
            >
              {option.label}

              {value === option.value && (
                <Check size={15} className="text-[#008F7A]" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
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

  // تعداد دوره در هر صفحه
  const cardsPerPage = rowsPerPage;

  // دریافت دوره‌ها از API با صفحه‌بندی
  const { data, isLoading, isError, refetch, isFetching } = useCourses(
    currentPage,
    cardsPerPage,
    searchQuery,
  );

  const allCourses = data?.courseFilterDtos ?? [];
  const normalizedQuery = searchQuery.trim().toLowerCase();

  // فیلترهای دوره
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

  // تعداد کل دوره‌ها از API
  const totalCards = data?.totalCount ?? 0;

  // تعداد صفحات
  const totalPages = Math.ceil(totalCards / rowsPerPage);

  // مرتب‌سازی دوره‌های دریافت‌شده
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

  const resultsCount = courses.length;
  const toggleFilter = (filter) => {
    setIsOpen((prev) => ({
      ...prev,
      [filter]: !prev[filter],
    }));
  };

  // JSX فعلی صفحه از return به بعد

  return (
    <div className="relative min-h-screen">
      <Navbar />
      <nav className="text-smalSubtitle font-normal text-[#008C78] flex justify-center mt-15">
        {/* <Link to="/">صفحه اصلی</Link> */}
        <span className="mx-1">صفحه اصلی /</span>

        {/* <Link to="/courses">دوره‌ها</Link> */}
        <span className="mx-1">دوره های آموزشی</span>
      </nav>

      {/* عنوان صفحه */}
      <div className="mx-auto flex gap-1 justify-center max-w-7xl px-4 py-10">
        <h1 className="text-center text-[clamp(24px,3vw,32px)] font-bold text-black">
          دوره های آموزشی
        </h1>
        <h2 className="font-normal text-[#848484] text-subtitle mt-3">
          ({resultsCount} نتیجه)
        </h2>
      </div>

      {/* جستجو و مرتب‌سازی */}
      <div className="mx-auto flex max-w-375 flex-col gap-4 px-[clamp(16px,4vw,50px)] lg:flex-row-reverse lg:items-center">
        <div className="flex h-12 w-full items-center gap-3 rounded-xl bg-white px-4 shadow-sm lg:order-1 lg:max-w-70">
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
          <h2 className="text-sm text-black">مرتب سازی بر اساس:</h2>

          <SortDropdown
            value={sortBy}
            onChange={setSortBy}
            options={[
              { label: "جدیدترین‌ها", value: "newest" },
              { label: "قدیمی‌ترین‌ها", value: "oldest" },
              { label: "ارزان‌ترین‌ها", value: "cheapest" },
              { label: "گران‌ترین‌ها", value: "expensive" },
            ]}
          />

          <SortDropdown
            value={rowsPerPage}
            onChange={(value) => {
              setRowsPerPage(Number(value));
              setCurrentPage(1);
            }}
            width="w-28"
            options={[
              { label: "۵ دوره", value: 5 },
              { label: "۱۲ دوره", value: 12 },
              { label: "۲۴ دوره", value: 24 },
            ]}
          />

          <div className="mr-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setViewMode("list");
                setCurrentPage(1);
              }}
              aria-label="نمایش لیستی"
              className={`rounded-full cursor-pointer border p-1 ${
                viewMode === "list"
                  ? "border-[#009E89] bg-[#009E89]"
                  : "border-gray-400 bg-white"
              }`}
            >
              <List
                className={
                  viewMode === "list" ? "text-white" : "text-[#848484]"
                }
                size={28}
              />
            </button>

            <button
              type="button"
              onClick={() => {
                setViewMode("grid");
                setCurrentPage(1);
              }}
              aria-label="نمایش شبکه‌ای"
              className={`rounded-full cursor-pointer border p-1 ${
                viewMode === "grid"
                  ? "border-[#009E89] bg-[#009E89]"
                  : "border-gray-400 bg-white"
              }`}
            >
              <Grid2X2
                className={
                  viewMode === "grid" ? "text-white" : "text-[#848484]"
                }
                size={28}
              />
            </button>
          </div>
        </div>
      </div>

      {/* فیلترها و کارت‌ها */}
      <div className="mx-auto mt-8 flex max-w-375 flex-col gap-8 px-[clamp(16px,4vw,50px)] lg:flex-row-reverse lg:items-start">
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
            {isLoading &&
              Array.from({ length: rowsPerPage }, (_, index) => (
                <CourseSkeleton key={index} />
              ))}

            {isError && (
              <CoursesError onRetry={refetch} isFetching={isFetching} />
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
          {totalPages > 1 && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                disabled={currentPage <= 1}
                aria-label="صفحه قبلی"
                className="rounded-[13px] cursor-pointer border bg-[#EAEAEA] p-2 shadow-sm disabled:opacity-40"
              >
                <ChevronRight size={25} />
              </button>

              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  type="button"
                  key={index}
                  onClick={() => setCurrentPage(index + 1)}
                  className={`rounded-[13px] cursor-pointer px-3 py-2 h-11 w-11 shadow-sm sm:px-4 ${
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
                className="rounded-[13px] cursor-pointer border bg-[#EAEAEA] p-2 shadow-sm disabled:opacity-40"
              >
                <ChevronLeft size={25} />
              </button>
            </div>
          )}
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
                const newDate = value?.toString() ?? "";

                if (newDate && endDate && newDate > endDate) {
                  toast.error("تاریخ شروع نمی‌تواند بعد از تاریخ پایان باشد.");
                  return;
                }

                setStartDate(newDate);
                setCurrentPage(1);
              }}
            >
              <Label className="text-sm">شروع</Label>
              <DateField.Group className="flex h-11 w-full items-center rounded-xl border-1 border-gray-400 bg-white px-3 transition-all duration-200 hover:border-[#008F7A] focus-within:border-[#008F7A] focus-within:ring-2 focus-within:ring-[#008F7A]/10">
                <DateField.Input className="flex flex-1 items-center text-sm text-gray-700 outline-none">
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
                const newDate = value?.toString() ?? "";

                if (newDate && startDate && newDate < startDate) {
                  toast.error("تاریخ پایان نمی‌تواند قبل از تاریخ شروع باشد.");
                  return;
                }

                setEndDate(newDate);
                setCurrentPage(1);
              }}
            >
              <Label className="text-sm">پایان</Label>
              <DateField.Group className="flex h-11 w-full items-center rounded-xl border-1 border-gray-400 bg-white px-3 transition-all duration-200 hover:border-[#008F7A] focus-within:border-[#008F7A] focus-within:ring-2 focus-within:ring-[#008F7A]/10">
                <DateField.Input className="flex flex-1 items-center text-sm text-gray-700 outline-none">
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
            titleClassName="text-[#008C78]"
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
                  <Checkbox.Control className="size-5 shrink-0 rounded-md border-2 border-gray-300 bg-white transition-all duration-200 hover:border-[#008C78] data-[selected]:border-[#008C78] data-[selected]:bg-[#008C78]">
                    <Checkbox.Indicator className="text-white" />
                  </Checkbox.Control>
                  حرفه‌ای
                </Checkbox.Content>
              </Checkbox>

              <Checkbox value="متوسط">
                <Checkbox.Content>
                  <Checkbox.Control className="size-5 shrink-0 rounded-md border-2 border-gray-300 bg-white transition-all duration-200 hover:border-[#008C78] data-[selected]:border-[#008C78] data-[selected]:bg-[#008C78]">
                    <Checkbox.Indicator className="text-white" />
                  </Checkbox.Control>
                  متوسط
                </Checkbox.Content>
              </Checkbox>

              <Checkbox value="پروژه محور">
                <Checkbox.Content>
                  <Checkbox.Control className="size-5 shrink-0 rounded-md border-2 border-gray-300 bg-white transition-all duration-200 hover:border-[#008C78] data-[selected]:border-[#008C78] data-[selected]:bg-[#008C78]">
                    <Checkbox.Indicator className="text-white" />
                  </Checkbox.Control>
                  پروژه محور
                </Checkbox.Content>
              </Checkbox>

              <Checkbox value="دشوار">
                <Checkbox.Content>
                  <Checkbox.Control className="size-5 shrink-0 rounded-md border-2 border-gray-300 bg-white transition-all duration-200 hover:border-[#008C78] data-[selected]:border-[#008C78] data-[selected]:bg-[#008C78]">
                    <Checkbox.Indicator className="text-white" />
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
                  <Checkbox.Control className="size-5 shrink-0 rounded-md border-2 border-gray-300 bg-white transition-all duration-200 hover:border-[#008C78] data-[selected]:border-[#008C78] data-[selected]:bg-[#008C78]">
                    <Checkbox.Indicator className="text-white" />
                  </Checkbox.Control>
                  محمدرضا ساداتی
                </Checkbox.Content>
              </Checkbox>

              <Checkbox value="استاد بحرالعلوم">
                <Checkbox.Content>
                  <Checkbox.Control className="size-5 shrink-0 rounded-md border-2 border-gray-300 bg-white transition-all duration-200 hover:border-[#008C78] data-[selected]:border-[#008C78] data-[selected]:bg-[#008C78]">
                    <Checkbox.Indicator className="text-white" />
                  </Checkbox.Control>
                  محمد بحرالعلوم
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
                  <Checkbox.Control className="size-5 shrink-0 rounded-md border-2 border-gray-300 bg-white transition-all duration-200 hover:border-[#008C78] data-[selected]:border-[#008C78] data-[selected]:bg-[#008C78]">
                    <Checkbox.Indicator className="text-white" />
                  </Checkbox.Control>
                  فرانت اند
                </Checkbox.Content>
              </Checkbox>

              <Checkbox value="Back-End">
                <Checkbox.Content>
                  <Checkbox.Control className="size-5 shrink-0 rounded-md border-2 border-gray-300 bg-white transition-all duration-200 hover:border-[#008C78] data-[selected]:border-[#008C78] data-[selected]:bg-[#008C78]">
                    <Checkbox.Indicator className="text-white" />
                  </Checkbox.Control>
                  بک اند
                </Checkbox.Content>
              </Checkbox>

              <Checkbox value="UX UI">
                <Checkbox.Content>
                  <Checkbox.Control className="size-5 shrink-0 rounded-md border-2 border-gray-300 bg-white transition-all duration-200 hover:border-[#008C78] data-[selected]:border-[#008C78] data-[selected]:bg-[#008C78]">
                    <Checkbox.Indicator className="text-white" />
                  </Checkbox.Control>
                  UX\UI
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
      <BackToTop />
    </div>
  );
};

export default Course;
