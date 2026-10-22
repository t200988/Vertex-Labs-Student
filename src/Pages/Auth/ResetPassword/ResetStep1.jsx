import { useState } from "react";
import { useNavigate } from "react-router-dom";

import AuthLayout from "../../../components/auth/AuthLayout";
import FormInput from "../../../components/auth/FormInput";
import AuthButton from "../../../components/auth/AuthButton";

import useForgetPassword from "../../../hooks/auth/useForgetPassword";
import reset1Image from "../../../assets/Images/Auth/reset-1.png";

import ThemeToggle from "../../../Components/Common/ThemeToggle";

function ResetStep1() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState(false);
  const [serverError, setServerError] = useState("");

  const navigate = useNavigate();
  const forgetPasswordMutation = useForgetPassword();

  async function handleContinue() {
    const trimmedEmail = email.trim();

    if (trimmedEmail === "") {
      setEmailError(true);
      return;
    }

    setEmailError(false);
    setServerError("");

    try {
      const result = await forgetPasswordMutation.mutateAsync({
        email: trimmedEmail,
        baseUrl: `${window.location.origin}/reset-password/step2`,
      });

      if (result.data.success) {
        navigate("/reset-password/step2", {
          state: { email: trimmedEmail },
        });
      } else {
        setServerError(result.data.message || "ارسال درخواست ناموفق بود.");
      }
    } catch (error) {
      setServerError(
        error.response?.data?.message ||
          error.response?.data?.errors?.[0]?.msg ||
          "ارسال درخواست انجام نشد. دوباره تلاش کنید.",
      );
    }
  }

  return (
    <AuthLayout image={reset1Image}>
      <div dir="rtl" className="flex h-full w-full max-w-100 flex-col">
        <div className="">
          <ThemeToggle />
        </div>
        {/* دکمه صفحه اصلی */}
        <div className="mt-15 flex w-full justify-start">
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
        <div className="mt-12.5 text-center">
          <h1 className="text-[20px] font-bold leading-7.5 text-[#009E89]">
            فراموشی رمز عبور
          </h1>

          <p className="mt-25 text-[12px] leading-5 text-[#353535]">
            ایمیل خود را برای تغییر رمز درخواست وارد کنید
          </p>
        </div>

        {/* ورودی ایمیل */}
        <div className="mt-7.5 w-full">
          <FormInput
            placeholder="ایمیل خود را وارد کنید"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setServerError("");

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

          {emailError && (
            <p className="mt-2 text-xs text-red-500">
              لطفاً ایمیل خود را وارد کنید.
            </p>
          )}
        </div>

        {/* خطای دریافتی از سرور */}
        {serverError && (
          <p className="mt-3 text-sm text-red-500" role="alert">
            {serverError}
          </p>
        )}

        {/* دکمه ارسال درخواست */}
        <div className="mt-3.75 w-full">
          <AuthButton
            onClick={handleContinue}
            disabled={forgetPasswordMutation.isPending}
          >
            {forgetPasswordMutation.isPending
              ? "در حال ارسال..."
              : "ارسال درخواست"}
          </AuthButton>
        </div>
      </div>
    </AuthLayout>
  );
}

export default ResetStep1;
