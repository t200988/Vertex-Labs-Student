import AuthLayout from "../../../components/auth/AuthLayout";
import FormInput from "../../../components/auth/FormInput";
import AuthButton from "../../../components/auth/AuthButton";
import { useState } from "react";
import Loading from "../../../components/auth/Loading";
import NotFound from "../../../components/auth/NotFound";

import verify1Image from "../../../assets/auth/rejister-1.png";

import { useNavigate } from "react-router-dom";

const VerifyCodeStep1 = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const goToPage = (path) => {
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
  };
  if (error) {
    return <NotFound />;
  }

  if (loading) {
    return <Loading />;
  }
  return (
    <AuthLayout image={verify1Image}>
      <div dir="rtl" className="w-full max-w-[400px]">
        {/* دکمه بازگشت */}
        <button
          type="button"
          className="mb-10 flex items-center gap-2 text-sm font-bold text-[#006B85]"
        >
          <span>←</span>
          بازگشت
        </button>

        {/* عنوان */}
        <h1 className="text-center text-2xl font-bold text-[#009E89]">
          ایجاد حساب کاربری
        </h1>

        <p className="mt-3 text-center text-sm text-gray-600">
          وارد کردن شماره تماس برای ایجاد حساب کاربری
        </p>

        {/* شماره تماس */}
        <div className="mt-8">
          <FormInput
            placeholder="شماره تماس خود را وارد کنید"
            icon={
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1Z" />
              </svg>
            }
          />
        </div>

        {/* ارسال کد */}
        <AuthButton onClick={() => goToPage("/register/step2")}>
          ارسال کد یکبار مصرف
        </AuthButton>

        {/* ورود به حساب */}
        <div className="mt-5 text-center text-sm">
          <span className="text-gray-600">حساب کاربری دارید؟</span>

          <span className="mr-1 font-bold text-[#009E89]">وارد شوید</span>
        </div>
      </div>
    </AuthLayout>
  );
};

export default VerifyCodeStep1;
