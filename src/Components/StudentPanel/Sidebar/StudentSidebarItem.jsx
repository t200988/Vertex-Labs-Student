import logo from "../../../assets/Images/logo.png";
import {
  Menu,
  UserRound,
  BookOpenText,
  BookMarked,
  CalendarDays,
  CreditCard,
  Shield,
  LogOut,
  Bell,
  ClipboardList,
} from "lucide-react";
import { toast } from "sonner";
import StudentSidebarGroup from "./StudentSidebarGroup";
import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
const StudentSidebarItem = ({ onNavigate, onLogoutClick }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true",
  );

  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("isLoggedIn");

    setIsLoggedIn(false);
    setShowLogoutModal(false);

    window.dispatchEvent(new Event("auth-change"));

    toast.success("با موفقیت از حساب کاربری خارج شدید.");

    navigate("/");
  };

  const menuItems = [
    {
      title: "داشبورد",
      icon: Menu,
      iconColor: "#707070",
      to: "/student",
      end: true,
    },
    {
      title: "مشخصات کاربری",
      icon: UserRound,
      to: "/student/user-info",
    },
    {
      title: "دوره های من",
      icon: BookOpenText,
      to: "/student/my-courses",
    },
    {
      title: "دوره های رزرو شده",
      icon: BookMarked,
      to: "/student/reserved-courses",
    },
    {
      title: "پرداختی های من",
      icon: CreditCard,
      to: "/student/my-payments",
    },
    {
      title: "کلاس های من",
      icon: CalendarDays,
      to: "/student/my-class",
    },    
{
  title: "اعلان های من",
  icon: Bell,
  to: "/student/my-notification",
},
{
  title: "تکالیف من",
  icon: ClipboardList,
  to: "/student/my-home-work",
},     
  ];

  const generalItems = [
    {
      title: "تنظیمات امنیتی",
      icon: Shield,
      to: "/student/security-settings",
    },
    {
      title: "خروج از حساب",
      icon: LogOut,
      to: "/",
      isLogout: true,
    },
  ];

  const renderItem = (item) => {
    const Icon = item.icon;

    return (
      <NavLink
        key={item.to}
        to={item.to}
        onClick={(event) => {
          if (item.isLogout) {
            event.preventDefault();
            onLogoutClick?.();
          }
          onNavigate?.();
        }}
        end={item.end}
        className="mt-5 flex items-center gap-4"
      >
        {({ isActive }) => (
          <>
            <Icon
              size={26}
              strokeWidth={1.8}
              color={item.iconColor}
              className={
                isActive
                  ? "fill-[#008C78] text-white"
                  : "fill-[#707070] text-white"
              }
            />
            <span
              className={`text-subtitle ${
                isActive ? "font-bold text-black" : "font-normal text-[#848484]"
              }`}
            >
              {item.title}
            </span>
          </>
        )}
      </NavLink>
    );
  };

  return (
    <div className="flex h-full min-h-0 flex-col">
      {/* لوگوی آکادمی */}
      <div className="flex shrink-0 items-center gap-2">
        <img
          className="relative -top-1 h-auto w-[clamp(32px,4vw,56px)]"
          src={logo}
          alt="آکادمی بحر"
        />

        <div className="whitespace-nowrap text-black text-title font-bold">
          آکادمی بحر
        </div>
      </div>

      {/* منوی اصلی */}
      <div className="mt-10 min-h-0 flex-1 overflow-y-auto pr-3">
        <div className="text-subtitle text-black">منو</div>

        {menuItems.map(renderItem)}

        {/* زیرمنوها بدون تغییر */}
        <StudentSidebarGroup className="pl-20" onNavigate={onNavigate} />

        {/* بخش عمومی */}
        <div className="mt-5 text-subtitle text-black">عمومی</div>

        {generalItems.map(renderItem)}
      </div>
    </div>
  );
};

export default StudentSidebarItem;
