
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../../Context/useTheme";

const CircularThemeToggle = () => {
  const { isDark, setIsDark } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setIsDark(!isDark)}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="cursor-pointer flex h-11 w-11 items-center justify-center rounded-full border border-[#008C78] bg-gray-200 text-orange-500 transition-all duration-300 hover:scale-110 hover:bg-orange-200 dark:bg-[#008C78] dark:text-white dark:hover:bg-gray-700"
    >
      <span
  key={isDark ? "moon" : "sun"}
  className="animate-[spin_0.5s_ease-in-out]"
>
  {isDark ? <Moon size={25} /> : <Sun size={25} />}
</span>
    </button>
  );
};

export default CircularThemeToggle;
