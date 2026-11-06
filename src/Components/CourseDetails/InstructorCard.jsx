// import React from 'react'
import { useNavigate } from "react-router-dom"
import AppButton from "../Common/AppButton"
const InstructorCard = ({name , profileImage , teacherId}) => {
  const navigate = useNavigate();
  return (
    <div className="w-full flex flex-col items-center justify-center bg-white rounded-2xl">
        <div> <img className="mt-5" src={profileImage}/></div>
       
        <div className="flex flex-col items-center ">
            <h1 className="text-[#848484] text-subtitle font-normal mt-3">مدرس دوره :</h1>
            <h1 className="font-bold text-[18px] text-[#1E1E1E] mt-1">{name}</h1>
        </div>
       <div className="w-full mt-10 flex justify-center">
         <AppButton onClick={() => navigate(`/teachersdetail/${teacherId}`)}  className="bg-[#1E1E1E] text-white rounded-full w-[90%] mb-5">مشاهده اطلاعات بیشتر</AppButton>
        </div>
    </div>
  )
}

export default InstructorCard