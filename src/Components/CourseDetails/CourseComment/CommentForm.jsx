import { Input } from "@heroui/react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useState } from "react";
import { toast } from "sonner";

const validationSchema = Yup.object({
  title: Yup.string().trim().required("وارد کردن عنوان دیدگاه الزامی است"),
  comment: Yup.string().trim().required("وارد کردن متن دیدگاه الزامی است"),
});

const CommentForm = ({ onAddComment, isLoading }) => {
  const formik = useFormik({
    initialValues: {
      title: "",
      comment: "",
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      setSubmitError(false);

      try {
        await onAddComment({
          title: values.title.trim(),
          describe: values.comment.trim(),
        });

        toast.success(
          "دیدگاه شما با موفقیت ثبت شد و درصورت تایید نمایش داده میشود",
        );

        resetForm();
      } catch (error) {
        console.error("Comment Error:", error);

        toast.error("ثبت دیدگاه ناموفق بود");

        setSubmitError(true);
      }
    },
  });
  const [submitError, setSubmitError] = useState(false);

  return (
    <form
      dir="rtl"
      onSubmit={formik.handleSubmit}
      className="flex w-full flex-col gap-5"
    >
      <Input
        label="عنوان دیدگاه"
        placeholder="عنوان دیدگاه خود را بنویسید"
        variant="flat"
        labelPlacement="outside"
        radius="lg"
        className={`bg-[#f0f1f3] ${
          formik.touched.title && formik.errors.title
            ? "border border-red-500 text-red-500"
            : "focus:ring-[#008C78]"
        }`}
        value={formik.values.title}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        name="title"
      />
      {formik.touched.title && formik.errors.title && (
        <p className="text-xs text-red-500">{formik.errors.title}</p>
      )}

      <h1 className="text-lg font-bold text-subtitle text-[#1E1E1E]">
        متن دیدگاه
      </h1>

      <textarea
        placeholder="متن دیدگاه خود را بنویسید"
        name="comment"
        rows={5}
        className={`w-full rounded-xl bg-[#f0f1f3] p-4 outline-none focus:ring-2 ${
          formik.touched.comment && formik.errors.comment
            ? "border border-red-500 text-red-500"
            : "focus:ring-[#008C78]"
        }`}
        value={formik.values.comment}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      />
      {formik.touched.comment && formik.errors.comment && (
        <p className="text-xs text-red-500">{formik.errors.comment}</p>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="w-fit rounded-xl cursor-pointer bg-[#008C78] px-8 py-3 text-white transition-colors hover:bg-[#007563] disabled:opacity-50"
      >
        {isLoading ? "در حال ثبت..." : "ثبت دیدگاه"}
      </button>
      {submitError && (
        <p className="text-xs text-red-500">ثبت دیدگاه ناموفق بود</p>
      )}
    </form>
  );
};

export default CommentForm;
