import { Routes, Route } from "react-router-dom";

import HomePage from "../pages/auth/HomePage.jsx";

import Login from "../pages/auth/Login/Login";
import LoginStep2 from "../pages/auth/Login/LoginStep2";

import VerifyCodeStep1 from "../pages/auth/Register/VerifyCodeStep1";
import VerifyCodeStep2 from "../pages/auth/Register/VerifyCodeStep2";
import VerifyCodeStep3 from "../pages/auth/Register/VerifyCodeStep3";

import ResetStep1 from "../pages/auth/ResetPassword/ResetStep1";
import ResetStep2 from "../pages/auth/ResetPassword/ResetStep2";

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
    </Routes>
  );
}

export default AppRoutes;
