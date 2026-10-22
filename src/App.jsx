<<<<<<< HEAD
import "./App.css";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./Routes/AppRoutes";
function App() {
  return (
    <>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    
    </>
=======
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import { useEffect, useState } from "react";

function App() {
  const [themeSite, setThemeSite] = useState(
    () => localStorage.getItem("theme") || "light",
  );
  useEffect(() => {
    const isDark = themeSite === "dark";
    console.log(isDark);
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("theme", themeSite);
  }, [themeSite]);
  const handleChange = () => {
    setThemeSite((prev) => (prev === "light" ? "dark" : "light"));
  };
  return (
    <BrowserRouter>
      <div className="w-full fixed bg-orange-500 p-4 text-center">
        تم سایت
        <button
          onClick={handleChange}
          className="bg-blue-400 p-2 ml-5  z-50 rounded-2xl"
        >
          {themeSite === "light" ? "حالت شب" : "حالت روز"}{" "}
        </button>
      </div>
      <AppRoutes />
    </BrowserRouter>
>>>>>>> e4815128aebeae99fb4b2a0d2af3baac654e7012
  );
}

export default App;
