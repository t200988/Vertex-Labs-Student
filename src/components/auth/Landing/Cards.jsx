import pic1 from "../../../assets/Images/Group 66.png";
import pic2 from "../../../assets/Images/Group 65.png";
import pic3 from "../../../assets/Images/Group 64.png";
import pic5 from "../../../assets/Images/Group 59.png";
const Cards = () => {
  return (
    <section className="w-full bg-background px-5 py-16 mt-15" dir="rtl">
      {/* Title */}
      <div className="mx-auto mb-12 max-w-4xl text-center">
        <h1 className="mb-4 text-[clamp(26px,3vw,32px)] font-bold leading-relaxed text-titr">
          با ما، در برنامه‌نویسی پیشتاز باشید
        </h1>

        <h2 className="text-[clamp(16px,3vw,22px)] font-medium leading-relaxed text-[#353535]">
          از مبتدی تا حرفه‌ای، همراه شما در مسیر برنامه‌نویسی
        </h2>
      </div>

      {/* Cards */}
      <div className="mx-auto grid max-w-375 grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* Card 1 */}
        <div className="group min-h-61 rounded-[20px] border border-[#E7E7E7] bg-white p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
          <div className="mb-5 flex h-18 items-center justify-center">
            <img
              src={pic1}
              alt="آموزش های مدرن"
              className="h-19 w-19 object-contain"
            />
          </div>

          <h3 className="mb-4 text-[20px] font-bold text-[#008C78]">
            آموزش های مدرن
          </h3>

          <p className="text-[14px] font-medium leading-8 text-[#777]">
            تمامی آموزش ها بروز هستند و مدرن ترین مطالب را در کنار ما یاد
            میگیرید.
          </p>
        </div>

        {/* Card 2 */}
        <div className="group min-h-61 rounded-[20px] border border-[#E7E7E7] bg-white p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
          <div className="mb-5 flex h-18 items-center justify-center">
            <img
              src={pic2}
              alt="ساخت مسیر شغلی حرفه‌ای"
              className="h-19 w-19 object-contain"
            />
          </div>

          <h3 className="mb-4 text-[20px] font-bold text-[#008C78]">
            ساخت مسیر شغلی حرفه‌ای
          </h3>

          <p className="text-[14px] font-medium leading-8 text-[#777]">
            هدف ما این است که افراد پس از آموزش، آماده‌ی ورود به بازار کار شوند.
          </p>
        </div>

        {/* Card 3 */}
        <div className="group min-h-61 rounded-[20px] border border-[#E7E7E7] bg-white p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
          <div className="relative mb-5 flex h-18 items-center justify-center">
            <img
              src={pic3}
              alt="رشد و یادگیری مستمر"
              className="h-19 w-19 object-contain"
            />
          </div>

          <h3 className="mb-4 text-[16px] font-bold text-[#008C78]">
            ایجاد روحیه‌ی رشد و یادگیری مستمر
          </h3>

          <p className="text-[14px] font-medium leading-8 text-[#777]">
            تکنولوژی همیشه در حال تغییر است. ما باور داریم که یادگیری هیچ وقت
            متوقف نمی‌شود.
          </p>
        </div>

        {/* Card 4 */}
        <div className="group min-h-61 rounded-[20px] border border-[#E7E7E7] bg-white p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg">
          <div className="mb-5 flex h-18 items-center justify-center">
            <img
              src={pic5}
              alt="مهارت های حل مسئله"
              className="h-19 w-19 object-contain"
            />
          </div>

          <h3 className="mb-4 text-[20px] font-bold text-[#008C78]">
            پرورش مهارت‌های حل مسئله
          </h3>
          <p className="text-[14px] font-medium leading-8 text-[#777]">
            برنامه‌نویسی فقط نوشتن کد نیست؛ ما به دانشجویان خود تفکر منطقی و
            تحلیل چالش‌ها را آموزش می‌دهیم.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Cards;
