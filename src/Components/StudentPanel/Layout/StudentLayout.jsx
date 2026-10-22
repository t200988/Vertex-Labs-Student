import { Outlet } from "react-router-dom";
import StudentSidebar from "../Sidebar/StudentSidebar";
import StudentHeader from "../Header/StudentHeader";

const StudentLayout = () => {
  return (
    <div dir="rtl" className="flex min-h-screen gap-6 bg-white p-4">
      <StudentSidebar />

      <main className="flex min-w-0 flex-1 flex-col gap-6">
        <StudentHeader />
        <div className="min-h-0 flex-1 rounded-3xl bg-gray-100  p-6  mr-6 w-[1110px]">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default StudentLayout;
