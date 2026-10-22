const Loading = () => {
  return (
    <div
      dir="rtl"
      className="flex min-h-screen items-center justify-center bg-[#F2F2F2]"
    >
      <div className="flex flex-col items-center">
        {/* Loading Circle */}
        <div className="relative h-20 w-20">
          {/* حلقه بیرونی */}
          <div className="absolute inset-0 rounded-full border-4 border-[#D9F3EF]" />

          {/* حلقه متحرک */}
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-[#009E89] border-r-[#009E89]" />

          {/* دایره وسط */}
          <div className="absolute inset-3 flex items-center justify-center rounded-full bg-white shadow-md">
            <div className="h-3 w-3 animate-pulse rounded-full bg-[#009E89]" />
          </div>
        </div>

        {/* متن */}
        <p className="mt-5 text-sm font-bold text-[#006B85]">
          در حال بارگذاری...
        </p>

        {/* نقطه‌های متحرک */}
        <div className="mt-2 flex gap-1">
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#009E89]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#009E89] [animation-delay:150ms]" />
          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#009E89] [animation-delay:300ms]" />
        </div>
      </div>
    </div>
  );
};

export default Loading;
