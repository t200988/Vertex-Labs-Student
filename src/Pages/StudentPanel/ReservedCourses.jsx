import SearchBar2 from "../../Components/StudentPanel/SearchBar2/SearchBar2";
import { Eye, Trash2 } from "lucide-react";
import FilterButton from "../StudentPanel/FilterButton/FilterButton";
import QuantityButton from "../StudentPanel/FilterButton/QuantityButton";
import useMyCourseReservations from "../../hooks/Dashboard/useMyCourseReservations";
import { useState } from "react";
import useDeleteCourseReservation from "../../hooks/Dashboard/useDeleteCourseReservation";
import { Link } from "react-router-dom";
import { toast } from "sonner";

const ReservedCourses = () => {
  const [rowsOfPage, setRowsOfPage] = useState(10);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [reservationToDelete, setReservationToDelete] = useState(null);

  const { data, isPending, isError } = useMyCourseReservations();
  const reservations = Array.isArray(data) ? data : [];

  const { mutate: deleteReservation, isPending: isDeleting } =
    useDeleteCourseReservation();

  const handleDelete = (reservation) => {
    if (isDeleting) return;

    setReservationToDelete(reservation);
  };

  // جستجو و فیلتر
  const filteredReservations = reservations.filter((reservation) => {
    const matchesSearch =
      reservation.courseName?.toLowerCase().includes(search.toLowerCase()) ||
      reservation.teacher?.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" ||
      (filter === "paid" && reservation.accept) ||
      (filter === "unpaid" && !reservation.accept);

    return matchesSearch && matchesFilter;
  });

  // تعداد نمایش
  const visibleReservations = filteredReservations.slice(0, rowsOfPage);

  // ساختار مشترک ستون‌ها
  const gridColumns =
    "grid grid-cols-[2fr_1.5fr_1.4fr_1.3fr_1fr] items-center gap-3";

  return (
    <div className="w-full min-w-0">
      {/* Search and Filter */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="pr-5">
          <SearchBar2
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="sm:mr-auto">
          <FilterButton
            value={filter}
            onChange={setFilter}
            options={[
              { label: "همه دوره‌ها", value: "all" },
              { label: "تأیید شده", value: "paid" },
              { label: "در انتظار تأیید", value: "unpaid" },
            ]}
          />
        </div>
      </div>
      {/* Delete Confirmation */}
      {reservationToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div
            dir="rtl"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <h3 className="text-lg font-bold text-gray-800">حذف رزرو دوره</h3>

            <p className="mt-4 leading-7 text-gray-600">
              آیا مطمئن هستید که می‌خواهید رزرو دوره «
              {reservationToDelete.courseName}» را حذف کنید؟
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setReservationToDelete(null)}
                disabled={isDeleting}
                className="rounded-xl border border-gray-300 px-5 py-2 text-gray-600"
              >
                انصراف
              </button>

              <button
                type="button"
                onClick={() => {
                  deleteReservation(reservationToDelete.id, {
                    onSuccess: () => {
                      setReservationToDelete(null);
                      toast.success("رزرو با موفقیت حذف شد.");
                    },
                    onError: (error) => {
                      toast.error(
                        error.response?.data?.message || "خطا در حذف رزرو",
                      );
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
        <div className="min-w-[850px]">
          {/* Table Header */}
          <div
            className={`${gridColumns} border-b border-gray-200 px-3 pb-4 font-bold text-center`}
          >
            <span>نام دوره</span>
            <span>دانشجو</span>
            <span>وضعیت</span>
            <span>تاریخ رزرو</span>
            <span>عملیات</span>
          </div>

          {/* Loading */}
          {isPending && (
            <p className="py-8 text-center text-gray-500">
              در حال دریافت دوره‌ها...
            </p>
          )}

          {/* Error */}
          {isError && (
            <p className="py-8 text-center text-red-500">
              خطا در دریافت دوره‌ها
            </p>
          )}

          {/* Empty */}
          {!isPending && !isError && filteredReservations.length === 0 && (
            <p className="py-8 text-center text-gray-500">
              دوره‌ای با این مشخصات پیدا نشد.
            </p>
          )}

          {/* Rows */}
          {!isPending &&
            !isError &&
            visibleReservations.map((reservation) => (
              <div
                key={reservation.id}
                className={`${gridColumns} min-h-[65px] border-b border-gray-200 px-3 py-3 text-center text-sm`}
              >
                {/* Course Name */}
                <span
                  title={reservation.courseName}
                  className="line-clamp-2 min-w-0 break-words font-medium leading-6"
                >
                  {reservation.courseName}
                </span>

                {/* Teacher */}
                <span
                  title={reservation.teacher}
                  className="line-clamp-2 min-w-0 break-words leading-6"
                >
                  {reservation.teacher}
                </span>

                {/* Status */}
                <span
                  className={`mx-auto w-full max-w-[150px] rounded-xl px-2 py-3 text-xs ${
                    reservation.accept
                      ? "bg-[#cdfff5] text-[#008C78]"
                      : "bg-[#FFECEC] text-[#E7000B]"
                  }`}
                >
                  {reservation.accept ? "تأیید شده" : "در انتظار تأیید"}
                </span>

                {/* Date */}
                <span className="whitespace-nowrap text-xs">
                  {reservation.insertDate
                    ? new Date(reservation.insertDate).toLocaleDateString(
                        "fa-IR",
                      )
                    : "—"}
                </span>

                {/* Actions */}
                <div className="flex items-center justify-center gap-4">
                  <Link
                    to={`/coursedetails/${reservation.courseId}`}
                    title="مشاهده جزئیات دوره"
                  >
                    <Eye
                      className="text-[#008C78] transition hover:scale-110"
                      size={23}
                    />
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleDelete(reservation)}
                    disabled={isDeleting}
                    className="cursor-pointer disabled:opacity-50"
                    title="حذف رزرو"
                  >
                    <Trash2
                      className="text-[#008C78] transition hover:scale-110"
                      size={23}
                    />
                  </button>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Quantity */}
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

export default ReservedCourses;
