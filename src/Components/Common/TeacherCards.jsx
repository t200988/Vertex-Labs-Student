import TeacherCard from "./TeacherCard";
import { useQuery } from "@tanstack/react-query";
import { getTeachers } from "../../Api/teachers";
import teacher1 from "../../assets/Images/Rectangle 56.png";
import teacher2 from "../../assets/Images/Rectangle 58.png";
import teacher3 from "../../assets/Images/Rectangle 60.png";
import teacher4 from "../../assets/Images/Rectangle 39.jpg";

import Loading from "../auth/Loading";
import NotFound from "../auth/NotFound";
import { Link } from "react-router-dom";
import { useEffect } from "react";

const teachers = [
  {
    id: 2,
    image: teacher3,
    name: "خانم لینا سیمون",
    coursesCount: 15,
    articlesCount: 5,
  },
  {
    id: 3,
    image: teacher2,
    name: "مهندس ترنر میجی",
    coursesCount: 5,
    articlesCount: 0,
  },
  {
    id: 4,
    image: teacher1,
    name: "دکتر محمد حسین بحرالعلومی",
    coursesCount: 12,
    articlesCount: 3,
  },
  {
    id: 5,
    image: teacher1,
    name: "دکتر محمد حسین بحرالعلومی",
    coursesCount: 12,
    articlesCount: 3,
  },
  {
    id: 6,
    image: teacher3,
    name: "خانم لینا سیمون",
    coursesCount: 15,
    articlesCount: 5,
  },
  {
    id: 7,
    image: teacher2,
    name: "مهندس ترنر میجی",
    coursesCount: 5,
    articlesCount: 0,
  },
  {
    id: 8,
    image: teacher1,
    name: "دکتر محمد حسین بحرالعلومی",
    coursesCount: 12,
    articlesCount: 3,
  },
  {
    id: 9,
    image: teacher1,
    name: "دکتر محمد حسین بحرالعلومی",
    coursesCount: 12,
    articlesCount: 3,
  },
  {
    id: 10,
    image: teacher3,
    name: "خانم لینا سیمون",
    coursesCount: 15,
    articlesCount: 5,
  },
  {
    id: 11,
    image: teacher2,
    name: "مهندس ترنر میجی",
    coursesCount: 5,
    articlesCount: 0,
  },
  {
    id: 12,
    image: teacher1,
    name: "دکتر محمد حسین بحرالعلومی",
    coursesCount: 12,
    articlesCount: 3,
  },
  {
    id: 13,
    image: teacher1,
    name: "دکتر محمد حسین بحرالعلومی",
    coursesCount: 12,
    articlesCount: 3,
  },
  {
    id: 14,
    image: teacher3,
    name: "خانم لینا سیمون",
    coursesCount: 15,
    articlesCount: 5,
  },
  {
    id: 15,
    image: teacher2,
    name: "مهندس ترنر میجی",
    coursesCount: 5,
    articlesCount: 0,
  },
  {
    id: 16,
    image: teacher1,
    name: "دکتر محمد حسین بحرالعلومی",
    coursesCount: 12,
    articlesCount: 3,
  },
];

const TeacherCards = ({
  submittedSearch = "",
  rowsPerPage = null,
  currentPage = 1,
  setTotalTeachers,
}) => {
  const { data, isPending, isError } = useQuery({
    queryKey: ["teachers"],
    queryFn: getTeachers,
    staleTime: 60000,
  });
  console.log("Teachers API:", data);

  // تبدیل اطلاعات API به ساختار یکسان
  const apiTeachers = (data || []).map((teacher) => ({
    id: teacher.teacherId,
    image: teacher.pictureAddress || teacher4,
    name: teacher.fullName,
    coursesCount: teacher.courseCounts,
    articlesCount: teacher.articlesCount,
    linkedin: teacher.linkdinProfileLink,
  }));

  // ترکیب اساتید واقعی و نمونه
  // ترکیب اساتید API و فیک
  const originalTeachers = [...apiTeachers, ...teachers];

  // ساخت 16 کارت برای تست
  const allTeachers = originalTeachers.map((teacher) => ({
    ...teacher,
    id: teacher.teacherId ?? teacher.id,
  }));

  // جستجو روی تمام 16 کارت
  const filteredTeachers = allTeachers.filter((teacher) =>
    (teacher.name || "")
      .toLowerCase()
      .includes(submittedSearch.trim().toLowerCase()),
  );

  useEffect(() => {
    setTotalTeachers?.(filteredTeachers.length);
  }, [filteredTeachers.length, setTotalTeachers]);

  // محدود کردن تعداد نمایش
  const pageSize = rowsPerPage || 16;

  const startIndex = (currentPage - 1) * pageSize;

  const visibleTeachers = filteredTeachers.slice(
    startIndex,
    startIndex + pageSize,
  );

  if (isPending) {
    return <Loading />;
  }

  if (isError) {
    return <NotFound />;
  }

  return (
    <section dir="rtl" className="mx-auto w-full max-w-7xl px-6 py-10">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {visibleTeachers.map((teacher) => (
          <Link
            key={teacher.id}
            to={`/teachersdetail/${teacher.id}`}
            className="block h-full"
          >
            <TeacherCard
              image={teacher.image}
              name={teacher.name}
              coursesCount={teacher.coursesCount}
              articlesCount={teacher.articlesCount}
              linkedin={teacher.linkedin}
            />
          </Link>
        ))}
      </div>
    </section>
  );
};

export default TeacherCards;
