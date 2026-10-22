import { useState } from "react";
import { useNavigate } from "react-router-dom";

import AuthLayout from "../../../components/auth/AuthLayout";
import FormInput from "../../../components/auth/FormInput";
import AuthButton from "../../../components/auth/AuthButton";
import Loading from "../../../components/auth/Loading";
import NotFound from "../../../components/auth/NotFound";

import useSendVerifyMessage from "../../../hooks/auth/useSendVerifyMessage";

import verify1Image from "../../../assets/Images/Auth/rejister-1.png";
import ThemeToggle from "../../../Components/Common/ThemeToggle";

function VerifyCodeStep1() {
  const navigate = useNavigate();
  const sendVerifyMutation = useSendVerifyMessage();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState(false);
  const [serverError, setServerError] = useState("");

  function goToPage(path) {
    setLoading(true);
    setError(false);

    setTimeout(() => {
      if (!navigator.onLine) {
        setLoading(false);
        setError(true);
        return;
      }

      setLoading(false);
      navigate(path);
    }, 1500);
  }

  async function handleSendCode() {
    const trimmedEmail = email.trim();
    const isEmpty = trimmedEmail === "";

    setEmailError(isEmpty);
    setServerError("");

    if (isEmpty) {
      return;
    }

    try {
      const result = await sendVerifyMutation.mutateAsync({
        gmail: trimmedEmail,
      });

      if (result.data.success) {
        navigate("/register/step2", {
          state: { email: trimmedEmail },
        });
      } else {
        setServerError(result.data.message || "ارسال کد تأیید ناموفق بود.");
      }
    } catch (error) {
      setServerError(
        error.response?.data?.message || "ارسال کد انجام نشد. دوباره تلاش کن.",
      );
    }
  }

  if (error) {
    return <NotFound />;
  }

  if (loading) {
    return <Loading />;
  }

  return (
    <AuthLayout image={verify1Image}>
      <div dir="rtl" className="w-full max-w-100">
        <div className="">
          <ThemeToggle />
        </div>
        {/* دکمه بازگشت */}
        <button
          type="button"
          onClick={() => navigate("/login")}
          className="mb-10 flex items-center gap-2 text-sm font-bold text-[#006B85]"
        >
          <span>←</span>
          بازگشت
        </button>

        {/* عنوان */}
        <h1 className="text-center text-2xl font-bold text-[#009E89]">
          ایجاد حساب کاربری
        </h1>

        <p className="mt-3 text-center text-sm text-[#353535]">
          ایمیل خود را برای ایجاد حساب کاربری وارد کنید
        </p>

        {/* ایمیل */}
        <div className="mt-8">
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
                fill="currentColor"
              >
                <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
              </svg>
            }
          />
        </div>

        {/* خطای سرور */}
        {serverError && (
          <p className="mt-3 text-sm text-red-500" role="alert">
            {serverError}
          </p>
        )}

        {/* ارسال کد */}
        <AuthButton
          onClick={handleSendCode}
          disabled={sendVerifyMutation.isPending}
        >
          {sendVerifyMutation.isPending
            ? "در حال ارسال..."
            : "ارسال کد تأیید به ایمیل"}
        </AuthButton>

        {/* ورود به حساب */}
        <div className="mt-5 text-center text-sm">
          <span className="text-[#353535]">حساب کاربری دارید؟</span>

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
}

export default VerifyCodeStep1;
