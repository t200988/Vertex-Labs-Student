import AppButton from "../Common/AppButton";
import { useTheme } from "../../Context/useTheme";
import { Sun, Moon } from "lucide-react";
const ThemeToggle = () => {
  const { isDark, setIsDark } = useTheme();

  return (
    <div>
      <AppButton
        onClick={() => setIsDark(!isDark)}
        className="w-14 h-7 p-1! flex items-center justify-between rounded-full border-2 border-orange-400 px-1"
      >
        {isDark ? (
          <Moon
            size={18}
            className={`"shrink-0 text-orange-400 transition-transform duration-300 ${isDark ? "-translate-x-6" : "translate-x-4"}`}
          />
        ) : (
          <Sun size={18} className="shrink-0 text-orange-400" />
        )}
        <span
          className={`h-4 w-4 rounded-full border border-orange-400 bg-orange-200 transition-transform duration-300 ${
            isDark ? "translate-x-7" : "translate-x-1"
          }`}
        />
      </AppButton>
    </div>
  );
};

export default ThemeToggle;
