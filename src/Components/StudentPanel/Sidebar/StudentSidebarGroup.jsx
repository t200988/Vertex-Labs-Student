import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, MessageCircle, Heart } from "lucide-react";

const StudentSidebarGroup = () => {
  const navigate = useNavigate();

  const location = useLocation();
  const pathname = location.pathname;

  const isCommentsRoute =
    pathname === "/student/my-courses-comments" ||
    pathname === "/student/my-news-comments";

  const isFavoritesRoute =
    pathname === "/student/favorite-courses" ||
    pathname === "/student/favorite-news";

  const subLinkClass = ({ isActive }) =>
    `flex items-center gap-3 text-sm transition-colors ${
      isActive ? "font-bold text-[#008C78]" : "font-normal text-gray-400"
    }`;

  return (
    <div dir="rtl" className="w-full">
      {/* دیدگاه‌های من */}
      <div>
        <button
          type="button"
          onClick={() => {
            navigate(
              isCommentsRoute ? "/student" : "/student/my-courses-comments",
            );
          }}
          className="mt-5 flex w-full items-center gap-3"
        >
          <MessageCircle
            size={26}
            className={
              isCommentsRoute
                ? "fill-[#008C78] text-white"
                : "fill-[#707070] text-white"
            }
          />

          <span
            className={`text-subtitle cursor-pointer ${
              isCommentsRoute
                ? "font-bold text-black"
                : "font-normal text-[#848484]"
            }`}
          >
            دیدگاه‌های من
          </span>

          <ChevronDown
            size={20}
            className={`transition-transform duration-300 ${
              isCommentsRoute ? "rotate-180" : ""
            }`}
          />
        </button>

<div
  className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
    isCommentsRoute ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
  }`}
>
  <div className="overflow-hidden">
    <div
      className={`mt-2 flex flex-col gap-3 pr-10 transition-all duration-300 ease-in-out ${
        isCommentsRoute
          ? "translate-y-0 opacity-100"
          : "-translate-y-2 opacity-0"
      }`}
    >
      <NavLink to="/student/my-courses-comments" className={subLinkClass}>
        <span className="h-4 w-4 rounded-full border border-current" />
        دیدگاه‌های من در دوره‌ها
      </NavLink>

      <NavLink to="/student/my-news-comments" className={subLinkClass}>
        <span className="h-4 w-4 rounded-full border border-current" />
        دیدگاه‌های من در اخبار
      </NavLink>
    </div>
  </div>
</div>
      </div>

      {/* علاقه‌مندی‌های من */}
      <div>
        <button
          type="button"
          onClick={() => {
            navigate(
              isFavoritesRoute ? "/student" : "/student/favorite-courses",
            );
          }}
          className="mt-5 flex w-full items-center gap-3"
        >
          <Heart
            size={26}
            className={
              isFavoritesRoute
                ? "fill-[#008C78] text-white"
                : "fill-[#707070] text-white"
            }
          />

          <span
            className={`text-smalSubtitle cursor-pointer ${
              isFavoritesRoute
                ? "font-bold text-black"
                : "font-normal text-[#848484]"
            }`}
          >
            علاقه‌مندی‌های من
          </span>

          <ChevronDown
            size={20}
            className={`transition-transform duration-300 ${
              isFavoritesRoute ? "rotate-180" : ""
            }`}
          />
        </button>

<div
  className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
    isFavoritesRoute ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
  }`}
>
  <div className="overflow-hidden">
    <div
      className={`mt-2 flex flex-col gap-3 pr-10 transition-all duration-300 ease-in-out ${
        isFavoritesRoute
          ? "translate-y-0 opacity-100"
          : "-translate-y-2 opacity-0"
      }`}
    >
      <NavLink to="/student/favorite-courses" className={subLinkClass}>
        <span className="h-4 w-4 rounded-full border border-current" />
        دوره‌های مورد علاقه من
      </NavLink>

      <NavLink to="/student/favorite-news" className={subLinkClass}>
        <span className="h-4 w-4 rounded-full border border-current" />
        اخبار مورد علاقه من
      </NavLink>
    </div>
  </div>
</div>
      </div>
    </div>
  );
};

export default StudentSidebarGroup;
