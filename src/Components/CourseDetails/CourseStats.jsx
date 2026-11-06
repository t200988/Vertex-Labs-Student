// import React from "react";
import levele2 from "../../assets/Images/Vector17.png";
import member2 from "../../assets/Images/Vector13.png";
import time2 from "../../assets/Images/Vector14.png";
import now2 from "../../assets/Images/Vector16.png";
const CourseStats = ({ member, time, levele, now }) => {
  return (
    <div className="w-full">
      <div>
        <h1 className="font-bold text-[18px] mt-10 text-[#1E1E1E]">جزئیات</h1>
      </div>
      <div className="flex gap-3 w-full h-20 mt-10">
        <div className="flex flex-col gap-2 justify-center items-center w-full rounded-2xl bg-white">
          <h1 className="text-normal text-smalSubtitle items-center text-[#848484]">تعداد دانشجو</h1>
          <div className="flex gap-2 justify-center">
            <img src={member2} />
          <h1 className="text-normal text-subtitle text-[#1E1E1E]">{member} نفر</h1>
          </div>
        </div>

        <div className="flex flex-col gap-2 justify-center items-center w-full rounded-2xl bg-white">
          <h1 className="text-normal text-smalSubtitle items-center text-[#848484]">مدت زمان</h1>
          <div className="flex gap-2 justify-center">
          <img src={time2} />          
          <h1 className="text-normal text-subtitle text-[#1E1E1E]">{time} دقیقه</h1>
          </div>
        </div>

        <div className="flex flex-col gap-2 justify-center items-center w-full rounded-2xl bg-white">
          <h1 className="text-normal text-smalSubtitle items-center text-[#848484]">سطح دوره</h1>
          <div className="flex gap-2 justify-center">
          <img src={levele2} />   
          <h1 className="text-normal text-subtitle text-[#1E1E1E]">{levele}</h1>                   
          </div>
        </div>

        <div className="flex flex-col gap-2 justify-center items-center w-full rounded-2xl bg-white">
          <h1 className="text-normal text-smalSubtitle items-center text-[#848484]">وضعیت دوره</h1>
          <div className="flex gap-2 justify-center">
          <img src={now2} />   
          <h1 className="text-normal text-subtitle text-[#1E1E1E]">{now}</h1>                   
          </div>
        </div>

      </div>
    </div>
  );
};

export default CourseStats;
