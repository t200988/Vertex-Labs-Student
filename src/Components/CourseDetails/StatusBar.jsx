// import React from 'react'
import AppButton from "../Common/AppButton"
const StatusBar = ({activeTab, setActiveTab}) => {
  return (
    <div className="w-full">
         <div className="flex items-center gap-4">
        {/* اطلاعات دوره */}
        <AppButton onClick={()=> setActiveTab("details")} className={`flex justify-center items-center rounded-full font-normal text-subtitle ${activeTab === "details" ? " text-white bg-[#008C78]" : "text-[#1E1E1E] bg-[#F3F4F6]" }`}>
          مشخصات دوره
        </AppButton>
        <AppButton onClick={()=> setActiveTab("reviews")} className={`flex justify-center items-center rounded-full font-normal text-subtitle ${activeTab === "reviews" ? " text-white bg-[#008C78]" : "text-[#1E1E1E] bg-[#F3F4F6]" }`}>
           نظرات کاربران
        </AppButton>
      </div>
    </div>

  )
}
export default StatusBar