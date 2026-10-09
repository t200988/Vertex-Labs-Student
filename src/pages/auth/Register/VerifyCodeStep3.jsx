import { useState } from "react";
import { useNavigate } from "react-router-dom";

import AuthLayout from "../../../components/auth/AuthLayout";
import FormInput from "../../../components/auth/FormInput";
import AuthButton from "../../../components/auth/AuthButton";

import verify3Image from "../../../assets/auth/rejister-3.png";

const VerifyCodeStep3 = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = () => {
    if (
      email.trim() === "" ||
      password.trim() === "" ||
      confirmPassword.trim() === ""
    ) {
      alert("لطفاً تمام فیلدها را پر کنید.");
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

    // بعداً درخواست ثبت‌نام به API را اینجا اضافه می‌کنیم.
    alert("اطلاعات با موفقیت بررسی شد.");
  };

  return (
    <AuthLayout image={verify3Image}>
      <div dir="rtl" className="w-full max-w-[400px]">
        <button
          type="button"
          onClick={() => navigate("/register/step2")}
          className="mb-8 flex items-center gap-2 text-sm font-bold text-[#006B85]"
        >
          <span>←</span>
          بازگشت
        </button>

        <h1 className="text-center text-2xl font-bold text-[#009E89]">
          تکمیل اطلاعات
        </h1>

        <p className="mt-3 text-center text-sm text-gray-600">
          اطلاعات حساب کاربری خود را وارد کنید.
        </p>

        <div className="mt-6">
          <FormInput
            placeholder="ایمیل خود را وارد کنید"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            icon={
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            }
          />
        </div>

        <div className="mt-5">
          <FormInput
            placeholder="رمز عبور"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="mt-5">
          <FormInput
            placeholder="تکرار رمز عبور"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>

        <AuthButton onClick={handleRegister}>ثبت نام</AuthButton>

        <div className="mt-5 text-center text-sm">
          <span className="text-gray-600">حساب کاربری دارید؟</span>
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="mr-1 font-bold text-[#009E89]"
          >
            وارد شوید
          </button>
        </div>
      </div>
    </AuthLayout>
  );
};

export default VerifyCodeStep3;
