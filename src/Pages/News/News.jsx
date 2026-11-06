import Navbar from "../../Components/Layout/Navbar";
import Header from "../../Components/News/Header";
import NewsCards from "../../Components/Common/NewsCards";
import Footer from "../../Components/Layout/Footer";
import StatusBarNews from "../../Components/News/StatusBarNews";
import CheckBoxNews from "../../Components/News/CheckBoxNews";
import Pagination from "../../Components/Common/Pagination";
import BackToTop from "../../Components/Common/BackToTop";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getNews } from "../../Api/news";

const News = () => {
  const [activeTab, setActiveTab] = useState("details");
  const [search, setSearch] = useState("");
  const [resultsCount, setResultsCount] = useState(0);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sortBy, setSortBy] = useState("newest");

  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(resultsCount / rowsPerPage);

  // دریافت اخبار از API
  const { data } = useQuery({
    queryKey: ["news"],
    queryFn: getNews,
    staleTime: 60000,
  });

  // استخراج دسته‌بندی‌های غیرتکراری
  const categories = [
    ...new Set(
      (data?.news ?? []).map((item) => item.newsCatregoryName).filter(Boolean),
    ),
  ];

  return (
    <div dir="rtl">
      <Navbar />

      <Header result={resultsCount} />

      <StatusBarNews
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        search={search}
        setSearch={setSearch}
        sortBy={sortBy}
        setSortBy={setSortBy}
        rowsPerPage={rowsPerPage}
        setRowsPerPage={setRowsPerPage}
        setCurrentPage={setCurrentPage}
      />

      <div className="mx-auto mt-8 flex w-full max-w-[1440px] flex-col items-stretch gap-6 px-3 sm:px-6 lg:mt-0 lg:flex-row">
        {/* Category Filters */}
        <div className="w-full min-w-0 lg:w-[21%] lg:shrink-0">
          <CheckBoxNews
            categories={categories}
            selectedCategories={selectedCategories}
            setSelectedCategories={(value) => {
              setSelectedCategories(value);
              setCurrentPage(1);
            }}
          />
        </div>

        {/* News Cards - Grid / List */}
        <div className="min-w-0 flex-1 w-full">
          <NewsCards
            search={search}
            selectedCategories={selectedCategories}
            onResultsChange={setResultsCount}
            view={activeTab === "reviews" ? "list" : "grid"}
            sortBy={sortBy}
            rowsPerPage={rowsPerPage}
            currentPage={currentPage}
          />
        </div>
      </div>

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        totalPages={totalPages}
      />
      <BackToTop />
      <Footer />
    </div>
  );
};

export default News;
