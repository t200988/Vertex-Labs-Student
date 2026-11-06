// import React from 'react'
import { useQuery } from "@tanstack/react-query";
import { getStats } from "../../Api/States";

const StatesSkeleton = () => {
  return (
    <section className="w-full bg-[#008C78]">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-6 px-[clamp(12px,2vw,24px)] py-[clamp(16px,2.5vw,32px)] lg:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="flex items-center justify-center gap-3 text-white flex-row-reverse animate-pulse"
          >
            <div className="h-8 w-12 rounded-lg skeleton-shimmer-green" />

            <div className="flex flex-col gap-2">
              <div className="h-4 w-20 rounded-md skeleton-shimmer-green" />
              <div className="h-3 w-14 rounded-md skeleton-shimmer-green" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
const StatesError = ({ onRetry, isFetching }) => {
  return (
    <section className="w-full bg-[#008C78]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-3 px-4 py-8 text-center text-white">
        <p className="text-lg font-bold">دریافت آمار با مشکل مواجه شد!</p>

        <p className="text-sm text-white/80">
          لطفاً اتصال اینترنت خود را بررسی کنید.
        </p>
        <button
          onClick={onRetry}
          disabled={isFetching}
          className="mt-2 rounded-lg bg-white px-5 py-2 text-sm font-bold text-[#008C78] transition hover:bg-white/90 disabled:opacity-50"
        >
          {isFetching ? "در حال تلاش..." : "تلاش مجدد"}
        </button>
      </div>
    </section>
  );
};
const States = () => {
  const { data, isPending, isError, isFetching, refetch } = useQuery({
    queryKey: ["stats"],
    queryFn: getStats,
    staleTime: 60000,
  });
  if (isPending) {
    return <StatesSkeleton />;
  }
  if (isError) {
    return <StatesError onRetry={refetch} isFetching={isFetching} />;
  }

  return (
    <section className="w-full bg-[#008C78]">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-6 px-[clamp(12px,2vw,24px)] py-[clamp(16px,2.5vw,32px)] lg:grid-cols-4">
        <div className="flex  items-center justify-center gap-3 text-white flex-row-reverse">
          <span className="text-titr font-bold">{data.teacherCount}+</span>
          <span className="text-base text-title">استاید برتر</span>
        </div>
        <div className="flex  ml-5 items-center justify-center gap-3 text-white flex-row-reverse">
          <span className="text-titr font-bold">{data.studentCount}+</span>
          <span className="text-base text-title">دانشجو ها</span>
        </div>
        <div className="flex  items-center justify-center gap-3 text-white flex-row-reverse">
          <span className="text-titr font-bold">{data.courseCount}+</span>
          <span className="text-base text-title">دوره های آموزشی</span>
        </div>
        <div className="flex  items-center justify-center gap-3 text-white flex-row-reverse">
          <span className="text-titr font-bold">1+</span>
          <span className="text-base text-title">اخبار و مقالات</span>
        </div>
      </div>
    </section>
  );
};

export default States;
