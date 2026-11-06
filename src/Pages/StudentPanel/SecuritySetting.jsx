import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import useChangePassword from "../../hooks/Dashboard/useChangePassword";
import useSecurityInfo from "../../hooks/Dashboard/useSecurityInfo";
import { useEffect } from "react";
import useEditSecurity from "../../hooks/Dashboard/useEditSecurity";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";

const inputClass =
  "h-[40px] w-full rounded-[13px] border border-[#E8E8E8] bg-[#ffffff] px-3 pl-10 text-right text-[12px] text-black outline-none placeholder:text-[#929292] focus:border-[#008F7A] transition";

const labelClass = "mb-3 block text-[13px] font-medium text-black";

const PasswordField = ({
  id,
  label,
  placeholder,
  value,
  onChange,
  showPassword,
  onToggle,
  error,
}) => {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>

      <div className="relative">
        <input
          id={id}
          name={id}
          type={showPassword ? "text" : "password"}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          autoComplete="off"
          className={`${inputClass} ${
            error ? "border-red-500 focus:border-red-500" : ""
          }`}
        />

        <button
          type="button"
          onClick={onToggle}
          aria-label={showPassword ? "مخفی کردن رمز" : "نمایش رمز"}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[#888888] hover:text-[#008F7A]"
        >
          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
};

const passwordValidationSchema = Yup.object({
  currentPassword: Yup.string().required("رمز عبور فعلی را وارد کنید"),

  newPassword: Yup.string()
    .required("رمز عبور جدید را وارد کنید")
    .notOneOf(
      [Yup.ref("currentPassword")],
      "رمز عبور جدید باید با رمز فعلی متفاوت باشد",
    ),
});

const securityValidationSchema = Yup.object({
  securityPassword: Yup.string().when("twoStep", {
    is: true,
    then: (schema) =>
      schema.required("برای ذخیره تنظیمات، رمز عبور فعلی را وارد کنید"),
    otherwise: (schema) => schema,
  }),
});

const SecuritySettings = () => {
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showSecurity, setShowSecurity] = useState(false);

  const [twoStep, setTwoStep] = useState(false);
  const changePasswordMutation = useChangePassword();
  const { data, isLoading, error } = useSecurityInfo();
  const editSecurityMutation = useEditSecurity();
  const passwordFormik = useFormik({
    initialValues: {
      currentPassword: "",
      newPassword: "",
    },
    validationSchema: passwordValidationSchema,

    onSubmit: (values) => {
      changePasswordMutation.mutate(
        {
          oldPassword: values.currentPassword,
          newPassword: values.newPassword,
        },
        {
          onSuccess: () => {
            passwordFormik.resetForm();
            toast.success("رمز عبور با موفقیت تغییر کرد.");
          },
          onError: (error) => {
            toast.error(
              error.response?.data?.message || "تغییر رمز عبور ناموفق بود.",
            );
          },
        },
      );
    },
  });
  const securityFormik = useFormik({
    initialValues: {
      securityPassword: "",
      twoStep,
    },
    enableReinitialize: true,
    validationSchema: securityValidationSchema,

    onSubmit: (values) => {
      editSecurityMutation.mutate(
        {
          twoStepAuth: twoStep,
          recoveryEmail: data?.recoveryEmail ?? "",
          telegramUsername: data?.userTelegrams ?? "",
        },
        {
          onSuccess: (response) => {
            if (response?.success && !response?.message?.includes("اشتباه")) {
              toast.success("تنظیمات امنیتی با موفقیت ذخیره شد.");
            } else {
              toast.error(
                response?.message || "ذخیره تنظیمات امنیتی ناموفق بود.",
              );
            }
          },
          onError: (error) => {
            toast.error(
              error.response?.data?.message || "ذخیره تنظیمات ناموفق بود.",
            );
          },
        },
      );
    },
  });
  useEffect(() => {
    if (data) {
      setTwoStep(data.twoStepAuth);
    }
  }, [data]);

  console.log({ data, isLoading, error });
  console.log("recoveryEmail:", data?.recoveryEmail);
  console.log("userTelegrams:", data?.userTelegrams);

  return (
    <section dir="rtl" className="w-full rounded-[24px] bg-[#F3F4F6] px-6 py-6">
      {/* فرم تغییر رمز عبور */}
      <form onSubmit={passwordFormik.handleSubmit} cclassName="rounded-xl p-5">
        <div className="grid grid-cols-1 gap-x-9 gap-y-5 md:grid-cols-2">
          <PasswordField
            error={
              passwordFormik.touched.currentPassword &&
              passwordFormik.errors.currentPassword
            }
            id="currentPassword"
            label="رمز عبور فعلی"
            placeholder="رمز عبوری که در حال حاضر استفاده می‌کنید"
            value={passwordFormik.values.currentPassword}
            onChange={(value) =>
              passwordFormik.setFieldValue("currentPassword", value)
            }
            showPassword={showCurrent}
            onToggle={() => setShowCurrent((previous) => !previous)}
          />

          <PasswordField
            error={
              passwordFormik.touched.newPassword &&
              passwordFormik.errors.newPassword
            }
            id="newPassword"
            label="رمز عبور جدید"
            placeholder="رمز عبور شامل ارقام و حروف"
            value={passwordFormik.values.newPassword}
            onChange={(value) =>
              passwordFormik.setFieldValue("newPassword", value)
            }
            showPassword={showNew}
            onToggle={() => setShowNew((previous) => !previous)}
          />
        </div>

        <div className="mt-6 flex justify-start">
          <button
            disabled={
              changePasswordMutation.isPending || passwordFormik.isSubmitting
            }
            type="submit"
            className="h-[36px] rounded-[12px] bg-[#008F7A] px-4 text-[12px] text-white transition hover:bg-[#007866]"
          >
            {changePasswordMutation.isPending
              ? "در حال تغییر..."
              : "تغییر رمز عبور"}
          </button>
        </div>
      </form>

      {/* تنظیمات امنیتی */}
      <form
        onSubmit={securityFormik.handleSubmit}
        className="mt-8 rounded-xl p-5"
      >
        <div className="mt-8 w-full md:w-[calc(50%-18px)]">
          <PasswordField
            error={
              securityFormik.touched.securityPassword &&
              securityFormik.errors.securityPassword
            }
            id="securityPassword"
            label="رمز عبور فعلی"
            placeholder="رمز عبوری که در حال حاضر استفاده می‌کنید"
            value={securityFormik.values.securityPassword}
            onChange={(value) =>
              securityFormik.setFieldValue("securityPassword", value)
            }
            showPassword={showSecurity}
            onToggle={() => setShowSecurity((previous) => !previous)}
          />
        </div>

        {/* چک‌باکس مطابق فیگما */}
        <label className="mt-6 flex w-fit cursor-pointer items-center gap-3 text-[12px] font-normal text-black">
          <span className="text-[15px]">مایل به ورود دو مرحله‌ای هستم</span>
          <span className="relative flex h-5 w-5 shrink-0 items-center justify-center">
            <input
              type="checkbox"
              checked={twoStep}
              onChange={(event) => {
                setTwoStep(event.target.checked);
                securityFormik.setFieldValue("twoStep", event.target.checked);
              }}
              className="peer h-5 w-5 cursor-pointer appearance-none rounded-[7px] border border-[#C5C5C5] bg-transparent transition checked:border-[#008F7A] checked:bg-[#008F7A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#008F7A]"
            />

            {twoStep && (
              <svg
                viewBox="0 0 16 16"
                fill="none"
                className="pointer-events-none absolute h-3 w-3 text-white"
              >
                <path
                  d="M3 8L6.5 11L13 4.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </span>
        </label>

        <div className="mt-6 flex justify-start">
          <button
            disabled={
              editSecurityMutation.isPending || securityFormik.isSubmitting
            }
            type="submit"
            className="h-[36px] rounded-[12px] bg-[#008F7A] px-4 text-[12px] text-white transition hover:bg-[#007866]"
          >
            {editSecurityMutation.isPending
              ? "در حال ذخیره..."
              : "ذخیره تنظیمات امنیتی"}
          </button>
        </div>
      </form>
    </section>
  );
};

export default SecuritySettings;
