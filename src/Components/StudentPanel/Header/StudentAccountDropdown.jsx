import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Check,
  Trash2,
  Plus,
  UserRound,
  LoaderCircle,
  X,
  AlertTriangle,
} from "lucide-react";
import { toast } from "sonner";

import pinki from "../../../assets/Images/Dashboard/pinki.jpg";

import useMyAccounts from "../../../hooks/multiAccount/useMyAccounts";
import useSwitchAccount from "../../../hooks/multiAccount/useSwitchAccount";
import useRemoveAccount from "../../../hooks/multiAccount/useRemoveAccount";

import AddStudentAccountModal from "./AddStudentAccountModal";

const StudentAccountDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState(null);

  const { data: accountsData, isLoading, isError } = useMyAccounts();

  const switchAccountMutation = useSwitchAccount();
  const removeAccountMutation = useRemoveAccount();

  const accounts = accountsData?.accounts || [];
  const activeAccountId = accountsData?.activeId;

  const handleSwitchAccount = (accountId) => {
    if (
      String(accountId) === String(activeAccountId) ||
      switchAccountMutation.isPending ||
      removeAccountMutation.isPending
    ) {
      return;
    }

    switchAccountMutation.mutate(accountId, {
      onError: () => {
        toast.error("تغییر حساب ناموفق بود");
      },
    });
  };

  const handleRemoveAccount = () => {
    if (!selectedAccount || removeAccountMutation.isPending) return;

    removeAccountMutation.mutate(selectedAccount.id, {
      onSuccess: (response) => {
        toast.success("حساب با موفقیت حذف شد");
        setSelectedAccount(null);
      },
      onError: () => {
        toast.error("حذف حساب ناموفق بود");
      },
    });
  };

  return (
    <>
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition ${
            isOpen
              ? "bg-[#008C78]/10 text-[#008C78]"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          <UserRound size={19} />
          <span className="hidden sm:inline">حساب‌های من</span>
          {isOpen ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
        </button>

        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />

            <div className="absolute left-0 top-full z-50 mt-3 w-[320px] max-w-[calc(100vw-32px)] overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl">
              <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
                <div>
                  <h3 className="font-bold text-gray-800">حساب‌های متصل</h3>
                  <p className="mt-1 text-xs text-gray-400">
                    مدیریت حساب‌های دانشجویی
                  </p>
                </div>

                <span className="rounded-full bg-[#008C78]/10 px-3 py-1 text-xs font-semibold text-[#008C78]">
                  {accounts.length} حساب
                </span>
              </div>

              <div className="max-h-[320px] overflow-y-auto p-3">
                {isLoading ? (
                  <div className="flex items-center justify-center gap-2 py-8 text-sm text-gray-500">
                    <LoaderCircle size={18} className="animate-spin" />
                    در حال دریافت حساب‌ها...
                  </div>
                ) : isError ? (
                  <div className="py-8 text-center text-sm text-red-500">
                    دریافت حساب‌ها ناموفق بود
                  </div>
                ) : accounts.length === 0 ? (
                  <div className="py-8 text-center text-sm text-gray-400">
                    حسابی پیدا نشد
                  </div>
                ) : (
                  <div className="space-y-2">
                    {accounts.map((account) => {
                      const isActive =
                        String(account.id) === String(activeAccountId);

                      const isSwitching =
                        switchAccountMutation.isPending &&
                        switchAccountMutation.variables === account.id;

                      const isDeleting =
                        removeAccountMutation.isPending &&
                        removeAccountMutation.variables === account.id;

                      const accountName =
                        `${account.fName || ""} ${account.lName || ""}`.trim();

                      return (
                        <div
                          key={account.id}
                          className={`flex items-center gap-2 rounded-xl border p-2 transition ${
                            isActive
                              ? "border-[#008C78]/30 bg-[#008C78]/5"
                              : "border-gray-100 bg-white hover:bg-gray-50"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => handleSwitchAccount(account.id)}
                            disabled={
                              isActive ||
                              switchAccountMutation.isPending ||
                              removeAccountMutation.isPending
                            }
                            className="flex min-w-0 flex-1 items-center gap-3 text-right disabled:cursor-default"
                          >
                            <img
                              src={account.currentPictureAddress || pinki}
                              alt="profile"
                              onError={(e) => {
                                e.currentTarget.src = pinki;
                              }}
                              className="h-10 w-10 shrink-0 rounded-full border border-gray-100 object-cover"
                            />

                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-semibold text-gray-800">
                                {accountName || "دانشجو"}
                              </p>

                              <p
                                className={`mt-1 text-xs ${
                                  isActive ? "text-[#008C78]" : "text-gray-400"
                                }`}
                              >
                                {isActive
                                  ? "حساب فعال"
                                  : isSwitching
                                    ? "در حال تغییر..."
                                    : "تغییر به این حساب"}
                              </p>
                            </div>

                            {isSwitching ? (
                              <LoaderCircle
                                size={17}
                                className="shrink-0 animate-spin text-[#008C78]"
                              />
                            ) : isActive ? (
                              <Check
                                size={18}
                                className="shrink-0 text-[#008C78]"
                              />
                            ) : null}
                          </button>

                          {!isActive && (
                            <button
                              type="button"
                              title="حذف حساب"
                              onClick={() => setSelectedAccount(account)}
                              disabled={
                                removeAccountMutation.isPending ||
                                switchAccountMutation.isPending
                              }
                              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-500 disabled:opacity-40"
                            >
                              {isDeleting ? (
                                <LoaderCircle
                                  size={17}
                                  className="animate-spin"
                                />
                              ) : (
                                <Trash2 size={17} />
                              )}
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="border-t border-gray-100 p-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    setIsAddModalOpen(true);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#008C78] py-3 text-sm font-semibold text-white transition hover:bg-[#007565]"
                >
                  <Plus size={18} />
                  افزودن حساب جدید
                </button>
              </div>
            </div>
          </>
        )}

        <AddStudentAccountModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
        />
      </div>

      {selectedAccount && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-[400px] rounded-2xl bg-white p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-500">
                <AlertTriangle size={22} />
              </div>

              <button
                type="button"
                onClick={() => setSelectedAccount(null)}
                disabled={removeAccountMutation.isPending}
                className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            <h3 className="text-lg font-bold text-gray-800">حذف حساب کاربری</h3>

            <p className="mt-2 text-sm leading-7 text-gray-500">
              آیا از حذف حساب{" "}
              <span className="font-semibold text-gray-800">
                {`${selectedAccount.fName || ""} ${selectedAccount.lName || ""}`.trim() ||
                  "انتخاب‌شده"}
              </span>{" "}
              مطمئن هستید؟
            </p>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={handleRemoveAccount}
                disabled={removeAccountMutation.isPending}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-500 py-3 text-sm font-semibold text-white transition hover:bg-red-600 disabled:opacity-60"
              >
                {removeAccountMutation.isPending ? (
                  <>
                    <LoaderCircle size={17} className="animate-spin" />
                    در حال حذف...
                  </>
                ) : (
                  <>
                    <Trash2 size={17} />
                    حذف حساب
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setSelectedAccount(null)}
                disabled={removeAccountMutation.isPending}
                className="flex-1 rounded-xl bg-gray-100 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-200 disabled:opacity-60"
              >
                انصراف
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default StudentAccountDropdown;
