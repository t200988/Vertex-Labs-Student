// import React from 'react'

const States = () => {
  return (
    <section className="w-full bg-[#008C78]">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-6 px-[clamp(12px,2vw,24px)] py-[clamp(16px,2.5vw,32px)] lg:grid-cols-4">
        <div className="flex items-center justify-center gap-3 text-white flex-row-reverse">
          <span className="text-[clamp(28px,4vw,48px)] font-bold">+97</span>
          <span className="text-base text-[clamp(14px,2vw,24px)]">
            استاید برتر
          </span>
        </div>
        <div className="flex items-center justify-center gap-3 text-white flex-row-reverse">
          <span className="text-[clamp(28px,4vw,48px)] font-bold">+250</span>
          <span className="text-base text-[clamp(14px,2vw,24px)]">
            دانشجو ها
          </span>
        </div>
        <div className="flex items-center justify-center gap-3 text-white flex-row-reverse">
          <span className="text-[clamp(28px,4vw,48px)] font-bold">+154</span>
          <span className="text-base text-[clamp(14px,2vw,24px)]">
            دوره های آموزشی
          </span>
        </div>
        <div className="flex items-center justify-center gap-3 text-white flex-row-reverse">
          <span className="text-[clamp(28px,4vw,48px)] font-bold">+15</span>
          <span className="text-base text-[clamp(14px,2vw,24px)]">
            اخبار و مقالات
          </span>
        </div>
      </div>
    </section>
  );
};

export default States;
