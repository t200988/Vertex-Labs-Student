import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import AuthLayout from "../../../components/auth/AuthLayout";
import AuthButton from "../../../components/auth/AuthButton";

import loginStep2Image from "../../../assets/Images/Auth/rejister-2.png";

import ThemeToggle from "../../../Components/Common/ThemeToggle"

function LoginStep2() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";

  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState(false);

  function handleChange(value, index) {
    if (!/^\d?$/.test(value)) {
      return;
    }

    const newCode = [...code];
    newCode[index] = value;

    setCode(newCode);
    setError(false);

    if (value !== "" && index < code.length - 1) {
      document.getElementById(`login-code-${index + 1}`)?.focus();
    }
  }

  function handleKeyDown(e, index) {
    if (e.key === "Backspace" && code[index] === "" && index > 0) {
      const newCode = [...code];
      newCode[index - 1] = "";

      setCode(newCode);

      document.getElementById(`login-code-${index - 1}`)?.focus();
    }
  }

  function handleSubmit() {
    if (code.some((digit) => digit === "")) {
      setError(true);
      return;
    }

    setError(false);

    // انتقال آزمایشی؛ تأیید واقعی کد هنوز پیاده‌سازی نشده است.
    navigate("/");
  }

  return (
    <AuthLayout image={loginStep2Image}>
      <div dir="rtl" className="w-full max-w-100">
        <div className="">
          <ThemeToggle />
        </div>
        <button
          type="button"
          onClick={() => navigate("/login")}
          className="mb-10 flex items-center gap-2 text-sm font-bold text-[#006B85]"
        >
          <span>←</span>
          بازگشت
        </button>

        <h1 className="text-center text-[20px] font-bold text-[#009E89]">
          ورود به حساب کاربری
        </h1>

        <p className="mt-3 text-center text-[12px] text-[#333333]">
          کد یک‌بارمصرف ارسال‌شده را وارد کنید.
        </p>

        {email && (
          <p dir="ltr" className="mt-3 text-center text-sm text-[#848484]">
            {email}
          </p>
        )}

        <div dir="ltr" className="mt-8 flex justify-center gap-2 sm:gap-3">
          {code.map((digit, index) => (
            <input
              key={index}
              id={`login-code-${index}`}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="h-11.25 w-11.25 rounded-xl border-2 border-transparent bg-[#F3F3F3] text-center text-xl outline-none transition-colors focus:border-[#009E89] sm:h-13.75 sm:w-13.75"
              aria-label={`رقم ${index + 1} کد ورود`}
            />
          ))}
        </div>

        {error && (
          <p className="mt-3 text-right text-xs text-[#FF3838]">
            لطفاً تمام رقم‌های کد را وارد کنید.
          </p>
        )}

        <div className="mt-6">
          <AuthButton onClick={handleSubmit}>تأیید کد یک‌بارمصرف</AuthButton>
        </div>
      </div>
    </AuthLayout>
  );
}

export default LoginStep2;
