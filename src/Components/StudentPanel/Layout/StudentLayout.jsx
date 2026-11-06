import { Outlet } from "react-router-dom";
import StudentSidebar from "../Sidebar/StudentSidebar";
import StudentHeader from "../Header/StudentHeader";
import { useState } from "react";
import { X } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const StudentLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("isLoggedIn");

    setShowLogoutModal(false);
    setIsSidebarOpen(false);

    window.dispatchEvent(new Event("auth-change"));

    toast.success("با موفقیت از حساب کاربری خارج شدید.");

    navigate("/");
  };
  return (
    <div
      dir="rtl"
      className="flex h-screen gap-6 bg-[#ffffff] p-2 lg:p-4 overflow-hidden"
    >
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}
      <aside
        className={`
  fixed right-0 top-0 z-50 h-screen lg:h-full
  transition-transform duration-300
  ${isSidebarOpen ? "translate-x-0" : "translate-x-full"}
  lg:static lg:translate-x-0
`}
      >
        <button
          onClick={() => setIsSidebarOpen(false)}
          className="mb-3 flex lg:hidden"
        >
          <X size={22} />
        </button>
        <StudentSidebar
          onNavigate={() => setIsSidebarOpen(false)}
          onLogoutClick={() => setShowLogoutModal(true)}
        />
      </aside>

      <main className="flex min-w-0 w-full flex-1 flex-col gap-6">
        <StudentHeader onMenuClick={() => setIsSidebarOpen(true)} />
        <div className="min-h-0 flex-1 overflow-y-auto rounded-3xl bg-[#F3F4F6] p-3 lg:p-6 mr-0 lg:mr-6 w-full lg:w-[1110px]">
          <Outlet />
        </div>
      </main>
      {showLogoutModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
            <h2 className="mb-3 text-lg font-bold text-black">
              خروج از حساب کاربری
            </h2>

            <p className="mb-6 text-sm text-gray-600">
              مطمئنی می‌خوای از حساب کاربری خودت خارج بشی؟
            </p>

            <div className="flex gap-3">
              <button
                onClick={handleLogout}
                className="flex-1 rounded-lg cursor-pointer bg-[#008C78] py-3 text-white"
              >
                بله، خارج شو
              </button>

              <button
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 rounded-lg cursor-pointer bg-gray-100 py-3 text-gray-700"
              >
                انصراف
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentLayout;
