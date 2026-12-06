import Course1 from "../../assets/Images/Rectangle 16.png";
import Vector8 from "../../assets/Images/Vector8.png";
import Vector11 from "../../assets/Images/Vector11.png";
import Vector12 from "../../assets/Images/Vector12.png";
import HeartButton from "../Common/HeartButton";
import { useNavigate } from "react-router-dom";

import { useMyFavoriteCourses } from "../../hooks/Dashboard/useMyFavoriteCourses";
import { useAddFavoriteCourse } from "../../hooks/Dashboard/useAddFavoriteCourse";
import { useDeleteFavoriteCourse } from "../../hooks/Dashboard/useDeleteFavoriteCourse";
import { Tooltip } from "@heroui/react";

const CourseCards = ({
  course,
  viewMode = "grid",
  onCourseClick,
  isSelected = false,
  onToggleCompare,
  isCompareLimitReached = false,
}) => {
  const courseId = course?.courseId;
  const isList = viewMode === "list";
  console.log("FULL COURSE:", course);
  console.log("Course Data:", course);
  const navigate = useNavigate();

  const handleCourseClick = () => {
    if (course?.courseId) {
      onCourseClick?.();
      navigate(`/coursedetails/${course.courseId}`);
    }
  };
  // const imageAddress = course?.tumbImageAddress || course?.imageAddress;

  // const imageSrc = course?.tumbImageAddress || course?.imageAddress || Course1;
  console.log("عکس دوره:", course?.tumbImageAddress, course?.imageAddress);

  const { data: favorites = [] } = useMyFavoriteCourses();
  console.log("Favorite Courses:", favorites);

  const addFavorite = useAddFavoriteCourse();
  const deleteFavorite = useDeleteFavoriteCourse();

  const favorite = favorites.find((item) => item.courseId === courseId);

  const isLiked = Boolean(favorite);

  const isPending = addFavorite.isPending || deleteFavorite.isPending;

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (isPending) return;

    if (favorite) {
      deleteFavorite.mutate(favorite.id);
    } else {
      addFavorite.mutate(courseId);
    }
  };
  return (
    <div
      dir="rtl"
      onClick={handleCourseClick}
      role="link"
      tabIndex={0}
      onKeyDown={(e) => {
        if (
          e.target === e.currentTarget &&
          (e.key === "Enter" || e.key === " ")
        ) {
          e.preventDefault();
          handleCourseClick();
        }
      }}
      className={`relative min-w-0 cursor-pointer overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg ${
        isList
          ? "flex w-full flex-col gap-5 p-3 sm:min-h-55 sm:flex-row sm:items-stretch"
          : "flex h-110 min-h-90 w-full flex-col p-0 hover:-translate-y-2"
      }`}
    >

      {/* Compare Checkbox */}
<div
  className="absolute left-4 top-4 z-20 rounded-lg bg-white px-3 py-2 shadow-md"
  onClick={(e) => e.stopPropagation()}
>
  <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-700">
    <input
      type="checkbox"
      checked={isSelected}
      disabled={!isSelected && isCompareLimitReached}
      onChange={onToggleCompare}
      onClick={(e) => e.stopPropagation()}
      className="h-4 w-4 cursor-pointer accent-[#008C78] disabled:cursor-not-allowed"
    />
    مقایسه
  </label>
</div>

      {/* Image */}
      <img
        src={Course1}
        // src={course?.imageAddress || Course1}
        alt={course?.title || "دوره آموزشی"}
        className={`shrink-0 object-cover ${
          isList
            ? "h-55 w-full rounded-xl sm:h-52.5 sm:w-52.5"
            : "h-55 w-100 rounded-none"
        }`}
      />

      {/* Heart Button */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="absolute right-4 top-4 z-10 cursor-pointer rounded-full bg-gray-400 p-5.5"
      >
        <HeartButton
          isLiked={isLiked}
          disabled={isPending}
          onClick={handleFavoriteClick}
        />{" "}
      </div>

      {/* Content */}
      <div
        className={`relative z-10 flex w-full min-w-0 flex-1 flex-col ${
          isList ? "" : "-mt-8 rounded-t-[28px] bg-white px-5 pb-4 pt-5"
        }`}
      >
        {/* Title */}
        <h3
          title={course?.title}
          className="mt-2 w-full truncate text-right text-[18px] font-bold text-[#1E1E1E]"
        >
          {course?.title || "بدون عنوان"}
        </h3>

        {/* Description */}
        <p className="mt-2 h-18 w-full shrink-0 overflow-hidden text-right text-[16px] leading-6 text-gray-600">
          <span className="line-clamp-3">
            {course?.miniDescribe || "توضیحی ثبت نشده است."}
          </span>
        </p>

        {/* Bottom Information */}
        <div className="mt-auto flex flex-col gap-4 pt-5">
          {/* Teacher & Level */}
          <div className="flex w-full min-w-0 items-center justify-between gap-2 text-sm text-gray-500">
            <span className="flex min-w-0 items-center gap-2">
              <img
                src={Vector12}
                alt=""
                className="h-4 w-4 shrink-0 object-contain"
              />
              <span className="min-w-0 truncate">
                {course?.teacherName || "مدرس مشخص نشده"}
              </span>
            </span>

            <span className="flex min-w-0 items-center gap-2">
              <img
                src={Vector11}
                alt=""
                className="h-4 w-4 shrink-0 object-contain"
              />
              <span className="min-w-0 truncate">
                {course?.levelName || "سطح نامشخص"}
              </span>
            </span>
          </div>

          {/* Rating & Price */}
          <div
            dir="ltr"
            className="flex w-full min-w-0 items-end justify-between gap-3"
          >
            <div className="flex min-w-0 items-center gap-1 text-sm text-gray-600">
              <img
                src={Vector8}
                alt=""
                className="h-4 w-4 shrink-0 object-contain"
              />

              <span>
                {course?.courseRate?.avg != null
                  ? Number(course.courseRate.avg).toFixed(1)
                  : "—"}
              </span>

              <span className="truncate text-xs text-gray-500">
                ({course?.courseRate?.count ?? 0} نظر)
              </span>
            </div>

            <div dir="rtl" className="min-w-0 text-right">
              <p className="text-xs text-gray-500">قیمت</p>

              <p className="mt-1 text-lg font-bold text-[#008C78] whitespace-nowrap">
                {Number(course?.cost ?? 0).toLocaleString("en-US")} تومان
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCards;
