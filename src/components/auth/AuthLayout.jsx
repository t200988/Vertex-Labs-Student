import ThemeToggle from "../../Components/Common/CircularThemeToggle";

function AuthLayout({ children, image }) {
  return (
    <div
      dir="rtl"
      className="flex min-h-screen items-center justify-center p-3 sm:p-5 lg:p-8"
    >
      {/* کارت اصلی */}
      <div className="w-full max-w-275 min-h-[clamp(500px,70vh,540px)] overflow-hidden rounded-[clamp(20px,3vw,45px)] bg-white shadow-[8px_10px_20px_rgba(0,0,0,0.15)]">
        <div className="grid min-h-[inherit] grid-cols-1 gap-4 p-3 sm:p-4 md:grid-cols-2">
          {/* بخش فرم */}
          <div
            dir="rtl"
            className="order-2 flex min-w-0 items-center justify-center py-6 md:order-1 md:py-4"
          >
            {children}
          </div>

          {/* بخش تصویر */}
          <div className="relative order-1 min-h-[clamp(360px,55vh,500px)] rounded-[clamp(20px,3vw,35px)] bg-[#EFFFFC] md:order-2 md:min-h-full">
            {/* تصویر و متن معرفی */}
            <div className="relative flex h-full flex-col items-center px-3 pb-6 pt-12 sm:px-5 md:pt-10">
              <div className="absolute left-5 top-5">
                <ThemeToggle />
              </div>
              {image && (
                <img
                  src={image}
                  alt="تصویر صفحه"
                  className="mt-2 h-[clamp(200px,35vw,360px)] w-full max-w-275 object-contain md:h-[clamp(220px,28vw,360px)]"
                />
              )}

              <h2 className="mt-4 text-center text-[clamp(17px,1.5vw,20px)] font-bold text-[#006B85]">
                به دنیای یادگیری خوش آمدید!
              </h2>

              <p className="mt-2 max-w-110 px-2 text-center text-[clamp(11px,1vw,12px)] leading-5 text-[#333333] sm:px-5">
                با ورود به حساب کاربریتان، به محتوای آموزشی، دوره‌ها و ابزارهای
                پیشرفته دسترسی خواهید داشت. اولین قدم برای رشد و پیشرفت همیشه با
                شماست!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
