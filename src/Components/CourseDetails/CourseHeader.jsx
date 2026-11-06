// import React from 'react'

const CourseHeader = ({title}) => {
  return (
    <div className="mt-10">
         <nav className="mb-4 text-smalSubtitle text-[#008C78] flex justify-center">
        {/* <Link to="/">صفحه اصلی</Link> */}
        <span className="mx-1">صفحه اصلی /</span>

        {/* <Link to="/courses">دوره‌ها</Link> */}
        <span className="mx-1">دوره های آموزشی /</span>

        <span className="mx-1">{title}</span>
      </nav>

      <h1 className="text-heading font-bold text-[#1E1E1E] flex justify-center">
        {title}
      </h1>
    </div>
  )
}

export default CourseHeader