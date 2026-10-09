import { useState } from "react";
import { useNavigate } from "react-router-dom";

import AuthLayout from "../../../components/auth/AuthLayout";
import AuthButton from "../../../components/auth/AuthButton";
import loginStep2Image from "../../../assets/auth/rejister-2.png";

const LoginStep2 = () => {
  const [code, setCode] = useState(["", "", "", "", ""]);
  const [error, setError] = useState(false);

  const navigate = useNavigate();

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) {
      return;
    }

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    if (value !== "" && index < code.length - 1) {
      document.getElementById(`login-code-${index + 1}`)?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (code[index] === "" && index > 0) {
        const previousInput = document.getElementById(
          `login-code-${index - 1}`,
        );

        previousInput?.focus();

        const newCode = [...code];
        newCode[index - 1] = "";
        setCode(newCode);
      }
    }
  };

  const handleSubmit = () => {
    if (code.some((digit) => digit === "")) {
      setError(true);
      return;
    }

    setError(false);

    // فعلاً اتصال به API نداریم.
    alert("کد وارد شد؛ بررسی واقعی آن بعداً انجام می‌شود.");
  };

  return (
    <AuthLayout image={loginStep2Image}>
      <div dir="rtl" className="w-full max-w-[400px]">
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
          رمز یکبار مصرف ارسال شده را وارد کنید
        </p>

        <div dir="ltr" className="mt-8 flex justify-center gap-3">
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
              className="h-[55px] w-[55px] rounded-xl border-2 border-transparent bg-[#F3F3F3] text-center text-xl outline-none transition-colors focus:border-[#009E89]"
              aria-label={`رقم ${index + 1} کد ورود`}
            />
          ))}
        </div>

        {error && (
          <p className="mt-2 text-right text-[10px] text-[#FF3838]">
            پر کردن این فیلدها الزامی است!
          </p>
        )}

        <div className="mt-6">
          <AuthButton onClick={handleSubmit}>تایید رمز یکبار مصرف</AuthButton>
        </div>

        <p className="mt-5 text-center text-[11px] text-[#333333]" dir="ltr">
          01:23
        </p>
      </div>
    </AuthLayout>
  );
};

export default LoginStep2;
