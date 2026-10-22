import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import AuthLayout from "../../../components/auth/AuthLayout";
import AuthButton from "../../../components/auth/AuthButton";

import useVerifyMessage from "../../../hooks/auth/useVerifyMessage";
import useSendVerifyMessage from "../../../hooks/auth/useSendVerifyMessage";

import verify2Image from "../../../assets/Images/Auth/rejister-2.png";

import ThemeToggle from "../../../Components/Common/ThemeToggle";

function VerifyCodeStep2() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";

  const verifyMutation = useVerifyMessage();
  const resendMutation = useSendVerifyMessage();

  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) {
      return;
    }

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
    setServerError("");
    setSuccessMessage("");

    if (value !== "" && index < code.length - 1) {
      document.getElementById(`register-code-${index + 1}`)?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && code[index] === "" && index > 0) {
      const previousInput = document.getElementById(
        `register-code-${index - 1}`,
      );

      previousInput?.focus();

      const newCode = [...code];
      newCode[index - 1] = "";
      setCode(newCode);
    }
  };

  async function handleVerifyCode() {
    const verifyCode = code.join("");

    setServerError("");
    setSuccessMessage("");

    if (!email) {
      setServerError("ایمیل پیدا نشد؛ لطفاً دوباره ثبت‌نام را شروع کنید.");
      return;
    }

    if (code.some((digit) => digit === "")) {
      setServerError("لطفاً تمام رقم‌های کد تأیید را وارد کنید.");
      return;
    }

    try {
      const result = await verifyMutation.mutateAsync({
        gmail: email,
        verifyCode,
      });

      if (result.data.success) {
        navigate("/register/step3", {
          state: { email },
        });
      } else {
        setServerError(result.data.message || "کد تأیید صحیح نیست.");
      }
    } catch (error) {
      setServerError(
        error.response?.data?.message ||
          error.response?.data?.errors?.[0]?.msg ||
          "بررسی کد تأیید ناموفق بود. دوباره تلاش کن.",
      );
    }
  }

  async function handleResendCode() {
    setServerError("");
    setSuccessMessage("");

    if (!email) {
      setServerError("ایمیل پیدا نشد؛ به مرحله اول برگرد.");
      return;
    }

    try {
      const result = await resendMutation.mutateAsync({
        gmail: email,
      });

      if (result.data.success) {
        setCode(["", "", "", "", ""]);
        setSuccessMessage(result.data.message || "کد تأیید دوباره ارسال شد.");
      } else {
        setServerError(result.data.message || "ارسال مجدد کد ناموفق بود.");
      }
    } catch (error) {
      setServerError(
        error.response?.data?.message ||
          error.response?.data?.errors?.[0]?.msg ||
          "ارسال مجدد کد انجام نشد.",
      );
    }
  }

  return (
    <AuthLayout image={verify2Image}>
      <div dir="rtl" className="w-full max-w-100">
        <div className="">
          <ThemeToggle />
        </div>
        {/* دکمه بازگشت */}
        <button
          type="button"
          onClick={() => navigate("/register")}
          className="mb-8 flex items-center gap-2 text-sm font-bold text-[#006B85]"
        >
          <span>←</span>
          بازگشت
        </button>

        {/* عنوان */}
        <h1 className="text-center text-2xl font-bold text-[#009E89]">
          تأیید ایمیل
        </h1>

        <p className="mt-3 text-center text-sm leading-6 text-[#353535]">
          کد ارسال‌شده به ایمیل {email || "شما"} را وارد کنید.
        </p>

        {/* ورودی‌های کد */}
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
              className="h-13.75 w-13.75 rounded-xl border-2 border-transparent bg-[#F3F3F3] text-center text-xl outline-none transition-colors focus:border-[#009E89]"
              aria-label={`رقم ${index + 1} کد تأیید`}
            />
          ))}
        </div>

        {/* ارسال مجدد */}
        <p className="mt-5 text-center text-sm text-[#353535]">
          هنوز کد را دریافت نکرده‌اید؟
          <button
            type="button"
            onClick={handleResendCode}
            disabled={resendMutation.isPending}
            className="mr-1 font-bold text-[#009E89] disabled:opacity-50"
          >
            {resendMutation.isPending ? "در حال ارسال..." : "ارسال مجدد"}
          </button>
        </p>

        {/* پیام‌ها */}
        {serverError && (
          <p className="mt-3 text-center text-sm text-red-500" role="alert">
            {serverError}
          </p>
        )}

        {successMessage && (
          <p className="mt-3 text-center text-sm text-[#009E89]" role="status">
            {successMessage}
          </p>
        )}

        {/* تأیید کد */}
        <AuthButton
          onClick={handleVerifyCode}
          disabled={verifyMutation.isPending}
        >
          {verifyMutation.isPending ? "در حال بررسی..." : "تأیید کد یکبار مصرف"}
        </AuthButton>
      </div>
    </AuthLayout>
  );
}

export default VerifyCodeStep2;
