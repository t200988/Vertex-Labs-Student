import Course1 from "../../assets/Images/Rectangle 16.png";
import Vector8 from "../../assets/Images/Vector8.png";
import Group80 from "../../assets/Images/Group 80.png";
import Vector11 from "../../assets/Images/Vector11.png";
import Vector12 from "../../assets/Images/Vector12.png";

const CourseCards = ({ course, viewMode = "grid" }) => {
  const isList = viewMode === "list";
  const imageAddress = course?.tumbImageAddress || course?.imageAddress;

  const imageSrc = course?.tumbImageAddress || course?.imageAddress || Course1;
  console.log("عکس دوره:", course?.tumbImageAddress, course?.imageAddress);
  return (
    <div
      dir="rtl"
      className={`rounded-2xl bg-white p-3 border border-gray-200 shadow-sm transition-all duration-300 hover:shadow-lg ${
        isList
          ? "flex w-full min-h-[220px] flex-row items-stretch gap-5"
          : "flex h-[470px] w-full flex-col hover:-translate-y-2"
      }`}
    >
      <img
        src={imageSrc}
        alt={course?.title || "دوره آموزشی"}
        className={`rounded-xl object-cover ${
          isList ? "h-[210px] w-[280px] shrink-0" : "h-55 w-full"
        }`}
        onError={(e) => {
          e.currentTarget.onerror = null;
        }}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="mt-2 text-right font-bold">
          {course?.title || "بدون عنوان"}
        </h3>

        <p className="mt-2 text-right text-sm leading-6 text-gray-600">
          {course?.miniDescribe || "توضیحی ثبت نشده است."}
        </p>

        <div
          className={`flex items-center justify-between gap-2 text-sm text-gray-500 ${
            isList ? "mt-5" : "mt-auto pt-5"
          }`}
        >
          <span className="flex items-center gap-2">
            <img src={Group80} alt="" className="h-5 w-5 object-contain" />
            <img src={Vector12} alt="" className="h-4 w-4 object-contain" />
            {course?.teacherName || "مدرس مشخص نشده"}
          </span>

          <span className="flex items-center gap-2">
            <img src={Vector11} alt="" className="h-4 w-4 object-contain" />
            {course?.levelName || "سطح نامشخص"}
          </span>
        </div>

        <div
          dir="ltr"
          className="mt-auto flex items-end justify-between gap-3 pt-5"
        >
          <div className="flex items-center gap-1 text-sm text-gray-600">
            <img src={Vector8} alt="" className="h-4 w-4 object-contain" />
            <span>{course?.courseRate?.avg ?? "—"}</span>
            <span className="text-xs text-gray-500">
              ({course?.courseRate?.count ?? 0} نظر)
            </span>
          </div>

          <div dir="rtl" className="text-right">
            <p className="text-xs text-gray-500">قیمت</p>
            <p className="mt-1 text-lg font-bold text-[#008C78]">
              {Number(course?.cost || 0).toLocaleString("en-US")} تومان
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCards;
