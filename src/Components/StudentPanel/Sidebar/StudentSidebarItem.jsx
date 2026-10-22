
import logo from "../../../assets/Images/logo.png";
import {
  Menu,
  UserRound,
  BookOpenText,
  BookMarked,
  CreditCard,
  Shield,
  LogOut,
} from "lucide-react";

import StudentSidebarGroup from "./StudentSidebarGroup";
import { NavLink } from "react-router-dom";

const StudentSidebarItem = () => {
  const menuItems = [
    {
      title: "داشبورد",
      icon: Menu,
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
      to: "/student/logout",
    },
  ];

  const renderItem = (item) => {
    const Icon = item.icon;

    return (
      <NavLink
        key={item.to}
        to={item.to}
        end={item.end}
        className="mt-5 flex items-center gap-4"
      >
        {({ isActive }) => (
          <>
            <Icon
              size={26}
              strokeWidth={1.8}
              className={
                isActive
                  ? "fill-[#008C78] text-[#008C78]"
                  : "fill-none text-[#706e6e]"
              }
            />
            <span
              className={`text-subtitle ${
                isActive
                  ? "font-bold text-[#000000]"
                  : "font-normal text-[#848484]"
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
    <div className="flex flex-col">
      {/* لوگوی آکادمی */}
      <div className="flex shrink-0 items-center gap-2">
        <img
          className="relative -top-1 h-auto w-[clamp(32px,4vw,56px)]"
          src={logo}
          alt="آکادمی بحر"
        />

        <div className="whitespace-nowrap text-[#000000] text-title font-bold">
          آکادمی بحر
        </div>
      </div>

      {/* منوی اصلی */}
      <div className="mt-10 flex flex-col pr-3">
        <div className="text-subtitle text-[#000000]">منو</div>

        {menuItems.map(renderItem)}

        {/* زیرمنوها بدون تغییر */}
        <StudentSidebarGroup className="pl-20" />

        {/* بخش عمومی */}
        <div className="mt-5 text-subtitle text-[#000000]">
          عمومی
        </div>

        {generalItems.map(renderItem)}
      </div>
    </div>
  );
};

export default StudentSidebarItem;
