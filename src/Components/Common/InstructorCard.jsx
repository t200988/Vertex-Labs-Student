const InstructorCard = ({ name, profileImage }) => {
  return (
    <div className="w-full max-w-[425px] h-[269px] flex flex-col items-center justify-center bg-white rounded-2xl shadow-sm ">
      <div>
        {" "}
        <img
          className="mt-5 rounded-[100px] w-[170px] h-[170px] "
          src={profileImage}
        />
      </div>

      <div className="flex flex-col items-center ">
        <h1 className="text-[#848484] text-subtitle font-normal mt-3">
          نویسنده:
        </h1>
        <h1 className="font-bold text-[18px] text-[#1E1E1E] mt-1">{name}</h1>
      </div>
    </div>
  );
};

export default InstructorCard;
