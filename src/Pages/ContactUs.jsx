import Navbar from "../Components/Layout/Navbar";
import Footer from "../Components/Layout/Footer";
import contact from "../assets/Images/Contact/Rectangle 123.png";
import { Phone, Mail, UserRound, MessageCircle, PhoneCall } from "lucide-react";

const ContactUs = () => {
  return (
    <div className="min-h-screen bg-[#f3f3f3]">
      <Navbar />

      {/* بنر بالای صفحه */}
      <div
        className="relative flex h-[clamp(180px,22vw,256px)] w-full flex-col justify-center bg-cover bg-center bg-black/50 px-[clamp(16px,3.4vw,52px)] bg-blend-multiply"
        style={{ backgroundImage: `url(${contact})` }}
      >
        <h1 className="text-right text-[clamp(24px,2.5vw,36px)] font-bold text-white">
          تماس با ما
        </h1>

        <h2 className="mt-3 text-right text-[clamp(11px,1vw,13px)] leading-7 text-white">
          می‌توانید از طریق فرم تماس در همین صفحه پیام خود را برای ما ارسال
          کنید.
        </h2>
      </div>

      {/* محتوای اصلی */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[clamp(32px,5vw,72px)] px-[clamp(16px,4vw,60px)] py-[clamp(32px,5vw,55px)] lg:flex-row lg:items-start lg:justify-between">
        {/* متن و اطلاعات تماس */}
        <div
          className="w-full min-w-0 text-right lg:w-[clamp(0px,44%,600px)] lg:shrink-0"
          dir="rtl"
        >
          <h1 className="text-[clamp(24px,2.7vw,37px)] leading-[1.7] font-bold text-[#202020]">
            به کمک نیاز دارید؟ ما اینجاییم! فرم زیر را پر کنید تا سریعاً با شما{" "}
            <span className="text-[#008F7A]">تماس بگیریم</span>
          </h1>

          <p className="mt-4 text-[clamp(14px,1.45vw,20px)] leading-[2.05] font-normal text-[#202020]">
            ما اینجاییم تا به شما کمک کنیم بهترین تصمیم را بگیرید. اگر به دنبال
            خدمات حرفه‌ای، قیمت‌گذاری شفاف و پشتیبانی سریع هستید، کافیست فرم را
            تکمیل کنید تا کارشناسان ما در سریع‌ترین زمان ممکن با شما تماس
            بگیرند. فرقی نمی‌کند که سوال دارید، نیاز به راهنمایی دارید یا
            می‌خواهید قیمت دقیق خدمات ما را بدانید — تیم ما آماده است تا با
            ارائه مشاوره رایگان، مسیر را برایتان روشن‌تر کند. با تکمیل فرم زیر،
            بدون هیچ‌گونه تعهدی می‌توانید اطلاعات لازم را دریافت کرده و با خیال
            راحت انتخاب کنید.
          </p>

          <div className="mt-7 flex flex-col gap-5">
            <div className="flex items-center gap-4">
              <div className="flex h-[clamp(42px,4vw,50px)] w-[clamp(42px,4vw,50px)] shrink-0 items-center justify-center rounded-full bg-[#008F7A]">
                <PhoneCall
                  size={24}
                  className="h-[clamp(19px,2vw,24px)] w-[clamp(19px,2vw,24px)] text-white"
                />
              </div>

              <span
                dir="ltr"
                className="break-all text-[clamp(15px,1.6vw,22px)] font-bold text-[#202020]"
              >
                011-123-45-678
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-[clamp(42px,4vw,50px)] w-[clamp(42px,4vw,50px)] shrink-0 items-center justify-center rounded-full bg-[#008F7A]">
                <Mail size={24} className="text-white" />
              </div>

              <span
                dir="ltr"
                className="break-all text-[clamp(13px,1.6vw,22px)] font-bold text-[#202020]"
              >
                taha.m20.88.09@gmail.com
              </span>
            </div>
          </div>
        </div>

        {/* فرم تماس */}
        <div className="w-full max-w-[500px] min-w-0 shrink-0 rounded-3xl bg-white p-[clamp(16px,2vw,24px)] shadow-sm lg:w-[clamp(0px,42%,500px)]">
          <form
            className="mt-3 flex flex-col gap-[clamp(18px,2.5vw,32px)]"
            onSubmit={(e) => e.preventDefault()}
          >
            {/* نام و نام خانوادگی */}
            <div className="flex h-[54px] items-center gap-3 rounded-full bg-[#F3F4F6] px-5">
              <UserRound size={20} className="shrink-0 text-gray-500" />
              <input
                type="text"
                placeholder="نام و نام خانوادگی"
                className="w-full min-w-0 bg-transparent text-right text-sm outline-none placeholder:text-gray-500"
              />
            </div>

            {/* ایمیل */}
            <div className="flex h-[54px] items-center gap-3 rounded-full bg-[#F3F4F6] px-5">
              <Mail size={20} className="shrink-0 text-gray-500" />
              <input
                type="email"
                placeholder="ایمیل خود را وارد کنید"
                className="w-full min-w-0 bg-transparent text-right text-sm outline-none placeholder:text-gray-500"
              />
            </div>

            {/* شماره تماس */}
            <div className="flex h-[54px] items-center gap-3 rounded-full bg-[#F3F4F6] px-5">
              <Phone size={20} className="shrink-0 text-gray-500" />
              <input
                type="tel"
                placeholder="شماره تماس"
                className="w-full min-w-0 bg-transparent text-right text-sm outline-none placeholder:text-gray-500"
              />
            </div>

            {/* متن پیام */}
            <div className="flex h-[100px] items-start gap-3 rounded-3xl bg-[#F3F4F6] px-5 py-4">
              <MessageCircle
                size={20}
                className="mt-1 shrink-0 text-gray-500"
              />
              <textarea
                placeholder="متن پیام"
                className="h-full w-full min-w-0 resize-none bg-transparent text-right text-sm outline-none placeholder:text-gray-500"
              />
            </div>

            {/* دکمه ارسال */}
            <button
              type="submit"
              className="h-[50px] w-full shrink-0 rounded-full bg-[#008F7A] text-sm font-medium text-white transition-colors hover:bg-[#007765]"
            >
              ارسال
            </button>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ContactUs;
