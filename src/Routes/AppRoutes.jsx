import { Routes, Route } from "react-router-dom";

import HomePage from "../Pages/HomePage";

import Login from "../Pages/Auth/Login/Login";
import LoginStep2 from "../Pages/Auth/Login/LoginStep2";

import VerifyCodeStep1 from "../Pages/Auth/Register/VerifyCodeStep1";
import VerifyCodeStep2 from "../Pages/Auth/Register/VerifyCodeStep2";
import VerifyCodeStep3 from "../Pages/Auth/Register/VerifyCodeStep3";

import ResetStep1 from "../Pages/Auth/ResetPassword/ResetStep1";
import ResetStep2 from "../Pages/Auth/ResetPassword/ResetStep2";

import Course from "../Pages/Course";
import TeachersDetail from "../Pages/TeachersDetail";
import ContactUs from "../Pages/ContactUs";
import NewsDetail from "../Pages/NewsDetail";

import StudentLayout from "../Components/StudentPanel/Layout/StudentLayout";
import Dashboard from "../Pages/StudentPanel/Dashboard";

import GeneralInformation from "../Pages/StudentPanel/UserInfo/GeneralInformation";
import ChangeProfile from "../Pages/StudentPanel/UserInfo/ChangeProfile";
import Location from "../Pages/StudentPanel/UserInfo/Location";
import SocialNetwork from "../Pages/StudentPanel/UserInfo/SocialNetwork";

import MyCourses from "../Pages/StudentPanel/MyCourses";
import ReservedCourses from "../Pages/StudentPanel/ReservedCourses";
import MyCoursesPayments from "../Pages/StudentPanel/MyCoursesPayments";
import MyCoursesComments from "../Pages/StudentPanel/MyCoursesComments";
import MyNewsComments from "../Pages/StudentPanel/MyNewsComments";
import MyFavoraitCourses from "../Pages/StudentPanel/MyFavoraitCourses";
import MyFavoraitNews from "../Pages/StudentPanel/MyFavoraitNews";
import SecuritySetting from "../Pages/StudentPanel/SecuritySetting";
import LogOut from "../Pages/StudentPanel/LogOut";

function AppRoutes() {
  return (
    <Routes>
      {/* صفحه اصلی */}
      <Route path="/" element={<HomePage />} />

      {/* ورود */}
      <Route path="/login" element={<Login />} />
      <Route path="/login/step2" element={<LoginStep2 />} />

      {/* ثبت نام */}
      <Route path="/register" element={<VerifyCodeStep1 />} />
      <Route path="/register/step2" element={<VerifyCodeStep2 />} />
      <Route path="/register/step3" element={<VerifyCodeStep3 />} />

      {/* فراموشی رمز عبور */}
      <Route path="/reset-password" element={<ResetStep1 />} />
      <Route path="/reset-password/step2" element={<ResetStep2 />} />

      {/* دوره های آموزشی */}
      <Route path="/course" element={<Course />} />

      {/* درباره استادها */}
      <Route path="/teachersdetail" element={<TeachersDetail />} />

      {/* تماس با ما */}
      <Route path="/contactus" element={<ContactUs />} />

      {/* جزئیات اخبار */}
      <Route path="/newsdetail/:id" element={<NewsDetail />} />

      <Route path="/student" element={<StudentLayout />}>
        <Route index element={<Dashboard />} />

        <Route path="user-info" element={<GeneralInformation />} />
        <Route path="user-info2" element={<ChangeProfile />} />
        <Route path="user-info3" element={<Location />} />
        <Route path="user-info4" element={<SocialNetwork />} />

        <Route path="my-courses" element={<MyCourses />} />
        <Route path="reserved-courses" element={<ReservedCourses />} />
        <Route path="my-payments" element={<MyCoursesPayments />} />

        <Route path="my-courses-comments" element={<MyCoursesComments />} />
        <Route path="my-news-comments" element={<MyNewsComments />} />

        <Route path="favorite-courses" element={<MyFavoraitCourses />} />
        <Route path="favorite-news" element={<MyFavoraitNews />} />

        <Route path="security-settings" element={<SecuritySetting />} />
        <Route path="logout" element={<LogOut />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
