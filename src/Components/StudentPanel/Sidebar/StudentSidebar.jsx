// import React from 'react'
import StudentSidebarItem from "../Sidebar/StudentSidebarItem";
const StudentSidebar = ({ onNavigate, onLogoutClick }) => {
  return (
    <div className="bg-[#F3F4F6] p-3 rounded-3xl w-75 mr-5 h-full">
      <StudentSidebarItem
        onNavigate={onNavigate}
        onLogoutClick={onLogoutClick}
      />
    </div>
  );
};

export default StudentSidebar;
