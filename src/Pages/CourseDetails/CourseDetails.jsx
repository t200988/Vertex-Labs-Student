import { useState } from "react";
import { useParams } from "react-router-dom";
import useCourseDetail from "../../hooks/CourseDetail/useCourseDetail";

import Navbar from "../../Components/Layout/Navbar";
import Courses from "../../Components/Landing/Courses";
import CourseHeader from "../../Components/CourseDetails/CourseHeader";

import CourseImage from "../../assets/Images/Rectangle 40.png";
import profile from "../../assets/Images/Ellipse 7.png";

import Loading from "../../Components/auth/Loading";
import NotFound from "../../Components/auth/NotFound";

import CourseInfo from "../../Components/CourseDetails/CourseInfo";
import CourseBanner from "../../Components/CourseDetails/CourseBanner";
import CourseRating from "../../Components/CourseDetails/CourseRating";
import StatusBar from "../../Components/CourseDetails/StatusBar";
import CourseStats from "../../Components/CourseDetails/CourseStats";
import InstructorCard from "../../Components/CourseDetails/InstructorCard";
import CourseDescribtion from "../../Components/CourseDetails/CourseDescribtion";
import CourseReviews from "../../Components/CourseDetails/CourseReviews";
import CourseInformation from "../../Components/CourseDetails/CourseInformation";
import Footer from "../../Components/Layout/Footer";
import BackToTop from "../../Components/Common/BackToTop";

const CourseDetails = () => {
  const [activeTab, setActiveTab] = useState("details");

  // دریافت شناسه دوره از URL
  const { id } = useParams();

  // دریافت جزئیات دوره از API
  const { data, isPending, isError } = useCourseDetail(id);

  console.log("Course ID:", id);
  console.log("Course Details:", data);

  // تاریخ و ساعت شروع دوره
  const startDate = data?.startTime
    ? new Date(data.startTime).toLocaleDateString("fa-IR")
    : "—";

  const startTime = data?.startTime
    ? new Date(data.startTime).toLocaleTimeString("fa-IR", {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—";

  // پردازش توضیحات دوره
  let descriptionData = null;

  try {
    descriptionData = data?.describe ? JSON.parse(data.describe) : null;
  } catch (error) {
    console.error("Invalid course description:", error);
  }

  const descriptionBlocks = Array.isArray(descriptionData?.blocks)
    ? descriptionData.blocks
    : [];

  if (!id) {
    return <NotFound />;
  }

  if (isPending) {
    return <Loading />;
  }

  if (isError || !data) {
    return <NotFound />;
  }
  console.log("Course ID:", id);
  console.log("Course Details:", data);
  console.log("courseRate:", data?.courseRate);
  console.log("rating:", data?.courseRate?.avg);
  return (
    <div dir="rtl">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8">
        {/* Course Header */}
        <CourseHeader title={data?.title} />

        {/* Main Content */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Sidebar */}
          <aside className="flex flex-col gap-6 lg:col-span-1">
            <CourseInfo
              courseId={id}
              title={data?.title}
              discount="50%"
              startDate={startDate}
              startTime={startTime}
              finishTime="11:00"
              capacity={data?.capacity}
              newPrice={data?.cost?.toLocaleString("en-US")}
              oldPrice="500,000"
            />

            <CourseRating rating={data?.courseRate ?? 0} />
            <InstructorCard
              name={data?.teacherName}
              profileImage={profile}
              teacherId={data?.teacherId}
            />
          </aside>

          {/* Main Column */}
          <div className="flex flex-col gap-6 lg:col-span-2">
            <CourseBanner image={CourseImage} title={data?.title} />
            <CourseInformation courseId={id} data={data} />
            <StatusBar activeTab={activeTab} setActiveTab={setActiveTab} />
            {activeTab === "details" && (
              <>
                <CourseStats
                  member={data?.studentCount ?? 0}
                  time="90"
                  levele={data?.courseLevelName ?? "-"}
                  now={data?.courseStatusName ?? "-"}
                />

                <CourseDescribtion
  discribtion={descriptionBlocks}
  title={data?.title}
/>
              </>
            )}
            {activeTab === "reviews" && <CourseReviews courseId={id} />}
          </div>
        </div>

        {/* Related Courses */}
        <Courses
          variant="related"
          title="دوره‌های مرتبط"
          showSubtitle={false}
          showViewAll={false}
        />
      </main>
      <BackToTop />
      <Footer />
    </div>
  );
};

export default CourseDetails;
