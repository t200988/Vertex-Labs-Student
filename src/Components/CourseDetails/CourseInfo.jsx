// import React from 'react'
import member from "../../assets/Images/Vector13.png";
import clock from "../../assets/Images/Vector14.png";
import table from "../../assets/Images/Vector15.png";
import AppButton from "../Common/AppButton";
import useReserveCourse from "../../hooks/Dashboard/useReserveCourse";
import useMyCourseReservations from "../../hooks/Dashboard/useMyCourseReservations";
import { toast } from "sonner";
const CourseInfo = ({
  title,
  discount,
  newPrice,
  oldPrice,
  startDate,
  startTime,
  finishTime,
  capacity,
  courseId,
}) => {
  const { mutate, isPending, status } = useReserveCourse();
  const { data: reservations = [] } = useMyCourseReservations();

  const alreadyReserved = reservations.some(
    (reservation) => String(reservation.courseId) === String(courseId),
  );

  console.log("Reserve status:", status);
  console.log("Reserve pending:", isPending);
  console.log("Reserve mutation pending:", isPending);
  const reserved = alreadyReserved;
  const handleReserve = () => {
    if (!courseId || isPending || reserved) return;

    mutate(courseId, {
      onSuccess: () => {
        toast.success("رزرو دوره با موفقیت انجام شد.");
      },
      onError: (error) => {
        toast.error(error?.response?.data?.message || "رزرو دوره ناموفق بود.");
      },
    });
  };
  return (
    <div
      dir="rtl"
      className="w-full rounded-2xl bg-white border border-gray-200 p-5 mt-10"
    >
      <div>
        <h1 className="text-[20px] flex justify-start">{title}</h1>
      </div>

      <div className="rounded-2xl mt-15 w-full justify-between space-y-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img src={table} />
            <h2 className="font-normal text-[#1E1E1E] text-subtitle">
              تاریخ شروع
            </h2>
          </div>
          <h2 className="font-normal text-[#848484] text-subtitle">
            {startDate}
          </h2>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img src={clock} />
            <h2 className="font-normal text-[#1E1E1E] text-subtitle">
              ساعت شروع
            </h2>{" "}
          </div>
          <h2 className="font-normal text-[#848484] text-subtitle">
            {startTime}
          </h2>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img src={clock} />
            <h2 className="font-normal text-[#1E1E1E] text-subtitle">
              ساعت پایان
            </h2>
          </div>
          <h2 className="font-normal text-[#848484] text-subtitle">
            {finishTime}
          </h2>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img src={member} />
            <h2 className="font-normal text-[#1E1E1E] text-subtitle">
              ظرفیت دوره
            </h2>
          </div>
          <h2 className="font-normal text-[#848484] text-subtitle">
            {capacity}
          </h2>
        </div>
        <div className="w-29 h-12 bg-red-400 rounded-3xl flex justify-center items-center">
          <h1 className="text-white text-subtitle">{discount} تخفیف</h1>
        </div>
        <div className="self-end text-left -mt-18">
          <h1 className="text-smalSubtitle font-normal text-[#1E1E1E] ml-22">
            قیمت
          </h1>
          <h1 className="font-bold text-[18px] text-[#008C78]">
            {newPrice} تومان
          </h1>
          <h1 className="font-normal text-smalSubtitle text-[#848484] line-through -mt-10">
            {oldPrice}
          </h1>
        </div>

        <AppButton
          onClick={handleReserve}
          disabled={isPending || reserved}
          className="w-full h-16 bg-[#24D0B7] text-white mt-5"
        >
          {isPending
            ? "در حال ثبت رزرو..."
            : reserved
              ? "دوره قبلاً رزرو شده"
              : "همین حالا رزرو کنید"}
        </AppButton>
      </div>
    </div>
  );
};

export default CourseInfo;
