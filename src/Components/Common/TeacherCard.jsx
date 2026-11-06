import {FaLinkedin} from "react-icons/fa"
const TeacherCard = ({
  image,
  name,
  coursesCount,
  articlesCount,
  // linkedin,
}) => {
  return (
    <div className="rounded-2xl bg-white p-3 border border-gray-200 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg cards-animation">
      <img
        className="h-45 rounded-xl w-full object-cover object-top"
        src={image}
        alt={name}
      />

      <h3 className="mt-4 text-center font-bold">{name}</h3>

      {/* <p className="mt-2 text-center text-sm text-[#008C78]">
        {linkedin ? (
          <a href={linkedin} target="_blank" rel="noopener noreferrer">
            پروفایل لینکدین
          </a>
          
        ) : (
          "پروفایل لینکدین"
        )}
      </p> */}
                    <div className="flex justify-center items-center   gap-1">
                            <FaLinkedin className="text-[#008C78]" size={19}/>
                    <p className="mt-2 text-center text-sm text-[#008C78]">
                      پروفایل لیندکین
                    </p>
                    </div>

      <div className="mt-5 flex items-center justify-center gap-10 text-center">
        <div className="border-l-2 border-gray-300 pl-10">
          <p className="text-lg text-gray-700">{coursesCount}</p>
          <p className="mt-2 text-sm text-gray-400">دوره‌ها</p>
        </div>

        <div>
          <p className="text-lg text-gray-700">{articlesCount ?? "-"}</p>
          <p className="mt-2 text-sm text-gray-400">مقالات</p>
        </div>
      </div>
    </div>
  );
};

export default TeacherCard;
