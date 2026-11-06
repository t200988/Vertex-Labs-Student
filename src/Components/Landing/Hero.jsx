// import React from 'react'
import AppButton from "../Common/AppButton";
import hero from "../../assets/Images/hero.png";
import { ArrowUpLeftIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
const Hero = () => {
    const navigate = useNavigate();
  return (
    <section className="w-full bg-[#EEFFFC]">
      <div className="mx-auto flex max-w-7xl flex-col-reverse items-center gap-8 px-4 py-8 md:flex-row md:gap-6 md:px-6 md:py-1">
        <div className="w-full text-right md:w-1/2">
          <h1 className="text-heading font-bold leading-[1.6]">
            یادگیری برنامه‌نویسی با اساتید مجرب ،{" "}
            <span className="text-[#008C78]">مسیر موفقیت</span> شما را هموار
            می‌کند
          </h1>
          <p className="mt-5 max-w-140 text-subtitle font-normal leading-[clamp(24px,2.5vw,32px)] text-gray-500">
            در دوره‌های تخصصی ما، با اساتید حرفه‌ای و با تجربه یادگیری
            برنامه‌نویسی را آغاز کنید. از مفاهیم پایه تا مهارت‌های پیشرفته، شما
            را به سطحی می‌رسانیم که آماده ورود به دنیای حرفه‌ای فناوری باشید. با
            روش‌های مدرن و کارآمد، به سرعت رشد کنید!
          </p>

          <AppButton onClick={() => navigate("/course")} className="mt-5 w-full h-11 items-center justify-center text-subtitle bg-[#005B77] text-white md:w-auto">
            به جمع حرفه ای ها بپیوندید{" "}
            <ArrowUpLeftIcon size={50} strokeWidth={4} className="h-5! w-5! font-bold" />
          </AppButton>
        </div>

        <img
          src={hero}
          className="h-auto w-full max-w-125 object-contain md:w-1/2"
        />
      </div>
    </section>
  );
};

export default Hero;
