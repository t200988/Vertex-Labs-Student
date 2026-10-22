import { useState } from "react";
import { useNavigate } from "react-router-dom";

import AuthLayout from "../../../components/auth/AuthLayout";
import FormInput from "../../../components/auth/FormInput";
import AuthButton from "../../../components/auth/AuthButton";
import Loading from "../../../components/auth/Loading";
import NotFound from "../../../components/auth/NotFound";
import useLogin from "../../../hooks/auth/useLogin";

import loginImage from "../../../assets/Images/Auth/login-image.png";
import ThemeToggle from "../../../Components/Common/ThemeToggle";

const Login = () => {
  console.log("LOGIN COMPONENT RENDERED");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const [emailError, setEmailError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [serverError, setServerError] = useState("");

  const navigate = useNavigate();
  const loginMutation = useLogin();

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

  const handleLogin = async () => {
    const emailIsEmpty = email.trim() === "";
    const passwordIsEmpty = password.trim() === "";

    setEmailError(emailIsEmpty);
    setPasswordError(passwordIsEmpty);
    setServerError("");

    if (emailIsEmpty || passwordIsEmpty) {
      return;
    }

    try {
      const response = await loginMutation.mutateAsync({
        phoneOrGmail: email.trim(),
        password,
        rememberMe,
      });

      if (response.data?.success) {
        localStorage.setItem("isLoggedIn", "true");
        window.dispatchEvent(new Event("auth-change"));
        navigate("/");
      } else {
        setServerError(
          response.data?.message || "ورود ناموفق بود. اطلاعات را بررسی کنید.",
        );
      }
    } catch (err) {
      setServerError(
        err.response?.data?.message ||
          "ورود انجام نشد. اطلاعات واردشده را بررسی کنید.",
      );
    }
  };

  if (error) {
    return <NotFound />;
  }

  if (loading) {
    return <Loading />;
  }

  return (
    <AuthLayout image={loginImage}>
      <div dir="rtl" className="w-full max-w-100">
        <div className="">
          <ThemeToggle />
        </div>
        <button
          type="button"
          onClick={() => goToPage("/")}
          className="mb-8 flex w-full items-center justify-start gap-2 text-[#006B85]"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3 3 10v10a1 1 0 0 0 1 1h6v-6h4v6h6a1 1 0 0 0 1-1V10l-9-7Z" />
          </svg>
          <span className="text-sm font-bold">صفحه اصلی</span>
        </button>
        <h1 className="text-2xl font-bold text-[#009E89]">
          ورود به حساب کاربری
        </h1>
        <div className="mt-6">
          <FormInput
            placeholder="ایمیل یا شماره تماس"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (e.target.value.trim() !== "") setEmailError(false);
            }}
            error={emailError}
            icon={
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0 2c-4.42 0-8 2.24-8 5v1h16v-1c0-2.76-3.58-5-8-5Z" />
              </svg>
            }
          />
        </div>
        <div className="mt-8">
          <FormInput
            placeholder="رمز عبور"
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (e.target.value.trim() !== "") setPasswordError(false);
            }}
            error={passwordError}
            icon={
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M17 8h-1V6a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2Zm-7-2a2 2 0 0 1 4 0v2h-4V6Zm7 12H7v-8h10v8Z" />
              </svg>
            }
          />
        </div>
        <div className="mt-3 flex items-center justify-between">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-[#353535]">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="peer hidden"
            />
            <span className="flex h-6 w-6 items-center justify-center rounded-[10px] border-2 border-[#009E89] transition-colors duration-200 peer-checked:bg-[#009E89]">
              {rememberMe && (
                <span className="text-xl font-bold text-white">✓</span>
              )}
            </span>
            مرا به خاطر بسپار
          </label>

          <button
            type="button"
            onClick={() => goToPage("/reset-password")}
            className="text-sm text-[#009E89]"
          >
            فراموشی رمز عبور
          </button>
        </div>
        {serverError && (
          <p className="mt-3 text-sm text-red-600">{serverError}</p>
        )}
        <AuthButton onClick={handleLogin}>
          {loginMutation.isPending ? "در حال ورود..." : "ورود به حساب کاربری"}
        </AuthButton>
        <div className="mt-5 text-center text-sm">
          <span className="text-[#353535]">حساب کاربری ندارید؟</span>
          <button
            type="button"
            onClick={() => goToPage("/register")}
            className="mr-1 font-bold text-[#009E89]"
          >
            ثبت نام
          </button>
        </div>
      </div>
    </AuthLayout>
  );
};

export default Login;
