import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";

import AuthLayout from "../../../Components/auth/AuthLayout";
import FormInput from "../../../Components/auth/FormInput";
import AuthButton from "../../../Components/auth/AuthButton";

import useSendVerifyMessage from "../../../hooks/auth/useSendVerifyMessage";

import verify1Image from "../../../assets/Images/Auth/rejister-1.png";

const verifyEmailSchema = Yup.object({
  email: Yup.string()
    .trim()
    .required("وارد کردن ایمیل الزامی است.")
    .email("فرمت ایمیل معتبر نیست."),
});
function VerifyCodeStep1() {
  const navigate = useNavigate();
  const sendVerifyMutation = useSendVerifyMessage();
  const formik = useFormik({
    initialValues: {
      email: "",
    },

    validationSchema: verifyEmailSchema,

    onSubmit: async (values) => {
      const trimmedEmail = values.email.trim();

      try {
        const result = await sendVerifyMutation.mutateAsync({
          gmail: trimmedEmail,
        });

        if (result.data.success) {
          toast.success("کد تأیید ارسال شد.", {
            description: "ایمیل خود را بررسی کنید.",
          });

          navigate("/register/step2", {
            state: { email: trimmedEmail },
          });
        } else {
          toast.error("ارسال کد تأیید ناموفق بود.", {
            description: result.data.message || "لطفاً دوباره تلاش کنید.",
          });
        }
      } catch (error) {
        console.error(error.response?.data || error.message);

        toast.error("ارسال کد انجام نشد.", {
          description:
            error.response?.data?.message || "لطفاً دوباره تلاش کنید.",
        });
      }
    },
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      <AuthLayout image={verify1Image}>
        <div dir="rtl" className="w-full max-w-100">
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
              name="email"
              placeholder="ایمیل خود را وارد کنید"
              type="email"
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
                  <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
                </svg>
              }
            />
            {formik.touched.email && formik.errors.email && (
              <p className="mt-2 text-sm text-red-500">{formik.errors.email}</p>
            )}
          </div>

          {/* ارسال کد */}
          <AuthButton type="submit" disabled={sendVerifyMutation.isPending}>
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
    </form>
  );
}

export default VerifyCodeStep1;
