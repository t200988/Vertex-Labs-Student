import { Star } from "lucide-react";

const CourseRating = ({ rating }) => {
  const numericRating = Math.max(0, Math.min(5, Number(rating) || 0));

  const formattedRating = numericRating.toFixed(2).replace(/\.?0+$/, "");

  return (
    <div className="w-full rounded-2xl bg-white p-5">
      <h1 className="font-bold text-subtitle text-[#1E1E1E]">
        رضایت کاربران از دوره
      </h1>

      <div className="flex items-center gap-1">
        <div
          dir="ltr"
          className="flex items-center justify-center gap-1 translate-y-6"
        >
          {[1, 2, 3, 4, 5].map((star) => {
            const fillPercent = Math.max(
              0,
              Math.min(100, (numericRating - (star - 1)) * 100),
            );

            return (
              <div key={star} className="relative">
                {/* ستاره خالی */}
                <Star size={26} fill="none" color="#D1D5DB" />

                {/* قسمت پرشده ستاره */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${fillPercent}%` }}
                >
                  <Star size={26} fill="#F5B301" color="#F5B301" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <h2 className="font-normal text-subtitle text-[#848484] text-left">
        {formattedRating} امتیاز
      </h2>
    </div>
  );
};

export default CourseRating;
