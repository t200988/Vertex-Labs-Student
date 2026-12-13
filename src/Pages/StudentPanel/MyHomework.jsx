
import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../../Api/axios";


import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { submitHomework } from "../../Api/homeworkApi";

function HomeworkCard({ homework }) {
  const [files, setFiles] = useState([]);

  const mutation = useMutation({
    mutationFn: submitHomework,
    onSuccess: () => {
      setFiles([]);
      alert("تکلیف با موفقیت ارسال شد.");
    },
    onError: (error) => {
      console.error(error);
      alert(
        error.response?.data?.message ||
        "ارسال تکلیف با خطا مواجه شد."
      );
    },
  });

  const handleSubmit = () => {
    if (files.length === 0) {
      alert("لطفاً ابتدا فایل تکلیف را انتخاب کنید.");
      return;
    }

    mutation.mutate({
      homeworkId: homework.homeWorkId,
      courseStudentId: homework.courseStudentId,
      files,
    });
  };

  const handleRemoveFile = (index) => {
  setFiles((prevFiles) =>
    prevFiles.filter((_, i) => i !== index)
  );
};

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800">
      <h2 className="font-bold text-gray-800 dark:text-white">
        {homework.hwTitle}
      </h2>

      <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-300">
        {homework.hwDescribe || "توضیحی ثبت نشده است."}
      </p>

      <div className="mt-5">
        <label className="mb-2 block text-sm text-gray-600 dark:text-gray-300">
          انتخاب فایل تکلیف
        </label>

        <input
          type="file"
          multiple
          onChange={(event) =>
            setFiles(Array.from(event.target.files || []))
          }
          className="block w-full text-sm text-gray-500 file:ml-3 file:rounded-lg file:border-0 file:bg-[#EEFFFC] file:px-4 file:py-2 file:text-[#008C78]"
        />
{files.length > 0 && (
  <ul className="mt-3 space-y-2">
    {files.map((file, index) => (
      <li
        key={`${file.name}-${index}`}
        className="flex items-center justify-between gap-3 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 dark:border-gray-700 dark:bg-gray-900"
      >
        <span className="min-w-0 truncate text-xs text-gray-600 dark:text-gray-300">
          {file.name}
        </span>

        <button
          type="button"
          onClick={() => handleRemoveFile(index)}
          title="حذف فایل"
          className="shrink-0 rounded-lg p-2 text-red-500 transition hover:bg-red-50 hover:text-red-700 dark:hover:bg-red-950"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 6h18" />
            <path d="M8 6V4h8v2" />
            <path d="m19 6-1 14H6L5 6" />
            <path d="M10 11v5" />
            <path d="M14 11v5" />
          </svg>
        </button>
      </li>
    ))}
  </ul>
)}

        <button
          type="button"
          onClick={handleSubmit}
          disabled={mutation.isPending}
          className="mt-4 rounded-lg bg-[#008C78] px-5 py-2.5 text-sm text-white transition hover:bg-[#007565] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {mutation.isPending ? "در حال ارسال..." : "ارسال تکلیف"}
        </button>
      </div>
    </div>
  );
}


function MyHomework() {
  const {
    data: homeworks = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["student-homeworks"],
    queryFn: async () => {
      const response = await axiosInstance.get(
        "/Session/StudentHomeworkList"
      );

      return response.data;
    },
  });

  const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return date;

    return new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(parsedDate);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-16 text-gray-500">
        در حال دریافت تکالیف...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center gap-4 py-16">
        <p className="text-red-500">
          دریافت تکالیف با خطا مواجه شد.
        </p>

        <button
          onClick={() => refetch()}
          className="rounded-lg bg-[#008C78] px-5 py-2 text-white"
        >
          تلاش مجدد
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-bold text-gray-800 dark:text-white">
          تکالیف من
        </h1>

        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          فهرست تکالیف دوره‌های شما
        </p>
      </div>

      {homeworks.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 p-10 text-center dark:border-gray-700">
          <p className="text-gray-500 dark:text-gray-400">
            هنوز تکلیفی برای شما ثبت نشده است.
          </p>
        </div>
      ) : (
<div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
  {homeworks.map((homework) => (
    <HomeworkCard
      key={homework.homeWorkId}
      homework={homework}
    />
  ))}
</div>
      )}
    </div>
  );
}

export default MyHomework;
