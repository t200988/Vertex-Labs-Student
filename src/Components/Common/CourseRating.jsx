import { Star } from "lucide-react";
const CourseRating = ({ rating }) => {
  return (
    <div className="w-full max-w-[425px] rounded-2xl bg-white p-5 shadow-sm mt-13">
      <h1 className="font-bold text-subtitle text-[#1E1E1E]">
        رضایت کاربران از خبر
      </h1>
      <div className="flex items-center gap-1">
        {[5, 4, 3, 2, 1].map((star) => {
          const fillPercentage = Math.min(
            100,
            Math.max(0, (rating - star + 1) * 100),
          );

          return (
            <div
              dir="ltr"
              key={star}
              className="relative top-1 h-[26px] w-[26px]"
            >
              <Star size={26} color="#D1D5DB" fill="#D1D5DB" />

              <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fillPercentage}%` }}
              >
                <Star
                  size={26}
                  color="#F5B301"
                  fill="#F5B301"
                  className="max-w-none"
                />
              </div>
            </div>
          );
        })}
      </div>
      <h2 className="font-normal text-subtitle text-[#848484] text-left">
        {rating} امتیاز
      </h2>
    </div>
  );
};

export default CourseRating;
