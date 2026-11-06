// import React from 'react'
import { Tooltip } from "@heroui/react";
const CourseDescribtion = ({ discribtion }) => {
  return (
    <div className="flex flex-col gap-2 text-[#1E1E1E]">
      <h1 className="font-bold text-[18px] ">توضیحات</h1>
      {discribtion
        .filter((block) => block.type === "paragraph")
        .map((block) => (
          <Tooltip key={block.id} content={block.data.text} delay={300}>
            <p className="text-subtitle text-[#848484] font-normal leading-8 cursor-pointer">
              {block.data.text}
            </p>
          </Tooltip>
        ))}
    </div>
  );
};

export default CourseDescribtion;
