import Rectangle51 from "../../../assets/Images/Rectangle 51.png";
import Rectangle52 from "../../../assets/Images/Rectangle 52.png";
import Rectangle53 from "../../../assets/Images/Rectangle 53.png";
import Rectangle54 from "../../../assets/Images/Rectangle 54.png";
import Rectangle55 from "../../../assets/Images/Rectangle 55.png";
import Group80 from "../../../assets/Images/Group 80.png";
import Vector8 from "../../../assets/Images/Vector8.png";
import Vector9 from "../../../assets/Images/Vector9.png";

const Grid = () => {
  return (
    <section className="w-full bg-white px-5 py-12 mt-20" dir="rtl">
      <div className="mx-auto max-w-325">
        <div className="mb-10 text-center">
          <h1 className="mb-3 text-2xl font-bold text-[#064B4A] md:text-3xl">
            اخبار و مقالات
          </h1>
          <h2 className="text-sm text-gray-700 md:text-base">
            با تازه‌ترین اخبار و مقالات برنامه‌نویسی به‌روز بمانید
          </h2>
        </div>

        <div dir="ltr" className="grid grid-cols-1 gap-6 md:grid-cols-6">
          {/* کارت اول */}
          <div
            dir="rtl"
            className="group relative flex h-87.5 overflow-hidden rounded-3xl md:col-span-4 transition duration-300 hover:brightness-75"
          >
            <img
              src={Rectangle51}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />

            <img
              src={Group80}
              alt=""
              className="absolute right-4 top-4 z-10 h-8 w-8 object-contain"
            />

            <div className="relative z-10 mt-auto w-full p-5 text-white">
              <div className="mb-2">
                <span className="rounded-full border border-teal-300 px-3 py-1 text-xs text-teal-200">
                  آموزشی
                </span>
              </div>
              <h3 className="mb-2 text-lg font-bold md:text-xl">
                اسکریپت چیست و چه کاربردی در برنامه‌نویسی دارد؟
              </h3>
              <p className="line-clamp-3 text-xs leading-6 text-white/90 md:text-sm">
                برنامه‌های ساده و کوتاهی که برای خودکارسازی انجام برخی از وظایف
                نوشته می‌شود در دنیای برنامه نویسی اسکریپت نام دارد. برخلاف
                برنامه‌های بزرگ و پیچیده، با این ابزار اغلب به‌سرعت نوشته و اجرا
                می‌شوند و نیازی به کامپایل ندارند. اسکریپت‌ها در زمینه‌های
                مختلفی مانند وب، سیستم‌عامل‌ها، پردازش داده‌ها یا اتوماسیون
                وظایف کاربردی هستند.
              </p>
              <div className="mt-3 flex items-center justify-between text-xs text-white/80">
                <div className="flex items-center gap-2">
                  <img
                    src={Vector8}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                  <span>3.1</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>22</span>
                  <img
                    src={Vector9}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* کارت دوم */}
          <div
            dir="rtl"
            className="group relative flex h-87.5 overflow-hidden rounded-3xl md:col-span-2 transition duration-300 hover:brightness-75"
          >
            <img
              src={Rectangle52}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/50 to-black/10"></div>

            <img
              src={Group80}
              alt=""
              className="absolute right-4 top-4 z-10 h-8 w-8 object-contain"
            />

            <div className="relative z-10 mt-auto w-full p-5 text-white">
              <div className="mb-2">
                <span className="rounded-full border border-teal-300 px-3 py-1 text-xs text-teal-200">
                  آموزشی
                </span>
              </div>
              <h3 className="mb-2 text-base font-bold">
                برنامه نویسی چیست؟ – همه چیزهایی که باید بدانید + کاربردها
              </h3>
              <p className="line-clamp-3 text-xs leading-5 text-white/90">
                محبوبیت برنامه نویسی در سال‌های اخیر به قدری افزایش یافته است که
                تقریباً اکثر افراد در مورد آن چیزهایی شنیده‌اند. با توجه به
                درآمد و حقوق بالای برنامه نویسی و جذابیت‌های متعدد آن...
              </p>
              <div className="mt-3 flex items-center justify-between text-xs text-white/80">
                <div className="flex items-center gap-2">
                  <img
                    src={Vector8}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                  <span>3.1</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>22</span>
                  <img
                    src={Vector9}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* کارت سوم */}
          <div
            dir="rtl"
            className="group relative flex h-87.5 overflow-hidden rounded-3xl md:col-span-2 transition duration-300 hover:brightness-75"
          >
            <img
              src={Rectangle53}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-black/10"></div>

            <img
              src={Group80}
              alt=""
              className="absolute right-4 top-4 z-10 h-8 w-8 object-contain"
            />

            <div className="relative z-10 mt-auto w-full p-5 text-white">
              <div className="mb-2">
                <span className="rounded-full border border-teal-300 px-3 py-1 text-xs text-teal-200">
                  آموزشی
                </span>
              </div>
              <h3 className="mb-2 text-base font-bold">
                پایتون + ماینکرفت = یادگیری برنامه‌نویسی با بازی!
              </h3>
              <p className="line-clamp-3 text-xs leading-5 text-white/90">
                پایتون یکی از محبوب‌ ترین زبان‌های برنامه‌ نویسی دنیاست؛ ساده،
                قابل فهم و در عین حال قدرتمند! ماینکرفت نیز یکی از پرفروش‌ ترین
                و خلاقانه‌‌ترین بازی‌های تاریخ است.
              </p>
              <div className="mt-3 flex items-center justify-between text-xs text-white/80">
                <div className="flex items-center gap-2">
                  <img
                    src={Vector8}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                  <span>3.1</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>22</span>
                  <img
                    src={Vector9}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* کارت چهارم */}
          <div
            dir="rtl"
            className="group relative flex h-87.5 overflow-hidden rounded-3xl md:col-span-2 transition duration-300 hover:brightness-75"
          >
            <img
              src={Rectangle54}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-black/10"></div>

            <img
              src={Group80}
              alt=""
              className="absolute right-4 top-4 z-10 h-8 w-8 object-contain"
            />

            <div className="relative z-10 mt-auto w-full p-5 text-white">
              <div className="mb-2">
                <span className="rounded-full border border-teal-300 px-3 py-1 text-xs text-teal-200">
                  آموزشی
                </span>
              </div>
              <h3 className="mb-2 text-base font-bold">
                HTML چیست؟ از سیر تا پیاز HTML
              </h3>
              <p className="line-clamp-3 text-xs leading-5 text-white/90">
                در طول روز ما از سایت های زیادی بازدید می کنیم و هرکدام به شکل
                خاصی برای ما جالب و جذاب هستند. ممکن است که شما تا به حال یه این
                فکر افتاده باشید که که این وب سایت...
              </p>
              <div className="mt-3 flex items-center justify-between text-xs text-white/80">
                <div className="flex items-center gap-2">
                  <img
                    src={Vector8}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                  <span>3.1</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>22</span>
                  <img
                    src={Vector9}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
          {/* کارت پنجم */}
          <div
            dir="rtl"
            className="group relative flex h-87.5 overflow-hidden rounded-3xl md:col-span-2 transition duration-300 hover:brightness-75"
          >
            <img
              src={Rectangle55}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-black/10"></div>

            <img
              src={Group80}
              alt=""
              className="absolute right-4 top-4 z-10 h-8 w-8 object-contain"
            />

            <div className="relative z-10 mt-auto w-full p-5 text-white">
              <div className="mb-2">
                <span className="rounded-full border border-teal-300 px-3 py-1 text-xs text-teal-200">
                  آموزشی
                </span>
              </div>
              <h3 className="mb-2 text-base font-bold">
                10 افزونه برتر VSCode ضروری برای Pythonistas
              </h3>
              <p className="line-clamp-3 text-xs leading-5 text-white/90">
                برای توسعه‌دهندگان پایتون، دانشمندان داده و تحلیلگران، این
                مجموعه از افزونه‌های VSCode به افزایش بهره‌وری و کارایی
                برنامه‌نویسی کمک می‌کند.
              </p>
              <div className="mt-3 flex items-center justify-between text-xs text-white/80">
                <div className="flex items-center gap-2">
                  <img
                    src={Vector8}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                  <span>3.1</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>22</span>
                  <img
                    src={Vector9}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Grid;
