const generateCourseInsight = async (title, description) => {
  const response = await fetch("http://localhost:3001/api/course-insight", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title,
      description,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "خطا در دریافت پاسخ هوش مصنوعی");
  }

  return data.content;
};

export default generateCourseInsight;