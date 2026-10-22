import AppButton from "../Common/AppButton";
import SearchBar from "../Common/SearchBar";
import logo from "../../assets/Images/logo.png";
import ThemeToggle from "../Common/ThemeToggle";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { UserRound } from "lucide-react";
function Navbar() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true",
  );

  useEffect(() => {
    const checkLogin = () => {
      setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
    };

    window.addEventListener("auth-change", checkLogin);

    return () => {
      window.removeEventListener("auth-change", checkLogin);
    };
  }, []);
  return (
    <nav className="w-full bg-transparent">
      <div className="mx-auto flex w-full justify-between max-w-7xl flex-wrap items-center gap-x-4 gap-y-3 px-[clamp(12px,2vw,24px)] pt-[clamp(12px,1.5vw,20px)] pb-[clamp(4px,0.6vw,8px)]">
        {/* Logo and Brand */}
        <div className="flex shrink-0 items-center gap-2">
          <img
            className="relative -top-1 h-auto w-[clamp(32px,4vw,56px)]"
            src={logo}
            alt="آکادمی بحر"
          />
          <div className="whitespace-nowrap text-title font-bold">
            آکادمی بحر
          </div>
        </div>
        {/* Menu */}
        <div className="hidden items-center gap-[clamp(8px,1.2vw,18px)] min-[470px]:flex">
          <Link
            href="#"
            className="whitespace-nowrap text-subtitle font-bold text-[#008C78]"
            to="/"
          >
            صفحه اصلی
          </Link>
          <Link
            href="#"
            className="whitespace-nowrap text-subtitle"
            to="/course"
          >
            دوره‌ها
          </Link>
          <a href="#" className="whitespace-nowrap text-subtitle">
            اخبار
          </a>
        </div>

        {/* Search */}
        <div
          dir="ltr"
          className="lg:w-90 mr-auto order-last w-full min-w-0 min-[817px]:order-0 min-[817px]:w-[clamp(180px,25vw,320px)]"
        >
          <SearchBar />
        </div>

        {/* Login Button */}
        <div className="flex shrink-0 items-center gap-3" dir="rtl">
          {" "}
          {isLoggedIn ? (
            <button
              type="button"
              onClick={() => navigate("/student")}
              aria-label="داشبورد کاربر"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#008C78] text-white transition hover:bg-[#007565]"
            >
              <UserRound size={24} />
            </button>
          ) : (
            <AppButton
              onClick={() => navigate("/login")}
              className="h-11 w-35 bg-[#008C78] text-heading text-white"
            >
              ورود/ثبت نام
            </AppButton>
          )}
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
