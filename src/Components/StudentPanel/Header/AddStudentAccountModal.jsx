import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { X, Eye, EyeOff, UserPlus } from "lucide-react";
import { toast } from "sonner";
import useAddAccount from "../../../hooks/multiAccount/useAddAccount";

const validationSchema = Yup.object({
  phoneOrGmail: Yup.string()
    .trim()
    .required("شماره موبایل یا ایمیل الزامی است"),

  password: Yup.string().required("رمز عبور الزامی است"),
});

const AddStudentAccountModal = ({ isOpen, onClose }) => {
  const [showPassword, setShowPassword] = useState(false);

  const queryClient = useQueryClient();
  const addAccountMutation = useAddAccount();

  const handleSubmit = (values) => {
    addAccountMutation.mutate(values, {
      onSuccess: (response) => {
        if (response?.success && response?.token) {
          localStorage.setItem("token", response.token);

          queryClient.clear();

          toast.success("حساب با موفقیت اضافه شد");

          onClose();
          window.location.reload();
        } else {
          toast.error("پاسخ دریافتی از سرور معتبر نیست");
        }
      },
      onError: () => {
        toast.error("افزودن حساب ناموفق بود");
      },
    });
  };

  if (!isOpen) return null;

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm"
      onClick={() => !addAccountMutation.isPending && onClose()}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#008C78]/10 text-[#008C78]">
              <UserPlus size={23} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-gray-800">
                افزودن حساب جدید
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                اتصال حساب دانشجویی دیگر
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={addAccountMutation.isPending}
            className="rounded-full p-2 text-gray-500 transition hover:bg-gray-100 disabled:opacity-50"
          >
            <X size={21} />
          </button>
        </div>

        <Formik
          initialValues={{
            phoneOrGmail: "",
            password: "",
            rememberMe: true,
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ errors, touched, values, setFieldValue }) => (
            <Form className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  شماره موبایل یا ایمیل
                </label>

                <Field name="phoneOrGmail">
                  {({ field }) => (
                    <input
                      {...field}
                      type="text"
                      placeholder="شماره موبایل یا ایمیل را وارد کنید"
                      className={`w-full rounded-xl border bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-[#008C78] focus:bg-white ${
                        touched.phoneOrGmail && errors.phoneOrGmail
                          ? "border-red-500"
                          : "border-gray-200"
                      }`}
                    />
                  )}
                </Field>

                {touched.phoneOrGmail && errors.phoneOrGmail && (
                  <p className="mt-2 text-xs text-red-500">
                    {errors.phoneOrGmail}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  رمز عبور
                </label>

                <div className="relative">
                  <Field name="password">
                    {({ field }) => (
                      <input
                        {...field}
                        type={showPassword ? "text" : "password"}
                        placeholder="رمز عبور را وارد کنید"
                        className={`w-full rounded-xl border bg-gray-50 px-4 py-3 pl-12 text-sm text-gray-800 outline-none transition focus:border-[#008C78] focus:bg-white ${
                          touched.password && errors.password
                            ? "border-red-500"
                            : "border-gray-200"
                        }`}
                      />
                    )}
                  </Field>

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-[#008C78]"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>

                {touched.password && errors.password && (
                  <p className="mt-2 text-xs text-red-500">{errors.password}</p>
                )}
              </div>

              <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-600">
                <input
                  type="checkbox"
                  checked={values.rememberMe}
                  onChange={(e) =>
                    setFieldValue("rememberMe", e.target.checked)
                  }
                  className="h-4 w-4 accent-[#008C78]"
                />
                مرا به خاطر بسپار
              </label>

              {addAccountMutation.isError && (
                <p className="rounded-xl bg-red-50 p-3 text-xs text-red-600">
                  افزودن حساب ناموفق بود. اطلاعات ورودی را بررسی کنید.
                </p>
              )}

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={addAccountMutation.isPending}
                  className="flex-1 rounded-xl border border-gray-200 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                >
                  انصراف
                </button>

                <button
                  type="submit"
                  disabled={addAccountMutation.isPending}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#008C78] py-3 text-sm font-medium text-white transition hover:bg-[#007565] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {addAccountMutation.isPending ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      در حال افزودن...
                    </>
                  ) : (
                    "افزودن حساب"
                  )}
                </button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default AddStudentAccountModal;
