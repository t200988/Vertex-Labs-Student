import star2 from "../../assets/Images/Vector8.png";
import eye2 from "../../assets/Images/Vector22.png";
import levele from "../../assets/Images/Vector21.png";
import table from "../../assets/Images/Vector20.png";
import HeartButton from "../Common/HeartButton";

const NewsCardList = ({ image, title, subtitle, star, date, eye, type }) => {
  return (
    <div
      dir="rtl"
      className="cards-animation relative flex w-full min-w-0 flex-col items-start gap-3 rounded-2xl border border-gray-200 bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:flex-row sm:gap-5 sm:p-4"
    >
      {/* Image */}
      <img
        src={image}
        alt={title}
        className="h-52 w-full rounded-xl object-cover object-top sm:h-45 sm:w-1/3 sm:shrink-0 lg:w-1/4"
      />
      <div className="absolute right-5 top-5 z-10 cursor-pointer rounded-full bg-gray-400 p-3.5 sm:right-4 sm:top-4 sm:p-5.5">
        <HeartButton />
      </div>
      {/* Content */}
      <div className="flex w-full min-w-0 flex-1 flex-col">
        {/* Title */}
        <h1 className="w-full break-words text-right text-base font-bold text-[#1E1E1E] sm:text-subtitle">
          {title}
        </h1>

        {/* Subtitle */}
        <p className="mt-2 line-clamp-3 w-full break-words text-right text-sm font-normal text-[#4b4a4a] sm:text-smalSubtitle">
          {subtitle}
        </p>

        {/* Details */}
        <div className="mt-5 flex w-full flex-wrap items-center justify-between gap-3 text-xs text-[#848484] sm:text-smalSubtitle">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <img src={levele} alt="" className="h-5 w-5 object-contain" />
              <span>{type}</span>
            </div>

            <div className="flex items-center gap-2">
              <img src={table} alt="" className="h-5 w-5 object-contain" />
              <span>{date}</span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2" dir="ltr">
              <img src={eye2} alt="" className="h-5 w-5 object-contain" />
              <span>{eye}</span>
            </div>

            <div className="flex items-center gap-2 text-[#F8BC24]" dir="ltr">
              <img src={star2} alt="" className="h-5 w-5 object-contain" />
              <span>{star}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCardList;
