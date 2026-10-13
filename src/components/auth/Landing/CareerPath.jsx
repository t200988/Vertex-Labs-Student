import Group90 from "../../../assets/Images/Group 90.png";
import Vector2 from "../../../assets/Images/Vector2.png";

const CareerPath = () => {
  return (
    <section
      className="mt-8 w-full bg-white px-[clamp(16px,3vw,24px)] py-[clamp(32px,5vw,80px)] lg:mt-15"
      dir="rtl"
    >
      <div className="mx-auto flex max-w-312.5 flex-col items-center gap-8 lg:flex-row lg:gap-16">
        {/* Image */}
        <div className="flex w-full items-center justify-center lg:1/2">
          <img
            src={Group90}
            alt="مسیر یادگیری برنامه نویسی"
            className="w-full max-w-130 object-contain"
          />
        </div>

        {/* Content */}
        <div className="w-full lg:w-1/2">
          {/* <div className="w-full text-right md:text-center lg:w-1/2 lg:text-right"></div> */}
          {/* Main Title */}
          <div className="mb-8">
            <h1 className="text-[clamp(20px,2.5vw,30px)] font-bold leading-[1.8] text-[#353535]">
              از اولین خط کد تا
              <span className="text-[#008C78]"> ورود به بازار کار</span>، با تو
              هستیم
            </h1>

            <h2 className="mt-4 max-w-162.5 text-[clamp(13px,1.25vw,15px)] font-medium leading-[clamp(24px,2.5vw,32px)] text-[#777]">
              ما مسیر یادگیری برنامه‌نویسی را ساده، کاربردی و اثربخش می‌کنیم تا
              سریع‌تر وارد بازار کار شوید.
            </h2>
          </div>

          {/* Feature 1 */}
          <div className="relative mb-7 pr-10">
            <img
              src={Vector2}
              alt=""
              className="absolute right-0 top-1 h-6 w-6 object-contain"
            />

            <h1 className="mb-2 text-[clamp(14px,1.4vw,16px)] font-bold text-[#353535]">
              یادگیری مهارت‌های کاربردی
            </h1>

            <h2 className="text-[clamp(12px,1.2vw,14px)] font-medium leading-[clamp(22px,2vw,28px)] text-[#888]">
              با تمرکز بر پروژه‌های واقعی و نیاز بازار، مهارت‌هایی یاد می‌گیرید
              که واقعاً به کارتون میان.
            </h2>
          </div>

          {/* Feature 2 */}
          <div className="relative mb-7 pr-10">
            <img
              src={Vector2}
              alt=""
              className="absolute right-0 top-1 h-6 w-6 object-contain"
            />

            <h1 className="mb-2 text-[clamp(14px,1.4vw,16px)] font-bold text-[#353535]">
              مسیر یادگیری هدفمند
            </h1>

            <h2 className="text-[clamp(12px,1.2vw,14px)] font-medium leading-[clamp(22px,2vw,28px)] text-[#888]">
              از مبتدی تا متخصص، آموزش‌ها با برنامه‌ریزی دقیق طراحی شدن تا
              وقتتون هدر نره و قدم‌به‌قدم پیش برید.
            </h2>
          </div>

          {/* Feature 3 */}
          <div className="relative mb-7 pr-10">
            <img
              src={Vector2}
              alt=""
              className="absolute right-0 top-1 h-6 w-6 object-contain"
            />

            <h1 className="mb-2 text-[clamp(14px,1.4vw,16px)] font-bold text-[#353535]">
              پشتیبانی و منتورینگ
            </h1>

            <h2 className="text-[clamp(12px,1.2vw,14px)] font-medium leading-[clamp(22px,2vw,28px)] text-[#888]">
              در طول دوره‌ها تنها نیستید؛ اساتید و منتورها همراه شما هستن تا
              سوالاتتون رو جواب بدن و راهنمایی‌تون کنن.
            </h2>
          </div>

          {/* Feature 4 */}
          <div className="relative pr-10">
            <img
              src={Vector2}
              alt=""
              className="absolute right-0 top-1 h-6 w-6 object-contain"
            />

            <h1 className="mb-2 text-[clamp(14px,1.4vw,16px)] font-bold text-[#353535]">
              آموزش تکنولوژی‌های به‌روز
            </h1>

            <h2 className="text-[clamp(12px,1.2vw,14px)] font-medium leading-[clamp(22px,2vw,28px)] text-[#888]">
              از HTML و CSS تا React، Node.js، پایتون، و هوش مصنوعی — همیشه
              به‌روز یاد می‌گیرید.
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerPath;
