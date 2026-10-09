import { useState } from "react";
import { useNavigate } from "react-router-dom";

import AuthLayout from "../../../components/auth/AuthLayout";
import FormInput from "../../../components/auth/FormInput";
import AuthButton from "../../../components/auth/AuthButton";

import reset1Image from "../../../assets/auth/reset-1.png";

const ResetStep1 = () => {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState(false);

  const navigate = useNavigate();

  const handleContinue = () => {
    if (email.trim() === "") {
      setEmailError(true);
      return;
    }

    setEmailError(false);
    navigate("/reset-password/step2");
  };

  return (
    <AuthLayout image={reset1Image}>
      <div dir="rtl" className="flex h-full w-full max-w-[400px] flex-col">
        {/* دکمه صفحه اصلی */}
        <div className="mt-[60px] flex w-full justify-start">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-sm font-bold text-[#006B85]"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z" />
            </svg>
            <span>صفحه اصلی</span>
          </button>
        </div>

        {/* عنوان و توضیحات */}
        <div className="mt-[50px] text-center">
          <h1 className="text-[20px] font-bold leading-[30px] text-[#009E89]">
            فراموشی رمز عبور
          </h1>

          <p className="mt-[10px] text-[12px] leading-[20px] text-[#333333]">
            ایمیل خود را برای تغییر رمز درخواست وارد کنید
          </p>
        </div>

        {/* ورودی ایمیل */}
        <div className="mt-[30px] w-full">
          <FormInput
            placeholder="ایمیل خود را وارد کنید"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);

              if (e.target.value.trim() !== "") {
                setEmailError(false);
              }
            }}
            error={emailError}
            icon={
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
            }
          />
        </div>

        {/* دکمه ارسال درخواست */}
        <div className="mt-[15px] w-full">
          <AuthButton onClick={handleContinue}>ارسال درخواست</AuthButton>
        </div>
      </div>
    </AuthLayout>
  );
};

export default ResetStep1;
