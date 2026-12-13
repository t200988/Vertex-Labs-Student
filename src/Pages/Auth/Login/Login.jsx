import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";

import AuthLayout from "../../../Components/auth/AuthLayout";
import FormInput from "../../../Components/auth/FormInput";
import AuthButton from "../../../Components/auth/AuthButton";
import Loading from "../../../Components/auth/Loading";
import NotFound from "../../../Components/auth/NotFound";
import useLogin from "../../../hooks/auth/useLogin";
import { Link } from "react-router-dom";

import loginImage from "../../../assets/Images/Auth/login-image.png";

const loginSchema = Yup.object({
  email: Yup.string()
    .required("ایمیل یا شماره موبایل الزامی است.")
    .test(
      "email-or-phone",
      "ایمیل یا شماره موبایل معتبر نیست.",
      (value) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value || "") ||
        /^09\d{9}$/.test(value || ""),
    ),

  password: Yup.string().required("رمز عبور الزامی است."),
});
const Login = () => {
  console.log("LOGIN COMPONENT RENDERED");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const [rememberMe, setRememberMe] = useState(false);

  const navigate = useNavigate();
  const loginMutation = useLogin();
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    validationSchema: loginSchema,

    onSubmit: async (values) => {
      try {
        const response = await loginMutation.mutateAsync({
          phoneOrGmail: values.email.trim(),
          password: values.password,
          rememberMe,
        });

        if (response.data?.success) {
          const token = response.data.token;

          if (!token) {
            toast.error("توکن ورود دریافت نشد.");
            return;
          }

          localStorage.setItem("token", token);
          localStorage.setItem("isLoggedIn", "true");

          window.dispatchEvent(new Event("auth-change"));

          toast.success("با موفقیت وارد حساب کاربری شدید.");
          navigate("/");
        } else {
          toast.error(
            response.data?.message || "ورود ناموفق بود. اطلاعات را بررسی کنید.",
          );
        }
      } catch (err) {
        toast.error("ورود انجام نشد.", {
          description:
            err.response?.data?.message || "اطلاعات واردشده را بررسی کنید.",
        });
      }
    },
  });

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
    <AuthLayout image={loginImage}>
      <div dir="rtl" className="w-full max-w-100">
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
        <form onSubmit={formik.handleSubmit}>
          <div className="mt-6">
            <FormInput
              placeholder="ایمیل یا شماره تماس"
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={Boolean(formik.touched.email && formik.errors.email)}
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
            {formik.touched.email && formik.errors.email && (
              <p className="mt-1 text-xs text-red-500">{formik.errors.email}</p>
            )}
          </div>
          <div className="mt-8">
            <FormInput
              placeholder="رمز عبور"
              type="password"
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={Boolean(formik.touched.password && formik.errors.password)}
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
            {formik.touched.password && formik.errors.password && (
              <p className="mt-1 text-xs text-red-500">
                {formik.errors.password}
              </p>
            )}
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

          <AuthButton type="submit" disabled={loginMutation.isPending}>
            {loginMutation.isPending ? "در حال ورود..." : "ورود به حساب کاربری"}
          </AuthButton>
        </form>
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
        <Link to="https://vertex-labs-admin-sigma.vercel.app">
          <div>
            <button
              type="button"
              className="mr-40 font-bold cursor-pointer text-[#009E89]"
            >
              ادمین هستم
            </button>
          </div>
        </Link>
      </div>
    </AuthLayout>
  );
};

export default Login;
