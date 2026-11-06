import { useState } from "react";
import SearchBar2 from "../../Components/StudentPanel/SearchBar2/SearchBar2";
import { Eye, Trash2 } from "lucide-react";
import FilterButton from "../StudentPanel/FilterButton/FilterButton";
import QuantityButton from "../StudentPanel/FilterButton/QuantityButton";
import { useMyFavoriteCourses } from "../../hooks/Dashboard/useMyFavoriteCourses";
import { useDeleteFavoriteCourse } from "../../hooks/Dashboard/useDeleteFavoriteCourse";
import { Link } from "react-router-dom";

const MyFavoraitCourses = () => {
  const {
    data: favoritesData,
    isPending: isFavoritesPending,
    isError,
  } = useMyFavoriteCourses();

  const { mutate: deleteFavorite, isPending: isDeleting } =
    useDeleteFavoriteCourse();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [rowsOfPage, setRowsOfPage] = useState(10);
  const [favoriteToDelete, setFavoriteToDelete] = useState(null);

  const favorites = Array.isArray(favoritesData)
    ? favoritesData
    : (favoritesData?.myFavoriteCourses ?? []);

  // سرچ و فیلتر
  const filteredFavorites = favorites
    .filter((item) => {
      const course = item.course ?? item;

      const title = course.title ?? course.courseName ?? "";
      const description = course.miniDescribe ?? course.describe ?? "";

      return `${title} ${description}`
        .toLowerCase()
        .includes(search.trim().toLowerCase());
    })
    .sort((a, b) => {
      const courseA = a.course ?? a;
      const courseB = b.course ?? b;

      const dateA = new Date(
        courseA.lastUpdate ?? courseA.updateDate ?? a.lastUpdate ?? 0,
      ).getTime();

      const dateB = new Date(
        courseB.lastUpdate ?? courseB.updateDate ?? b.lastUpdate ?? 0,
      ).getTime();

      if (filter === "newest") return dateB - dateA;
      if (filter === "oldest") return dateA - dateB;

      return 0;
    });

  const displayedFavorites = filteredFavorites.slice(0, rowsOfPage);

  const handleDelete = (favorite) => {
    if (isDeleting) return;
    setFavoriteToDelete(favorite);
  };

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

        <div className="mr-auto">
          <FilterButton
            value={filter}
            onChange={setFilter}
            options={[
              { value: "all", label: "همه" },
              { value: "newest", label: "جدیدترین" },
              { value: "oldest", label: "قدیمی‌ترین" },
            ]}
          />
        </div>
      </div>

      {/* Delete Confirmation */}
      {favoriteToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div
            dir="rtl"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <h3 className="text-lg font-bold text-gray-800">
              حذف دوره از علاقه‌مندی‌ها
            </h3>

            <p className="mt-4 leading-7 text-gray-600">
              آیا مطمئن هستید که می‌خواهید دوره «
              {favoriteToDelete.course?.title ??
                favoriteToDelete.course?.courseName ??
                favoriteToDelete.title ??
                favoriteToDelete.courseName ??
                "بدون عنوان"}
              » را حذف کنید؟
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setFavoriteToDelete(null)}
                disabled={isDeleting}
                className="rounded-xl border border-gray-300 px-5 py-2 text-gray-600"
              >
                انصراف
              </button>

              <button
                type="button"
                onClick={() => {
                  deleteFavorite(favoriteToDelete.id, {
                    onSuccess: (response) => {
                      if (response.success) {
                        setFavoriteToDelete(null);
                      }
                    },
                  });
                }}
                disabled={isDeleting}
                className="rounded-xl bg-red-600 px-5 py-2 text-white disabled:opacity-50"
              >
                {isDeleting ? "در حال حذف..." : "بله، حذف شود"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="mt-7 overflow-x-auto rounded-2xl bg-[#ffffff] p-5">
        <div className="grid min-w-210 grid-cols-5 items-center gap-6 border-b border-gray-200 pb-4 font-bold">
          <span>نام دوره</span>
          <span>توضیحات</span>
          <span>حالت برگزاری</span>
          <span>آخرین بروزرسانی</span>
          <span>عملیات</span>
        </div>

        {isFavoritesPending ? (
          <p className="py-5 text-center">در حال دریافت اطلاعات...</p>
        ) : isError ? (
          <p className="py-5 text-center text-red-500">
            دریافت علاقه‌مندی‌ها ناموفق بود.
          </p>
        ) : filteredFavorites.length === 0 ? (
          <p className="py-5 text-center text-gray-500">
            {search
              ? "دوره‌ای با این عبارت پیدا نشد."
              : "هنوز دوره‌ای به علاقه‌مندی‌ها اضافه نکرده‌اید."}
          </p>
        ) : (
          displayedFavorites.map((item) => {
            const courseDetails = item.course ?? item;
            console.log({
              favoriteId: item.id,
              courseId: item.courseId,
              title: courseDetails.title,
            });

            return (
              <div
                key={item.id}
                className="grid min-w-210 grid-cols-5 items-center gap-6 border-b border-gray-200 py-3"
              >
                {/* Course Name */}
                <span className="truncate">
                  {courseDetails.title ??
                    courseDetails.courseName ??
                    "بدون عنوان"}
                </span>

                {/* Description */}
                <span className="truncate">
                  {courseDetails.miniDescribe ?? courseDetails.describe ?? "—"}
                </span>

                {/* Course Type */}
                <span>
                  {courseDetails.courseTypeName ??
                    courseDetails.courseType ??
                    "نامشخص"}
                </span>

                {/* Last Update */}
                <span>
                  {(courseDetails.lastUpdate ?? courseDetails.updateDate)
                    ? new Date(
                        courseDetails.lastUpdate ?? courseDetails.updateDate,
                      ).toLocaleDateString("fa-IR")
                    : "—"}
                </span>

                {/* Actions */}
                <div className="flex items-center gap-3">
                  <Link
                    to={`/coursedetails/${item.courseId ?? courseDetails.id}`}
                    title="مشاهده جزئیات دوره"
                  >
                    <Eye color="#008C78" size={26} />
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleDelete(item)}
                    disabled={isDeleting}
                    className="cursor-pointer disabled:opacity-50"
                    title="حذف از علاقه‌مندی‌ها"
                  >
                    <Trash2 color="#008C78" size={26} />
                  </button>
                </div>
              </div>
            );
          })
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

export default MyFavoraitCourses;
