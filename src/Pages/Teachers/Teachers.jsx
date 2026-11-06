import { useState } from "react";

import Header from "../../Components/Teachers/Header";
import Navbar from "../../Components/Layout/Navbar";
import TeacherCards from "../../Components/Common/TeacherCards";
import Pagination from "../../Components/Common/Pagination";
import Footer from "../../Components/Layout/Footer";

const Teachers = () => {
  const [search, setSearch] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");

  const [rowsPerPage, setRowsPerPage] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalTeachers, setTotalTeachers] = useState(0);
  const totalPages = Math.ceil(totalTeachers / (rowsPerPage || 16));

  return (
    <div dir="rtl">
      <Navbar />

      <Header
        search={search}
        setSearch={setSearch}
        setSubmittedSearch={setSubmittedSearch}
        rowsPerPage={rowsPerPage}
        setRowsPerPage={(value) => {
          setRowsPerPage(value);
          setCurrentPage(1);
        }}
      />

      <TeacherCards
        submittedSearch={submittedSearch}
        rowsPerPage={rowsPerPage}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        setTotalTeachers={setTotalTeachers}
      />

      <Pagination
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        totalPages={totalPages}
      />

      <Footer />
    </div>
  );
};

export default Teachers;
