import Navbar from "../Components/Layout/Navbar";
import Footer from "../Components/Layout/Footer";
import wiscript from "../assets/Images/NewsDetail/Rectangle 51.png";
import InstructorCard from "../Components/Common/InstructorCard";
import profile from "../assets/Images/Rectangle 39.png";
import CourseRating from "../Components/Common/CourseRating";
import NewsCards from "../Components/Landing/NewsCards";
import { useState } from "react";
import NewsDetailsInfo from "../Components/NewsDetail/NewsDetailsInfo";
import Comments from "../Components/NewsDetail/NewsComment/initialComments";
import { useParams } from "react-router-dom";
import useNewsDetail from "../hooks/NewsDetail/useNewsDetail";

const NewsDetail = () => {
  const [activeTab, setActiveTab] = useState("details");

  const { id } = useParams();

  const { data, isLoading, isError } = useNewsDetail(id);
  console.log("News ID:", id);
  console.log("Loading:", isLoading, "Error:", isError);
  console.log("News detail:", data);
  if (isLoading) {
    return <p>در حال دریافت خبر...</p>;
  }

  if (isError || !data?.detailsNewsDto) {
    return <p>خطا در دریافت اطلاعات خبر!</p>;
  }

  const latestNews = [
    {
      title: "برنامه نویسی چیست؟ - همه چیزهایی که باید بدانید + کاربردها",
      author: "ادوارد جانسون",
      date: "1404/03/18",
      image: wiscript,
    },
    {
      title: "پایتون + ماینکرافت = یادگیری برنامه نویسی با بازی!",
      author: "محسن جعفری",
      date: "1404/03/13",
      image: wiscript,
    },
    {
      title: "اسکریپت چیست و چه کاربردی در برنامه‌نویسی دارد؟",
      author: "طاهر بیتون",
      date: "1404/03/17",
      image: wiscript,
    },
    {
      title: "برنامه نویسی چیست؟ - همه چیزهایی که باید بدانید",
      author: "ادوارد جانسون",
      date: "1404/03/18",
      image: wiscript,
    },
    {
      title: "پایتون و یادگیری برنامه نویسی با بازی",
      author: "محسن جعفری",
      date: "1404/03/13",
      image: wiscript,
    },
    {
      title: "اسکریپت چیست و چه کاربردی در برنامه‌نویسی دارد؟",
      author: "طاهر بیتون",
      date: "1404/03/17",
      image: wiscript,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f3f3f3]">
      <Navbar />

      <h1 className="mt-12 px-4 text-center text-[clamp(22px,3vw,32px)] font-bold leading-relaxed text-[#202020] sm:mt-15">
        {data.detailsNewsDto.title}
      </h1>

      {/* تصویر خبر و استاد */}
      <div className="mx-auto mt-10 flex max-w-[1500px] flex-col gap-6 px-[clamp(16px,4vw,60px)] lg:flex-row lg:items-stretch">
        <div className="mx-auto flex w-full max-w-[480px] shrink-0 flex-col gap-4 lg:mx-0 lg:w-[clamp(280px,28vw,480px)]">
          <InstructorCard
            name={data.detailsNewsDto.addUserFullName}
            profileImage={data.detailsNewsDto.addUserProfileImage}
          />
          <CourseRating />
        </div>

        <div
          className="h-[clamp(220px,40vw,443px)] w-full rounded-2xl bg-cover bg-center lg:min-w-0 lg:flex-1"
          style={{
            backgroundImage: `url(${data.detailsNewsDto.currentImageAddress})`,
          }}
        ></div>
      </div>

      {/* اخبار جدید و محتوای خبر */}
      <div className="mx-auto mt-12 flex max-w-[1500px] flex-col gap-8 px-[clamp(16px,4vw,60px)] lg:flex-row lg:items-start">
        {/* جدیدترین اخبار */}
        <aside className="w-full min-w-0 lg:w-[clamp(280px,28vw,425px)] lg:shrink-0">
          <div className="w-full rounded-[24px] bg-white p-4 shadow-sm">
            <h2 className="mb-4 text-right text-xl font-bold text-[#202020]">
              جدیدترین اخبار
            </h2>

            <div className="flex flex-col gap-3">
              {latestNews.map((news, index) => (
                <div
                  key={index}
                  className="flex min-h-[95px] items-center gap-3 rounded-[18px] border border-gray-200 p-2"
                >
                  <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch py-1 text-right">
                    <h3 className="line-clamp-2 text-sm font-bold leading-6 text-[#202020]">
                      {news.title}
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center justify-between gap-1">
                      <span className="text-[10px] text-gray-400">
                        {news.date}
                      </span>

                      <span className="text-[10px] text-gray-500">
                        {news.author}
                      </span>
                    </div>
                  </div>

                  <img
                    src={news.image}
                    alt={news.title}
                    className="h-[clamp(60px,8vw,78px)] w-[clamp(60px,8vw,78px)] shrink-0 rounded-[13px] object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* جزئیات و نظرات */}
        <section className="w-full min-w-0 flex-1">
          <div className="flex min-h-20 w-full flex-wrap gap-2 pt-4">
            <button
              onClick={() => setActiveTab("details")}
              className={`h-11 w-[clamp(110px,14vw,128px)] rounded-4xl transition-colors ${
                activeTab === "details"
                  ? "bg-[#008C78] text-white"
                  : "text-[#202020]"
              }`}
            >
              جزئیات خبر
            </button>

            <button
              onClick={() => setActiveTab("comments")}
              className={`h-11 w-[clamp(110px,14vw,128px)] rounded-4xl transition-colors ${
                activeTab === "comments"
                  ? "bg-[#008C78] text-white"
                  : "text-[#202020]"
              }`}
            >
              نظرات کاربران
            </button>
          </div>

          <div className="mt-4 w-full min-w-0">
            {activeTab === "details" ? <NewsDetailsInfo /> : <Comments />}
          </div>
        </section>
      </div>

      {/* اخبار پیشنهادی */}
      <div className="mx-auto mt-16 w-full max-w-[1500px] px-[clamp(16px,4vw,60px)]">
        <NewsCards />
      </div>

      <Footer />
    </div>
  );
};

export default NewsDetail;
