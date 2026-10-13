// import React from 'react'
import AppButton from "../Common/AppButton";
import Group91 from "../../../assets/Images/Group 91.png";
const Exprience = () => {
  return (
    <section className="w-full bg-white mt-40">
      <div className="mx-auto flex max-w-7xl flex-col-reverse items-center gap-8 px-4 py-8 md:flex-row md:gap-6 md:px-6 md:py-1">
        <div className="w-full md:1/2 text-right">
          <h1 className="text-[clamp(20px,3vw,36px)] font-bold leading-[1.6]">
            تجربه‌ات رو آموزش بده، تأثیر بذار و با ما ،{" "}
            <span className="text-[#008C78]">مسیر حرفه‌ای تازه‌ای</span> رو شروع
            کن
          </h1>
          <p className="mt-5 max-w-140 text-[clamp(13px,1.3vw,16px)] leading-[clamp(24px,2.5vw,32px)] text-gray-500">
            اگه برنامه‌نویسی بلدی و دوست داری دانشت رو به دیگران منتقل کنی،
            اینجا جاییه که می‌تونی هم آموزش بدی، هم تاثیرگذار باشی و هم درآمد
            داشته باشی. به جمع مدرسین ما بپیوند و بخشی از آینده‌ی برنامه‌نویسان
            تازه‌کار باش.
          </p>
          <AppButton className="mt-5 w-full bg-[#005B77] text-white md:w-auto">
            {" "}
            به جمع اساتید بپیوندید{" "}
          </AppButton>
        </div>

        <img src={Group91} className="h-auto w-full max-w-125 object-contain" />
      </div>
    </section>
  );
};

export default Exprience;
