import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import AuthLayout from "../../../components/auth/AuthLayout";
import FormInput from "../../../components/auth/FormInput";
import AuthButton from "../../../components/auth/AuthButton";

import useRegister from "../../../hooks/auth/useRegister";
import verify3Image from "../../../assets/Images/Auth/rejister-3.png";

import ThemeToggle from "../../../Components/Common/ThemeToggle";

function VerifyCodeStep3() {
  const navigate = useNavigate();
  const location = useLocation();

  // ایمیل تأییدشده از مرحله دوم
  const email = location.state?.email || "";

  const registerMutation = useRegister();

  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [serverError, setServerError] = useState("");

  async function handleRegister() {
    setServerError("");

    if (!email) {
      setServerError(
        "ایمیل پیدا نشد؛ لطفاً مراحل ثبت‌نام را دوباره انجام دهید.",
      );
      return;
    }

    if (
      phoneNumber.trim() === "" ||
      password.trim() === "" ||
      confirmPassword.trim() === ""
    ) {
      setServerError("لطفاً تمام فیلدها را پر کنید.");
      return;
    }

    if (password.length < 8) {
      setServerError("رمز عبور باید حداقل ۸ کاراکتر باشد.");
      return;
    }

    if (password !== confirmPassword) {
      setServerError("رمزهای عبور یکسان نیستند.");
      return;
    }

    try {
      const result = await registerMutation.mutateAsync({
        gmail: email,
        phoneNumber: phoneNumber.trim(),
        password,
      });

      if (result.data.success) {
        navigate("/");
      } else {
        setServerError(result.data.message || "ثبت‌نام انجام نشد.");
      }
    } catch (error) {
      setServerError(
        error.response?.data?.message ||
          error.response?.data?.errors?.[0]?.msg ||
          "ارتباط با سرور برقرار نشد. دوباره تلاش کنید.",
      );
    }
  }

  return (
    <AuthLayout image={verify3Image}>
      <div dir="rtl" className="w-full max-w-100">
        <div className="">
          <ThemeToggle />
        </div>
        <button
          type="button"
          onClick={() => navigate("/register/step2", { state: { email } })}
          className="mb-8 flex items-center gap-2 text-sm font-bold text-[#006B85]"
        >
          <span>←</span>
          بازگشت
        </button>

        <h1 className="text-center text-2xl font-bold text-[#009E89]">
          تکمیل اطلاعات
        </h1>

        <p className="mt-3 text-center text-sm text-[#353535]">
          اطلاعات حساب کاربری خود را وارد کنید.
        </p>

        <p className="mt-4 text-center text-sm text-[#353535]">
          ایمیل تأییدشده:{" "}
          <span className="font-medium text-[#009E89]" dir="ltr">
            {email || "یافت نشد"}
          </span>
        </p>

        <div className="mt-6">
          <FormInput
            placeholder="شماره موبایل"
            type="tel"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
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

        {serverError && (
          <p className="mt-4 text-sm text-red-500" role="alert">
            {serverError}
          </p>
        )}

        <AuthButton
          onClick={handleRegister}
          disabled={registerMutation.isPending}
        >
          {registerMutation.isPending ? "در حال ثبت‌نام..." : "ثبت نام"}
        </AuthButton>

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

export default VerifyCodeStep3;
