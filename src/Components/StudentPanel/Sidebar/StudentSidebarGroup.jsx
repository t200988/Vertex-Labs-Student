
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { ChevronDown, MessageCircle, Heart } from "lucide-react";

const StudentSidebarGroup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);

  const isCommentsActive = isOpen;
  const isFavoritesActive = isOpen2;

  const subLinkClass = ({ isActive }) =>
    `flex items-center gap-3 text-sm ${
      isActive ? "text-[#008C78]" : "text-gray-400"
    }`;

  return (

    <div dir="rtl" className="w-full">
      {/* دیدگاه‌های من */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="mt-5 flex w-full items-center gap-3 text-[#333333]"
      >
        <MessageCircle
          size={26}
          className={
            isCommentsActive
              ? "fill-[#008C78] text-[#008C78]"
              : "text-[#706e6e]"
          }
        />

        <span
          className={`text-subtitle ${
            isCommentsActive
              ? "font-bold text-[#000000]"
              : "font-normal text-[#848484]"
          }`}
        >
          دیدگاه‌های من
        </span>

        <ChevronDown
          size={20}
          className={`transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="mt-2 flex flex-col gap-3 pr-10">
          <NavLink
            to="/student/my-courses-comments"
            className={subLinkClass}
          >
            <span className="h-4 w-4 rounded-full border border-current" />
            دیدگاه‌های من در دوره‌ها
          </NavLink>

          <NavLink
            to="/student/my-news-comments"
            className={subLinkClass}
          >
            <span className="h-4 w-4 rounded-full border border-current" />
            دیدگاه‌های من در اخبار
          </NavLink>
        </div>
      )}

      {/* علاقه‌مندی‌های من */}
      <button
        type="button"
        onClick={() => setIsOpen2(!isOpen2)}
        className="mt-5 flex w-full items-center gap-3 text-[#706e6e]"
      >
        <Heart
          size={26}
          className={
            isFavoritesActive
              ? "fill-[#008C78] text-[#008C78]"
              : "text-[#706e6e]"
          }
        />

        <span
          className={`text-smalSubtitle ${
            isFavoritesActive
              ? "font-bold text-[#000000]"
              : "font-normal text-[#848484]"
          }`}
        >
          علاقه مندی های من
        </span>

        <ChevronDown
          size={20}
          className={`transition-transform duration-300 ${
            isOpen2 ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen2 && (
        <div className="mt-2 flex flex-col gap-3 pr-10">
          <NavLink
            to="/student/favorite-courses"
            className={subLinkClass}
          >
            <span className="h-4 w-4 rounded-full border border-current" />
            دوره های مورد علاقه من
          </NavLink>

          <NavLink
            to="/student/favorite-news"
            className={subLinkClass}
          >
            <span className="h-4 w-4 rounded-full border border-current" />
            اخبار موردعلاقه من
          </NavLink>
        </div>
      )}
    </div>
  );
};

export default StudentSidebarGroup;
