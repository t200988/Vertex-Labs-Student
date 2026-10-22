// import React from 'react'

const Dashboard = () => {
  return (
    <div>
      <div className="w-full h-[110px] flex">
        <div className="w-[250px] bg-white rounded-3xl mr-23">
          <div className="flex items-center justify-start gap-3 mb-2">
            <h2 className="text-[17px] text-[#222222] mr-5 mt-3">
              دوره های من
            </h2>
            <span className="text-xl mt-3 ">↖</span>
          </div>
          <div className="text-[40px] mr-5 text-[#008C78] ">5</div>
        </div>
        <div className="w-[250px] bg-white rounded-3xl mr-9">
          <div className="flex items-center justify-start gap-3 mb-2">
            <h2 className="text-[17px] text-[#222222] mr-5 mt-3">
              دوره های پرداخت نشده
            </h2>
            <span className="text-xl mt-3 ">↖</span>
          </div>
          <div className="text-[40px] mr-5 text-[#008C78] ">12</div>
        </div>
        <div className="w-[317px] bg-white rounded-3xl mr-8">
          <div className="flex items-center justify-start gap-3 mb-2">
            <h2 className="text-[17px] text-[#222222] mr-5 mt-3">
              پروفایل تکمیل شده
            </h2>
            <span className="text-xl mt-3 ">↖</span>
            <div className="relative h-[100px] w-[100px] shrink-0">
              <svg viewBox="0 0 300 300" className="h-full w-full -rotate-90">
                <circle
                  cx="150"
                  cy="150"
                  r="135"
                  fill="none"
                  stroke="#008F7A"
                  strokeWidth="28"
                />
              </svg>

              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xl font-bold text-[#008F7A]">100%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full h-[350px] mt-7 flex">
        <div>
          <div className="rounded-[24px] bg-white p-6 w-100 h-105 mr-23">
            <div className="flex items-center justify-start gap-3 mb-2">
              <h2 className="text-[17px] text-[#222222] mb-8 ">
                دوره های رزرو شده
              </h2>
              <span className="text-xl mb-8">↖</span>
            </div>

            <div className="flex flex-col gap-3 mt-[-20px]">
              {[
                {
                  title: "دوره آموزش جامع HTML5",
                  status: "رزرو شده",
                  color: "text-[#009E89]",
                  image: "/images/course1.png",
                },
                {
                  title: "آموزش تبدیل گفتار به نوشتار با پایتون",
                  status: "در انتظار تایید",
                  color: "text-red-500",
                  image: "/images/course2.png",
                },
                {
                  title: "دوره اتصال React به PHP به همراه 3 پروژه عملی",
                  status: "در انتظار تایید",
                  color: "text-red-500",
                  image: "/images/course3.png",
                },
                {
                  title: "دوره آموزش تصویرسازی با هوش مصنوعی",
                  status: "رزرو شده",
                  color: "text-[#009E89]",
                  image: "/images/course4.png",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 rounded-[24px] border border-[#E8E8E8] p-3 h-[60px] w-87 "
                >
                  <img
                    src={item.image}
                    alt=""
                    className="w-[50px] h-[50px] shrink-0 rounded-[18px] object-cover"
                  />

                  <div className="flex flex-1 min-w-0 flex-col justify-center gap-3">
                    <h3 className="text-[13px] font-bold leading-6 text-[#222222]">
                      {item.title}
                    </h3>

                    <p className="text-[14px] text-[#333333]">
                      وضعیت:
                      <span className={`mr-2 ${item.color}`}>
                        {item.status}
                      </span>
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="mt-7 w-full text-center text-[#999999] hover:text-[#008C78]"
            >
              مشاهده همه
            </button>
          </div>
        </div>
        <div>
          <div className="rounded-[24px] bg-white p-6 w-100 h-105 mr-20">
            <div className="flex items-center justify-start gap-3 mb-2">
              <h2 className="text-[17px] text-[#222222] mb-[8px]">
                جدیدترین اخبار
              </h2>
              <span className="text-xl mb-[8px]">↖</span>
            </div>

            <div className="flex flex-col gap-3 mt-[11px]">
              {[
                {
                  title: "برنامه نویسی چیست؟ - همه چیزهایی که باید بدانید",
                  date: "1404/03/13",
                  image: "/images/news1.png",
                },
                {
                  title: "اسکریپت چیست و چه کاربردی در برنامه نویسی دارد؟",
                  date: "1404/03/13",
                  image: "/images/news2.png",
                },
                {
                  title: "پایتون + ماشین لرنینگ = یادگیری ماشین",
                  date: "1404/03/13",
                  image: "/images/news3.png",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 rounded-[24px] border border-[#E8E8E8] p-3 h-[60px] w-87"
                >
                  <img
                    src={item.image}
                    alt=""
                    className="w-[50px] h-[50px] shrink-0 rounded-[18px] object-cover"
                  />

                  <div className="flex flex-1 min-w-0 flex-col justify-between gap-3">
                    <h3 className="text-[12px] font-bold leading-6 text-[#222222] line-clamp-2">
                      {item.title}
                    </h3>

                    <p dir="ltr" className="text-right text-sm text-[#888888]">
                      {item.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
