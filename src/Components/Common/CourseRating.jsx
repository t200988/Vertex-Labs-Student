import { Star } from "lucide-react";
const CourseRating = ({ rating }) => {
  return (
    <div className="w-full max-w-[425px] rounded-2xl bg-white p-5 shadow-sm mt-13">
      <h1 className="font-bold text-subtitle text-[#1E1E1E]">
        رضایت کاربران از خبر
      </h1>
      <div className="flex items-center gap-1">
        <div className="flex items-center justify-center gap-1 translate-y-6">
          {[5, 4, 3, 2, 1].map((star) => (
            <Star
              key={star}
              size={26}
              fill={star <= rating ? "#F5B301" : "none"}
              color={star <= rating ? "#F5B301" : "#D1D5DB"}
            />
          ))}
        </div>
      </div>
      <h2 className="font-normal text-subtitle text-[#848484] text-left">
        {rating} امتیاز
      </h2>
    </div>
  );
};

export default CourseRating;
