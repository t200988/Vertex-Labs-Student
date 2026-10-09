import { useState } from "react";
import { useNavigate } from "react-router-dom";

import AuthLayout from "../../../components/auth/AuthLayout";
import AuthButton from "../../../components/auth/AuthButton";

import verify2Image from "../../../assets/auth/rejister-2.png";

const VerifyCodeStep2 = () => {
  const [code, setCode] = useState(["", "", "", "", ""]);
  const navigate = useNavigate();

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) {
      return;
    }

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    if (value !== "" && index < code.length - 1) {
      document.getElementById(`register-code-${index + 1}`)?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (code[index] === "" && index > 0) {
        const previousInput = document.getElementById(
          `register-code-${index - 1}`,
        );

        previousInput?.focus();

        const newCode = [...code];
        newCode[index - 1] = "";
        setCode(newCode);
      }
    }
  };

  return (
    <AuthLayout image={verify2Image}>
      <div dir="rtl" className="w-full max-w-[400px]">
        <button
          type="button"
          onClick={() => navigate("/register")}
          className="mb-8 flex items-center gap-2 text-sm font-bold text-[#006B85]"
        >
          <span>←</span>
          بازگشت
        </button>

        <h1 className="text-center text-2xl font-bold text-[#009E89]">
          تأیید شماره تماس
        </h1>

        <p className="mt-3 text-center text-sm leading-6 text-gray-600">
          کد ارسال شده به شماره تماس خود را وارد کنید.
        </p>

        <div dir="ltr" className="mt-8 flex justify-center gap-3">
          {code.map((digit, index) => (
            <input
              key={index}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(e.target.value, index)}
              id={`register-code-${index}`}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="h-[55px] w-[55px] rounded-xl border-2 border-transparent bg-[#F3F3F3] text-center text-xl outline-none transition-colors focus:border-[#009E89]"
              aria-label={`رقم ${index + 1} کد تأیید`}
            />
          ))}
        </div>

        <p className="mt-5 text-center text-sm text-gray-500">
          هنوز کد را دریافت نکرده‌اید؟
          <button type="button" className="mr-1 font-bold text-[#009E89]">
            ارسال مجدد
          </button>
        </p>

        <AuthButton
          onClick={() => {
            if (code.every((digit) => digit !== "")) {
              navigate("/register/step3");
            } else {
              alert("لطفاً کد تأیید را کامل وارد کنید.");
            }
          }}
        >
          تأیید رمز یکبار مصرف
        </AuthButton>
      </div>
    </AuthLayout>
  );
};

export default VerifyCodeStep2;
