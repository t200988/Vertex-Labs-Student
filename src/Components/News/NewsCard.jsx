import star2 from "../../assets/Images/Vector8.png";
import eye2 from "../../assets/Images/Vector22.png";
import levele from "../../assets/Images/Vector21.png";
import table from "../../assets/Images/Vector20.png";
import HeartButton from "../Common/HeartButton";
import { Tooltip } from "@heroui/react";

import { useMyFavoriteNews } from "../../hooks/Dashboard/useMyFavoriteNews";
import { useAddFavoriteNews } from "../../hooks/Dashboard/useAddFavoriteNews";
import { useDeleteFavoriteNews } from "../../hooks/Dashboard/useDeleteFavoriteNews";

const NewsCard = ({
  newsId,
  image,
  title,
  subtitle,
  star,
  date,
  eye,
  type,
}) => {
  const { data: favorites = [] } = useMyFavoriteNews();

  const addFavorite = useAddFavoriteNews();
  const deleteFavorite = useDeleteFavoriteNews();

  const favorite = favorites.find((item) => item.newsId === newsId);

  const isLiked = Boolean(favorite);

  const isPending = addFavorite.isPending || deleteFavorite.isPending;

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (isPending) return;

    if (favorite) {
      deleteFavorite.mutate(favorite.id);
    } else {
      addFavorite.mutate(newsId);
    }
  };

  return (
    <div
      dir="rtl"
      className="cards-animation relative flex h-[420px] w-full min-w-0 flex-col overflow-hidden rounded-[20px] bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg sm:h-[443px] sm:rounded-[24px]"
    >
      {/* Image */}
      <img
        src={image}
        alt={title}
        className="h-[190px] w-full shrink-0 object-cover object-top sm:h-[222px]"
      />

      {/* Heart */}

      <div className="absolute right-3 top-3 z-10 cursor-pointer rounded-full bg-gray-400 p-3.5 sm:right-4 sm:top-4 sm:p-5.5">
        <HeartButton
          isLiked={isLiked}
          disabled={isPending}
          onClick={handleFavoriteClick}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 -mt-7 flex w-full min-w-0 flex-1 flex-col rounded-t-[24px] bg-white px-3 pb-3 pt-2 sm:-mt-8 sm:rounded-t-[28px] sm:px-4 sm:pb-4 sm:pt-3">
        {/* Title */}
        <h1
          title={title}
          className="mt-4 w-full truncate text-right text-base font-bold text-[#1E1E1E] sm:text-subtitle"
        >
          {title}
        </h1>

        {/* Subtitle */}
        <Tooltip content={subtitle || "توضیحی ثبت نشده است."}>
          <p className="mt-2 h-18 w-full overflow-hidden line-clamp-2 text-right text-sm font-normal text-[#4b4a4a] sm:text-smalSubtitle">
            {subtitle}
          </p>
        </Tooltip>

        {/* Details */}
        <div className="mt-auto flex w-full items-start justify-between gap-3 pt-5 text-xs text-[#848484] sm:text-smalSubtitle">
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            <div className="flex min-w-0 items-center gap-1.5">
              <img
                src={levele}
                alt=""
                className="h-5 w-5 shrink-0 object-contain"
              />
              <span className="min-w-0 truncate">{type}</span>
            </div>

            <div className="flex min-w-0 items-center gap-1.5">
              <img
                src={table}
                alt=""
                className="h-5 w-5 shrink-0 object-contain"
              />
              <span className="min-w-0 truncate" title={date}>
                {date}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 flex-col gap-3" dir="ltr">
            <div className="flex items-center gap-1.5">
              <img
                src={eye2}
                alt=""
                className="h-5 w-5 shrink-0 object-contain"
              />
              <span>{eye}</span>
            </div>

            <div className="flex items-center gap-1.5 text-[#F8BC24]">
              <img
                src={star2}
                alt=""
                className="h-5 w-5 shrink-0 object-contain"
              />
              <span>{Number(star).toFixed(1)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
