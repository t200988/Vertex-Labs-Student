import ThemeToggle from "../../Common/ThemeToggle";
import profile from "../../../assets/Images/Dashboard/profile.png";
import { House } from "lucide-react";
import { useNavigate } from "react-router-dom";
const StudentHeader = ({ name }) => {
  const navigate = useNavigate();

  return (
    <header className="bg-gray-100 p-3 rounded-3xl flex items-center mr-6 w-[1110px]">
      <div className="rounded-full w-14 h-14">
        <img src={profile} alt="profile" />
      </div>
      <h1 className="text-[#000000] text-[20px] pr-5">{name}متین قربانزاده</h1>
      <div className="pl-3 mr-auto">
        <ThemeToggle />
      </div>

      <button
        onClick={() => navigate("/")}
        className="flex justify-center items-center cursor-pointer rounded-full bg-[#008C78] w-11 h-11 text-white text-center"
      >
        <House size={30} />
      </button>
    </header>
  );
};

export default StudentHeader;
