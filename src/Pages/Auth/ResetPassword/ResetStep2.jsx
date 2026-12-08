import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";

import AuthLayout from "../../../Components/auth/AuthLayout";
import FormInput from "../../../Components/auth/FormInput";
import AuthButton from "../../../Components/auth/AuthButton";

import reset2Image from "../../../assets/Images/Auth/reset-2.png";

const resetPasswordSchema = Yup.object({
  password: Yup.string()
    .required("رمز عبور الزامی است.")
    .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد."),

  confirmPassword: Yup.string()
    .required("تکرار رمز عبور الزامی است.")
    .oneOf([Yup.ref("password")], "رمزهای عبور یکسان نیستند."),
});
const ResetStep2 = () => {
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      password: "",
      confirmPassword: "",
    },
    validationSchema: resetPasswordSchema,

    onSubmit: (values) => {
      toast.success("اعتبارسنجی رمز عبور با موفقیت انجام شد.");
    },
  });

  return (
    <AuthLayout image={reset2Image}>
      <div dir="rtl" className="w-full max-w-100">
        <button
          type="button"
          onClick={() => navigate("/reset-password")}
          className="mb-10 flex items-center gap-2 text-sm font-bold text-[#006B85]"
        >
          <span>←</span>
          بازگشت
        </button>

        <h1 className="text-center text-2xl font-bold text-[#009E89]">
          فراموشی رمز عبور
        </h1>

        <p className="mt-3 text-center text-sm text-[#353535]">
          رمز عبور جدید برای خود تعیین کنید
        </p>
        <form onSubmit={formik.handleSubmit}>
          <div className="mt-8">
            <FormInput
              placeholder="رمز عبور جدید"
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={Boolean(
                formik.errors.password &&
                (formik.touched.password || formik.submitCount > 0),
              )}
              icon={
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="10" width="18" height="11" rx="2" />
                  <path d="M7 10V7a5 5 0 0 1 10 0v3" />
                </svg>
              }
            />
            {formik.touched.password && formik.errors.password && (
              <p className="mt-2 text-xs text-red-500">
                {formik.errors.password}
              </p>
            )}
          </div>

          <div className="mt-8">
            <FormInput
              placeholder="تکرار رمز عبور"
              name="confirmPassword"
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={Boolean(
                formik.errors.confirmPassword &&
                (formik.touched.confirmPassword || formik.submitCount > 0),
              )}
              icon={
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="10" width="18" height="11" rx="2" />
                  <path d="M7 10V7a5 5 0 0 1 10 0v3" />
                </svg>
              }
            />
            {formik.touched.confirmPassword &&
              formik.errors.confirmPassword && (
                <p className="mt-2 text-xs text-red-500">
                  {formik.errors.confirmPassword}
                </p>
              )}
          </div>

          <AuthButton type="submit">ثبت رمز عبور جدید</AuthButton>
        </form>
      </div>
    </AuthLayout>
  );
};

export default ResetStep2;
