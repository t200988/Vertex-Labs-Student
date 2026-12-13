import ThemeToggle from "../../Common/CircularThemeToggle";
import StudentAccountDropdown from "./StudentAccountDropdown";
import pinki from "../../../assets/Images/Dashboard/pinki.jpg";
import { House, Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";
import useProfileInfo from "../../../hooks/Dashboard/useProfileInfo";

const StudentHeader = ({ name, onMenuClick }) => {
  const navigate = useNavigate();
  const { data, isLoading } = useProfileInfo();

  const profileImage = data?.userPicture?.some(
    (photo) => photo.puctureAddress === data?.currentPictureAddress,
  )
    ? data.currentPictureAddress
    : pinki;

  return (
    <header className="bg-[#F3F4F6] p-3 rounded-3xl flex items-center mr-0 lg:mr-6 w-full lg:w-[1110px]">
      <button
        onClick={onMenuClick}
        className="flex lg:hidden items-center justify-center ml-3 cursor-pointer"
      >
        <Menu size={24} />
      </button>

      <div className="rounded-full w-14 h-14">
        <img
          src={profileImage}
          alt="profile"
          className="h-full w-full rounded-full object-cover"
        />
      </div>

      <h1 className="text-black text-[20px] pr-5">
        {isLoading
          ? "در حال بارگذاری..."
          : `${data?.fName ?? ""} ${data?.lName ?? ""}`}
      </h1>

      <div className="mr-auto flex items-center gap-3">
        <StudentAccountDropdown className="cursor-pointer" />

        <div className="pl-3 mr-auto">
          <ThemeToggle />
        </div>

        <button
          onClick={() => navigate("/")}
          className="flex justify-center items-center cursor-pointer rounded-full bg-[#008C78] w-11 h-11 text-white text-center"
        >
          <House size={30} />
        </button>
      </div>
    </header>
  );
};

export default StudentHeader;
