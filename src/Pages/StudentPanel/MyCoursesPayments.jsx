// import React from 'react'
import SearchBar2 from "../../Components/StudentPanel/SearchBar2/SearchBar2";
// import { BookOpenText } from "lucide-react";
import FilterButton from "../StudentPanel/FilterButton/FilterButton";
import QuantityButton from "../StudentPanel/FilterButton/QuantityButton";

import { useStudentPayments } from "../../hooks/Dashboard/useStudentPayments";
const MyCoursesPayments = () => {
  const { data: payments = [], isPending, isError } = useStudentPayments();

  console.log("Student Payments:", payments);
  return (
    <div>
      <div className="flex">
        <div className="pr-5">
          <SearchBar2 />
        </div>
        <div className="mr-auto">
          {" "}
          <FilterButton className="" />
        </div>
      </div>

      <div className="mt-7 overflow-x-auto rounded-2xl bg-[#ffffff] p-5">
        {payments.length > 0 && (
          <div className="grid min-w-210 grid-cols-6 font-bold items-center gap-13 border-b border-gray-200 pb-4">
            <span>گروه دوره</span>
            <span>تاریخ پرداخت</span>
            <span>تاریخ وارد شده</span>
            <span>وضعیت پرداخت</span>
            <span>پرداختی (تومان)</span>
            <span>عملیات</span>
          </div>
        )}

        {isPending ? (
          <p className="py-8 text-center">در حال دریافت پرداخت‌ها...</p>
        ) : isError ? (
          <p className="py-8 text-center text-red-500">
            خطا در دریافت پرداخت‌ها
          </p>
        ) : payments.length === 0 ? (
          <p className="py-8 text-center text-gray-500">
            هنوز پرداختی ثبت نشده است.
          </p>
        ) : (
          payments.map((payment, index) => (
            <div
              key={payment.id ?? index}
              className="grid min-w-210 grid-cols-6 items-center gap-13 border-b border-gray-200 py-3"
            >
              <span>{JSON.stringify(payment)}</span>
            </div>
          ))
        )}

        {/* <div className="grid min-w-210 grid-cols-6 items-center gap-13 border-b border-gray-200  py-3">
          <span>گروه الف</span>
          <span>1404/05/20</span>
          <span>1404/05/20</span>
          <span className="text-[#008C78] bg-[#cdfff5] p-2 rounded-2xl text-center">
            تایید شده
          </span>
          <span>200,000</span>
          <span className="flex gap-3">
            <BookOpenText fill="#008C78" color="white" size={28} />
          </span>
        </div> */}
      </div>
      <div className="flex">
        <div className="mr-auto mt-5">
          {" "}
          <QuantityButton />
        </div>
      </div>
    </div>
  );
};

export default MyCoursesPayments;
