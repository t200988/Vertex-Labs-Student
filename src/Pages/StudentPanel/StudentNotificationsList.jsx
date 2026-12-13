
import { useState } from "react";
import { Bell, CheckCheck } from "lucide-react";

import useStudentNotifications from "../../hooks/Dashboard/useStudentNotifications";
import useMarkNotificationAsSeen from "../../hooks/Dashboard/useMarkNotificationAsSeen";

const StudentNotificationsList = () => {
  const {
    data: notifications,
    isPending,
    isError,
  } = useStudentNotifications();

  const { mutate: markAsSeen, isPending: isMarking } =
    useMarkNotificationAsSeen();

  const [selectedNotification, setSelectedNotification] = useState(null);

  const notificationList = Array.isArray(notifications)
    ? notifications
    : [];

  const handleMarkAsSeen = (id) => {
    markAsSeen(id);
  };

  return (
    <div dir="rtl">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-800">
            اعلان‌های من
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            اعلان‌ها و اطلاع‌رسانی‌های حساب کاربری شما
          </p>
        </div>

        <div className="flex items-center gap-2 text-[#008C78]">
          <Bell size={24} />
          <span className="font-semibold">
            {notificationList.length} اعلان خوانده‌نشده
          </span>
        </div>
      </div>

      {/* Notifications */}
      <div className="rounded-2xl bg-white p-5">
        {isPending ? (
          <p className="py-8 text-center text-gray-500">
            در حال دریافت اعلان‌ها...
          </p>
        ) : isError ? (
          <p className="py-8 text-center text-red-500">
            دریافت اعلان‌ها ناموفق بود.
          </p>
        ) : notificationList.length === 0 ? (
          <div className="py-12 text-center text-gray-500">
            <Bell size={40} className="mx-auto mb-3 text-gray-300" />
            <p>اعلان خوانده‌نشده‌ای ندارید.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {notificationList.map((notification) => (
              <div
                key={notification.id}
                className="flex items-start justify-between gap-4 rounded-xl border border-gray-100 p-4"
              >
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-[#EEFFFC] p-3 text-[#008C78]">
                    <Bell size={20} />
                  </div>

                  <div>
                    <p className="leading-7 text-gray-900">
                      {notification.message}
                    </p>

                    <span className="mt-2 block text-xs text-gray-400">
                      {new Date(notification.insertDate).toLocaleString(
                        "fa-IR",
                        { timeZone: "Asia/Tehran" }
                      )}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleMarkAsSeen(notification.id)}
                  disabled={isMarking}
                  className="cursor-pointer flex shrink-0 items-center gap-2 rounded-lg bg-[#EEFFFC] px-3 py-2 text-sm text-[#008C78] transition hover:bg-[#d8f7f0] disabled:opacity-50"
                >
                  <CheckCheck size={17} />
                  <span>خواندم</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentNotificationsList;
