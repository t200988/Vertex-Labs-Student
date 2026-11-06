import { useState, useEffect } from "react";
import { MoveUp } from "lucide-react";

const BackToTop = () => {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowButton(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      onClick={scrollToTop}
      aria-label="بازگشت به بالای صفحه"
      className={`fixed bottom-7 right-7 z-50 flex h-13 w-13 items-center justify-center rounded-2xl bg-[#008C78] text-white shadow-xl shadow-[#008C78]/30 cursor-pointer transition-all duration-500 ease-in-out hover:-translate-y-2 hover:scale-110 hover:bg-[#007563] active:scale-95 ${
        showButton
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-5 opacity-0"
      }`}
    >
      <MoveUp size={20} strokeWidth={4} />
    </button>
  );
};

export default BackToTop;
