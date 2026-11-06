import { Input } from "@heroui/react";
import { useFormik } from "formik";
import * as Yup from "yup";

const commentValidationSchema = Yup.object({
  title: Yup.string().trim().required("وارد کردن عنوان دیدگاه الزامی است"),

  comment: Yup.string().trim().required("وارد کردن متن دیدگاه الزامی است"),
});
const CommentForm = ({ onAddComment, isLoading }) => {
  const formik = useFormik({
    initialValues: {
      title: "",
      comment: "",
    },

    validationSchema: commentValidationSchema,

    onSubmit: async (values, { resetForm }) => {
      try {
        await onAddComment({
          title: values.title.trim(),
          describe: values.comment.trim(),
        });

        resetForm();
      } catch {
        //  sfghnn;
      }
    },
  });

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
            ? "border border-red-500"
            : ""
        }`}
        name="title"
        value={formik.values.title}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      />
      {formik.touched.title && formik.errors.title && (
        <p className="text-sm text-red-500">{formik.errors.title}</p>
      )}
      <h1 className="text-lg font-bold text-subtitle text-[#1E1E1E]">
        متن دیدگاه
      </h1>
      <textarea
        placeholder="متن دیدگاه خود را بنویسید"
        rows={5}
        className={`w-full rounded-xl bg-[#f0f1f3] p-4 outline-none ${
          formik.touched.comment && formik.errors.comment
            ? "border border-red-500"
            : "focus:ring-2 focus:ring-[#008C78]"
        }`}
        name="comment"
        value={formik.values.comment}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      />
      {formik.touched.comment && formik.errors.comment && (
        <p className="text-sm text-red-500">{formik.errors.comment}</p>
      )}
      <button
        type="submit"
        disabled={isLoading || formik.isSubmitting}
        className="w-fit rounded-xl bg-[#008C78] px-8 py-3 text-white transition-colors hover:bg-[#007563] disabled:opacity-50"
      >
        {isLoading ? "در حال ثبت..." : "ثبت دیدگاه"}
      </button>
    </form>
  );
};

export default CommentForm;
