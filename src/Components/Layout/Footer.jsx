import Vector3 from "../../assets/Images/Vector3.png";
import Vector4 from "../../assets/Images/Vector4.png";
import Vector5 from "../../assets/Images/Vector5.png";
import Vector6 from "../../assets/Images/Vector6.png";
import Vector7 from "../../assets/Images/Vector7.png";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <section
      className="mt-15 w-full rounded-tl-[55px] rounded-tr-[55px] bg-[#008C78] px-6 pt-12 text-white"
      dir="rtl"
    >
      <div className="mx-auto w-full max-w-[1428px]">
        {/* Newsletter */}
        <div className="mb-8 flex min-h-[228px] flex-col items-center justify-between gap-8 rounded-tl-[35px] rounded-br-[35px] bg-[#005e50] px-12 py-12 lg:flex-row">
          <div className="w-full text-center min-[1020px]:w-1/2 min-[1020px]:text-right">
            <span className="block text-[34px] font-bold leading-[1.8] text-white">
              از جدیدترین اخبار و دوره های برنامه ‌نویسی باخبر شوید
            </span>

            <h1 className="mt-3 text-[13px] font-normal leading-7 text-gray-300">
              عضویت در خبرنامه‌ی وب‌سایت برنامه‌نویسی برای اطلاع از مقالات،
              دوره‌ها و تخفیف‌ها.
            </h1>
          </div>

          {/* Register */}
          <div
            dir="ltr"
            className="mt-5 -translate-y-10 flex h-12 w-full max-w-95 items-center overflow-hidden rounded-full bg-white border-3 border-[#008C78]"
          >
            <button className=" mr-[10px] h-13 w-25 shrink-0 rounded-full bg-[#008C78] text-[14px] font-bold text-white transition hover:bg-[#006f60]">
              ثبت نام
            </button>

            <input
              type="text"
              placeholder="شماره تماس خود را وارد کنید"
              className="min-w-0 flex-1 bg-transparent px-4 text-right text-sm text-gray-600 outline-none placeholder:text-gray-400"
              dir="rtl"
            />
          </div>
        </div>

        {/* Footer Columns */}
        <div className="grid grid-cols-1 gap-8 py-0 sm:grid-cols-2 lg:grid-cols-4">
          {/* تخصص‌ها */}
          <div className="h-[375px] rounded-tl-[35px] rounded-br-[35px] bg-[#005e50] p-12">
            <h1 className="mb-5 border-b border-[#008C78] pb-4 text-[18px] font-bold">
              تخصص‌ها
            </h1>

            <div className="space-y-4 text-[14px] text-gray-100">
              <h2>HTML & CSS</h2>
              <h2>React</h2>
              <h2>Next.js</h2>
              <h2>Node.js</h2>
              <h2>REST API</h2>
              <h2>Git & GitHub</h2>
            </div>
          </div>

          {/* درباره ما */}
          <div className="h-[375px] rounded-tl-[35px] rounded-br-[35px] bg-[#005e50] p-12">
            <h1 className="mb-5 border-b border-[#008C78] pb-4 text-[18px] font-bold">
              درباره ما
            </h1>

            <div className="space-y-4 text-[14px] text-gray-100">
              <h2>اخبار</h2>
              <h2>فرصت‌های شغلی</h2>
              <Link to="/contactus">
                <h2>تماس با ما</h2>
              </Link>
              <h2 className="mt-5">مرکز اعتماد</h2>
              <h2>قوانین استفاده</h2>
              <h2>سیاست امنیت</h2>
              <h2>حریم خصوصی</h2>
            </div>
          </div>

          {/* حوزه‌های کاربردی */}
          <div className="h-[375px] rounded-tl-[35px] rounded-br-[35px] bg-[#005e50] p-12">
            <h1 className="mb-5 border-b border-[#008C78] pb-4 text-[18px] font-bold">
              حوزه‌های کاربردی
            </h1>

            <div className="space-y-4 text-[14px] text-gray-100">
              <h2>فرانت‌اند</h2>
              <h2>بک‌اند</h2>
              <h2>فول‌استک</h2>
              <h2>هوش مصنوعی</h2>
              <h2>سئو و بهینه‌سازی</h2>
              <h2>طراحی UI/UX</h2>
              <h2>موبایل</h2>
            </div>
          </div>

          {/* آموزش و پشتیبانی */}
          <div className="h-[375px] rounded-tl-[35px] rounded-br-[35px] bg-[#005e50] p-12">
            <h1 className="mb-5 border-b border-[#008C78] pb-4 text-[18px] font-bold">
              آموزش و پشتیبانی
            </h1>

            <div className="space-y-4 text-[14px] text-gray-100">
              <h2>رویدادها</h2>
              <h2>پنل کاربری</h2>
              <h2>پشتیبانی فنی</h2>
              <h2>مقالات آموزشی</h2>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div
          dir="ltr"
          className="flex flex-col-reverse items-center justify-between gap-6 border-t border-white/20 py-6 md:flex-row"
        >
          {/* Social Icons */}
          <div className="flex items-center gap-5 mt-5 h-20">
            <img
              src={Vector3}
              alt=""
              className="h-5 w-5 object-contain transition hover:scale-110"
            />

            <img
              src={Vector4}
              alt=""
              className="h-5 w-5 object-contain transition hover:scale-110"
            />

            <img
              src={Vector5}
              alt=""
              className="h-5 w-5 object-contain transition hover:scale-110"
            />

            <img
              src={Vector6}
              alt=""
              className="h-5 w-5 object-contain transition hover:scale-110"
            />

            <img
              src={Vector7}
              alt=""
              className="h-5 w-5 object-contain transition hover:scale-110"
            />
          </div>

          {/* Copyright */}
          <h2 className="text-center text-[13px] text-white/80">
            © ۲۰۲۵ تمام حقوق برای آکادمی بحر محفوظ است.
          </h2>

          {/* Logo */}
          <h1 className="text-[22px] font-bold text-white">آکادمی بحر</h1>
        </div>
      </div>
    </section>
  );
};

export default Footer;
