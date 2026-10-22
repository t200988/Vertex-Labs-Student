import { useNavigate } from "react-router-dom";

import AppButton from "../Common/AppButton";
import SearchBar from "../Common/SearchBar";
import logo from "../../../assets/Images/logo.png";

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="w-full bg-[#EEFFFC]">
      <div className="mx-auto flex w-full justify-between max-w-7xl flex-wrap items-center gap-x-4 gap-y-3 px-[clamp(12px,2vw,24px)] pt-[clamp(12px,1.5vw,20px)] pb-[clamp(4px,0.6vw,8px)]">
        {/* Logo and Brand */}
        <div className="flex shrink-0 items-center gap-2">
          <img
            className="relative -top-1 h-auto w-[clamp(32px,4vw,56px)]"
            src={logo}
            alt="آکادمی بحر"
          />
          <div className="whitespace-nowrap text-[clamp(18px,1.5vw,20px)] font-bold">
            آکادمی بحر
          </div>
        </div>

        {/* Menu */}
        <div className="hidden items-center gap-[clamp(8px,1.2vw,18px)] min-[470px]:flex">
          <a
            href="/"
            className="whitespace-nowrap text-[clamp(13px,1.1vw,16px)] font-bold text-[#008C78]"
          >
            صفحه اصلی
          </a>
          <a
            href="#"
            className="whitespace-nowrap text-[clamp(13px,1.1vw,16px)]"
          >
            دوره‌ها
          </a>
          <a
            href="#"
            className="whitespace-nowrap text-[clamp(13px,1.1vw,16px)]"
          >
            اخبار
          </a>
        </div>

        {/* Search */}
        <div
          dir="ltr"
          className="mr-auto order-last w-full min-w-0 min-[817px]:order-0 min-[817px]:w-[clamp(180px,25vw,320px)]"
        >
          <SearchBar />
        </div>

        {/* Login Button */}
        <div className="shrink-0" dir="rtl">
          <AppButton
            className="bg-[#008C78] text-white"
            onClick={() => navigate("/login")}
          >
            ورود/ثبت نام
          </AppButton>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
