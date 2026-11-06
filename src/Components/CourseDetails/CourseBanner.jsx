// import React from 'react'
const CourseBanner = ({image , title}) => {
  return (
    <div className="flex mt-10">
        <img src={image}
        alt={title}
        className="block h-auto w-full object-cover"
        
        />
        
    </div>
  )
}

export default CourseBanner