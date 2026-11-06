import Navbar from "../Components/Layout/Navbar";
import Footer from "../Components/Layout/Footer";
import wiscript from "../assets/Images/NewsDetail/Rectangle 51.png";
import InstructorCard from "../Components/Common/InstructorCard";
import profile from "../assets/Images/Ellipse 7.png";
import CourseRating from "../Components/Common/CourseRating";
import NewsCards from "../Components/Landing/NewsCards";
import { useState } from "react";
import NewsDetailsInfo from "../Components/NewsDetail/NewsDetailsInfo";
// import Comments from "../Components/NewsDetail/NewsComment/initialComments";
import NewsReviews from "../Components/NewsDetail/NewsReviews";
import { useParams } from "react-router-dom";
import useNewsDetail from "../hooks/NewsDetail/useNewsDetail";
import Banner from "../assets/Images/Rectangle 51.png";
import Stats from "../Components/NewsDetail/NewsDetailsStats";
import { useQuery } from "@tanstack/react-query";
import { getNews } from "../Api/news";
import BackToTop from "../Components/Common/BackToTop";
const NewsDetail = () => {
  const [activeTab, setActiveTab] = useState("details");

  const { id } = useParams();

  const { data, isLoading, isError } = useNewsDetail(id);
  const { data: newsListData } = useQuery({
    queryKey: ["news"],
    queryFn: getNews,
    staleTime: 60000,
  });
  console.log("LATEST NEWS API:", newsListData);
  const news = data?.detailsNewsDto;

  if (isLoading) {
    return <p>در حال دریافت خبر...</p>;
  }

  if (isError || !data?.detailsNewsDto) {
    return <p>خطا در دریافت اطلاعات خبر!</p>;
  }

  const latestNews = [...(newsListData?.news ?? [])]
    .filter((news) => news.id !== id)
    .sort((a, b) => new Date(b.insertDate) - new Date(a.insertDate))
    .slice(0, 6);

  return (
    <div className="min-h-screen">
      <Navbar />
      <nav className="text-smalSubtitle text-[#008C78] flex justify-center relative top-10">
        {/* <Link to="/">صفحه اصلی</Link> */}
        <span className="mx-1">صفحه اصلی /</span>

        {/* <Link to="/courses">دوره‌ها</Link> */}
        <span className="mx-1">اخبار /</span>

        <span className="mx-1">{data.detailsNewsDto.title}</span>
      </nav>

      <h1 className="mt-12 px-4 text-center text-[clamp(22px,3vw,32px)] font-bold leading-relaxed text-black sm:mt-15">
        {data.detailsNewsDto.title}
      </h1>

      {/* تصویر خبر و استاد */}
      <div className="mx-auto mt-10 flex max-w-375 flex-col gap-6 px-[clamp(16px,4vw,60px)] lg:flex-row lg:items-stretch">
        <div className="mx-auto flex w-full max-w-120 shrink-0 flex-col gap-4 lg:mx-0 lg:w-[clamp(280px,28vw,480px)]">
          <InstructorCard
            name={data.detailsNewsDto.addUserFullName}
            // profileImage={data.detailsNewsDto.addUserProfileImage || profile}
            profileImage={profile}
          />
          <CourseRating rating={data.detailsNewsDto.newsRate?.avg ?? 0} />{" "}
        </div>

        <div
          className="w-full lg:min-w-0 lg:flex-1"
          // style={{
          //   backgroundImage: `url(${data.detailsNewsDto.currentImageAddress})`,
          // }}
        >
          <img
            src={Banner}
            alt=""
            className="h-[clamp(200px,40vw,400px)] w-[95%] rounded-2xl object-cover"
          />
          <div className="mt-5 w-[95%]">
            <Stats
              newsId={id}
              data={news}
              state1={news?.newsCatregoryName ?? "-"}
              state2={
                news?.insertDate
                  ? new Date(news.insertDate).toLocaleDateString("fa-IR")
                  : "—"
              }
              state3={news?.currentView ?? 0}
            />
          </div>
        </div>
      </div>

      {/* اخبار جدید و محتوای خبر */}
      <div className="mx-auto mt-12 flex max-w-375 flex-col gap-8 px-[clamp(16px,4vw,60px)] lg:flex-row lg:items-start">
        {/* جدیدترین اخبار */}
        <aside className="w-full min-w-0 lg:w-[clamp(280px,28vw,425px)] lg:shrink-0">
          <div className="w-full rounded-[24px] bg-white p-4 shadow-sm">
            <h2 className="mb-4 text-right text-xl font-bold text-black">
              جدیدترین اخبار
            </h2>

            <div className="flex flex-col gap-3">
              {latestNews.map((news) => (
                <div
                  key={news.id}
                  className="flex min-h-23.75 items-center gap-3 rounded-[18px] border border-gray-200 p-2"
                >
                  <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch py-1 text-right">
                    <h3 className="line-clamp-2 text-sm font-bold leading-6 text-black">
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
                    // src={news.currentImageAddressTumb || news.currentImageAddress}
                    src={wiscript}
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
              className={`h-11 w-[clamp(110px,14vw,128px)] rounded-4xl cursor-pointer transition-colors ${
                activeTab === "details"
                  ? "bg-[#008C78] text-white"
                  : "text-black"
              }`}
            >
              جزئیات خبر
            </button>

            <button
              onClick={() => setActiveTab("comments")}
              className={`h-11 w-[clamp(110px,14vw,128px)] rounded-4xl cursor-pointer transition-colors ${
                activeTab === "comments"
                  ? "bg-[#008C78] text-white"
                  : "text-black"
              }`}
            >
              نظرات کاربران
            </button>
          </div>

          <div className="mt-4 w-full min-w-0">
            {activeTab === "details" ? (
              <NewsDetailsInfo news={data.detailsNewsDto} />
            ) : (
              <NewsReviews newsId={id} />
            )}{" "}
          </div>
        </section>
      </div>

      {/* اخبار پیشنهادی */}
      <div className="mx-auto mt-16 w-full max-w-375 px-[clamp(16px,4vw,60px)]">
        <NewsCards />
      </div>
      <BackToTop />
      <Footer />
    </div>
  );
};

export default NewsDetail;
