const NotFound = () => {
  return (
    <div
      dir="rtl"
      className="flex min-h-screen items-center justify-center bg-[#ffffff]"
    >
      <div className="text-center">
        <h1 className="text-7xl font-bold text-[#009E89]">404</h1>

        <h2 className="mt-4 text-2xl font-bold text-[#006B85]">
          ارتباط با سرور برقرار نشد
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          لطفاً اتصال اینترنت خود را بررسی کنید.
        </p>
      </div>
    </div>
  );
};

export default NotFound;
