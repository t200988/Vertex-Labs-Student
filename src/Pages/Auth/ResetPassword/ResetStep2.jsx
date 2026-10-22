import { useState } from "react";
import { useNavigate } from "react-router-dom";

import AuthLayout from "../../../components/auth/AuthLayout";
import FormInput from "../../../components/auth/FormInput";
import AuthButton from "../../../components/auth/AuthButton";

import reset2Image from "../../../assets/Images/Auth/reset-2.png";
import ThemeToggle from "../../../Components/Common/ThemeToggle";

const ResetStep2 = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  const handleResetPassword = () => {
    if (password.trim() === "" || confirmPassword.trim() === "") {
      alert("لطفاً هر دو فیلد را پر کنید.");
      return;
    }

    if (password.length < 8) {
      alert("رمز عبور باید حداقل ۸ کاراکتر باشد.");
      return;
    }

    if (password !== confirmPassword) {
      alert("رمزهای عبور یکسان نیستند.");
      return;
    }

    // اتصال API را بعداً اضافه می‌کنیم.
    alert("اعتبارسنجی رمز عبور با موفقیت انجام شد.");
  };

  return (
    <AuthLayout image={reset2Image}>
      <div dir="rtl" className="w-full max-w-100">
        <div className="">
          <ThemeToggle />
        </div>
        <button
          type="button"
          onClick={() => navigate("/reset-password")}
          className="mb-10 flex items-center gap-2 text-sm font-bold text-[#006B85]"
        >
          <span>←</span>
          بازگشت
        </button>

        <h1 className="text-center text-2xl font-bold text-[#009E89]">
          فراموشی رمز عبور
        </h1>

        <p className="mt-3 text-center text-sm text-[#353535]">
          رمز عبور جدید برای خود تعیین کنید
        </p>

        <div className="mt-8">
          <FormInput
            placeholder="رمز عبور جدید"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            icon={
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="10" width="18" height="11" rx="2" />
                <path d="M7 10V7a5 5 0 0 1 10 0v3" />
              </svg>
            }
          />
        </div>

        <div className="mt-8">
          <FormInput
            placeholder="تکرار رمز عبور"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            icon={
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="10" width="18" height="11" rx="2" />
                <path d="M7 10V7a5 5 0 0 1 10 0v3" />
              </svg>
            }
          />
        </div>

        <AuthButton onClick={handleResetPassword}>ثبت رمز عبور جدید</AuthButton>
      </div>
    </AuthLayout>
  );
};

export default ResetStep2;
