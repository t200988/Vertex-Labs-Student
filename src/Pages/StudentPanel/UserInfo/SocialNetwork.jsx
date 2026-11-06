import { useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";
import useProfileInfo from "../../../hooks/Dashboard/useProfileInfo";
import useUpdateProfileInfo from "../../../hooks/Dashboard/useUpdateProfileInfo";
import createProfileFormData from "../../../Utils/profileFormData";

const socialValidationSchema = Yup.object({
  email: Yup.string().email("فرمت ایمیل معتبر نیست."),
  telegram: Yup.string().matches(
    /^(@?[A-Za-z0-9_]{5,32}|(https?:\/\/)?(www\.)?t\.me\/[A-Za-z0-9_]{5,32}\/?)?$/,
    "لینک تلگرام معتبر نیست.",
  ),

  linkedin: Yup.string().matches(
    /^(https?:\/\/)?(www\.)?linkedin\.com\/in\/[A-Za-z0-9_-]+\/?$/,
    "لینک لینکدین معتبر نیست.",
  ),
});
const SocialNetwork = ({ birthDay }) => {
  const updateProfile = useUpdateProfileInfo();
  const { data } = useProfileInfo();
  const socialFormik = useFormik({
    initialValues: {
      email: "",
      telegram: "",
      linkedin: "",
    },

    validationSchema: socialValidationSchema,

    onSubmit: async (values) => {
      const formData = createProfileFormData(
        {
          LinkedinProfile: values.linkedin,
          TelegramLink: values.telegram,
        },
        birthDay,
      );

      try {
        await updateProfile.mutateAsync(formData);

        toast.success("اطلاعات با موفقیت ذخیره شد.", {
          description: "شبکه‌های اجتماعی شما به‌روزرسانی شدند.",
        });
      } catch (error) {
        console.error(error.response?.data || error.message);

        toast.error("ذخیره اطلاعات ناموفق بود.", {
          description: "لطفاً دوباره تلاش کنید.",
        });
      }
    },
  });
  useEffect(() => {
    if (data) {
      socialFormik.setValues({
        email: data.email ?? "",
        telegram: data.telegramLink ?? "",
        linkedin: data.linkedinProfile ?? "",
      });
    }
  }, [data]);

  const inputClass =
    "h-[42px] w-full bg-[#ffffff] rounded-[13px] border border-[#E8E8E8] px-3 text-right text-[14px] text-black outline-none placeholder:text-[#929292] focus:border-[#008F7A] transition";

  const labelClass = "mb-2 block text-[14px] font-medium text-black";

  return (
    <form
      dir="rtl"
      onSubmit={socialFormik.handleSubmit}
      className="mt-6 grid grid-cols-1 gap-x-9 gap-y-5 md:grid-cols-2"
    >
      <div>
        <label htmlFor="email" className={labelClass}>
          ایمیل
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={socialFormik.values.email}
          onChange={socialFormik.handleChange}
          onBlur={socialFormik.handleBlur}
          placeholder="example@gmail.com"
          className={`${inputClass} ${
            (socialFormik.touched.email || socialFormik.submitCount > 0) &&
            socialFormik.errors.email
              ? "border-red-500"
              : ""
          }`}
        />
        {(socialFormik.touched.email || socialFormik.submitCount > 0) &&
          socialFormik.errors.email && (
            <p className="mt-1 text-sm text-red-500">
              {socialFormik.errors.email}
            </p>
          )}
      </div>

      <div>
        <label htmlFor="telegram" className={labelClass}>
          تلگرام
        </label>
        <input
          id="telegram"
          name="telegram"
          value={socialFormik.values.telegram}
          onChange={socialFormik.handleChange}
          onBlur={socialFormik.handleBlur}
          placeholder="t.me/example"
          className={`${inputClass} ${
            (socialFormik.touched.telegram || socialFormik.submitCount > 0) &&
            socialFormik.errors.telegram
              ? "border-red-500"
              : ""
          }`}
        />
        {(socialFormik.touched.telegram || socialFormik.submitCount > 0) &&
          socialFormik.errors.telegram && (
            <p className="mt-1 text-sm text-red-500">
              {socialFormik.errors.telegram}
            </p>
          )}
      </div>

      <div>
        <label htmlFor="linkedin" className={labelClass}>
          لینکدین
        </label>
        <input
          id="linkedin"
          name="linkedin"
          value={socialFormik.values.linkedin}
          onChange={socialFormik.handleChange}
          onBlur={socialFormik.handleBlur}
          placeholder="linkedin"
          className={`${inputClass} ${
            (socialFormik.touched.linkedin || socialFormik.submitCount > 0) &&
            socialFormik.errors.linkedin
              ? "border-red-500"
              : ""
          }`}
        />
        {(socialFormik.touched.linkedin || socialFormik.submitCount > 0) &&
          socialFormik.errors.linkedin && (
            <p className="mt-1 text-sm text-red-500">
              {socialFormik.errors.linkedin}
            </p>
          )}
      </div>

      <div>
        <button
          type="submit"
          disabled={updateProfile.isPending}
          className=" relative right-0 top-0 md:absolute md:right-108.5 md:top-105 h-[42px] rounded-[13px] bg-[#008F7A] px-5 text-[14px] text-white transition hover:bg-[#007866]"
        >
          {updateProfile.isPending ? "در حال ذخیره..." : "ویرایش اطلاعات"}
        </button>
      </div>
    </form>
  );
};

export default SocialNetwork;
