// import React from 'react'
const Header = ({ result }) => {
  return (
    <div className="flex flex-col gap-8 items-center w-full">
   
        <nav className="text-smalSubtitle font-normal text-[#008C78] flex justify-center mt-15">
          {/* <Link to="/">صفحه اصلی</Link> */}
          <span className="mx-1">صفحه اصلی /</span>

          {/* <Link to="/courses">دوره‌ها</Link> */}
          <span className="mx-1">اخبار</span>
        </nav>
        <div className="flex gap-1">
          <h1 className="font-bold text-[#1E1E1E] text-[32px]">
            اخبار و مقالات
          </h1>
          <h2 className="font-normal text-[#848484] text-subtitle mt-3">
            ({result} نتیجه)
          </h2>
        </div>
    
    </div>
  );
};

export default Header;
