import { useState, useEffect } from "react";
import { Pencil, CalendarDays, ChevronDown, Plus } from "lucide-react";
import pinki from "../../../assets/Images/Dashboard/pinki.jpg";
import Location from "./Location";
import SocialNetwork from "./SocialNetwork";
import useProfileInfo from "../../../hooks/Dashboard/useProfileInfo";
import useUpdateProfileInfo from "../../../hooks/Dashboard/useUpdateProfileInfo";
import createProfileFormData from "../../../Utils/profileFormData";
import {
  useAddProfileImage,
  useSelectProfileImage,
  useDeleteProfileImage,
} from "../../../hooks/Dashboard/useProfilePhoto";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";

const profileValidationSchema = Yup.object({
  birthDate: Yup.string().required("لطفاً تاریخ تولد را وارد کنید."),
});
const photoValidationSchema = Yup.object({
  photo: Yup.mixed()
    .required("لطفاً یک عکس انتخاب کنید.")
    .test(
      "fileType",
      "فایل انتخاب‌شده باید تصویر باشد.",
      (file) => !file || file.type.startsWith("image/"),
    ),
});
const GeneralInformation = () => {
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState(pinki);
  const [profilePhoto, setProfilePhoto] = useState(pinki);
  const [customPhotos, setCustomPhotos] = useState([]);
  const [activeTab, setActiveTab] = useState("info");

  const [useDefaultPhoto, setUseDefaultPhoto] = useState(false);
  const [selectedPhotoId, setSelectedPhotoId] = useState(null);

  const { data, isLoading, error, refetch } = useProfileInfo();
  const updateProfile = useUpdateProfileInfo();
  const addProfileImage = useAddProfileImage();
  const selectProfileImage = useSelectProfileImage();
  const deleteProfileImage = useDeleteProfileImage();

  console.log("Profile data:", data);
  console.log("Profile error:", error);

  const profileFormik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      nationalCode: "",
      gender: "",
      birthDate: "",
      phoneNumber: "",
      aboutMe: "",
    },
    validationSchema: profileValidationSchema,
    onSubmit: (values) => {
      const formData = createProfileFormData(
        {
          FName: values.firstName.trim(),
          LName: values.lastName.trim(),
          NationalCode: values.nationalCode.trim(),
          Gender: values.gender === "male",
          PhoneNumber: values.phoneNumber.trim(),
          UserAbout: values.aboutMe.trim(),
        },
        values.birthDate,
      );

      updateProfile.mutate(formData, {
        onSuccess: () => {
          profileFormik.resetForm({ values });
          toast.success("اطلاعات پروفایل با موفقیت ذخیره شد.");
        },
        onError: (error) => {
          toast.error(
            error.response?.data?.message || "ذخیره اطلاعات ناموفق بود.",
          );
        },
      });
    },
  });

  const photoFormik = useFormik({
    initialValues: {
      photo: null,
    },
    validationSchema: photoValidationSchema,

    onSubmit: async (values, { resetForm }) => {
      const previousImageIds = new Set(
        (data?.userPicture ?? []).map((photo) => photo.id),
      );

      const formData = new FormData();
      formData.append("formFile", values.photo);

      try {
        await addProfileImage.mutateAsync(formData);

        const refreshedProfile = await refetch();

        const pictures =
          refreshedProfile.data?.userPicture ??
          refreshedProfile.data?.userImage ??
          [];

        const newPicture = pictures.find(
          (photo) => !previousImageIds.has(photo.id),
        );

        if (!newPicture?.id) {
          throw new Error("شناسه عکس جدید پیدا نشد.");
        }

        await selectProfileImage.mutateAsync(newPicture.id);
        setProfilePhoto(newPicture.puctureAddress);
        setSelectedPhoto(newPicture.puctureAddress);

        resetForm();

        setCustomPhotos([]);

        await refetch();
        setProfilePhoto(selectedPhoto);
        setSelectedPhoto(selectedPhoto);

        toast.success("تصویر پروفایل با موفقیت تغییر کرد.");
      } catch (error) {
        console.error(error.response?.data || error.message);
        toast.error("تغییر عکس پروفایل ناموفق بود.");
      }
    },
  });

  useEffect(() => {
    if (data) {
      profileFormik.setValues({
        firstName: data.fName ?? "",
        lastName: data.lName ?? "",
        nationalCode: data.nationalCode ?? "",
        gender:
          data.gender === true ? "male" : data.gender === false ? "female" : "",
        birthDate: data.birthDay ? data.birthDay.split("T")[0] : "",
        phoneNumber: data.phoneNumber ?? "",
        aboutMe: data.userAbout ?? "",
      });
    }
  }, [data]);

  useEffect(() => {
    const savedPhoto = data?.currentPictureAddress;

    const isPhotoAvailable = data?.userPicture?.some(
      (photo) => photo.puctureAddress === savedPhoto,
    );

    if (savedPhoto && isPhotoAvailable) {
      setProfilePhoto(savedPhoto);
      setSelectedPhoto(savedPhoto);
    } else {
      setProfilePhoto(pinki);
      setSelectedPhoto(pinki);
    }
  }, [data]);

  const inputClass =
    "h-[42px] w-full bg-[#ffffff] rounded-[13px] border border-[#E8E8E8] px-3 text-right text-[14px] text-black outline-none placeholder:text-[#929292] focus:border-[#008F7A] transition";

  const labelClass = "mb-2 block text-[14px] font-medium text-black";

  const handleDeletePhoto = async (photo) => {
    try {
      const isCurrentPhoto =
        data?.currentPictureAddress === photo.puctureAddress;

      await deleteProfileImage.mutateAsync(photo.id);

      if (isCurrentPhoto) {
        setUseDefaultPhoto(true);
        setProfilePhoto(pinki);
        setSelectedPhoto(pinki);
        setSelectedPhotoId(null);
      }

      await refetch();
      toast.success("عکس پروفایل حذف شد.");
    } catch (error) {
      console.error("خطا در حذف عکس:", error);
      toast.error("حذف عکس پروفایل ناموفق بود.");
    }
  };

  if (isLoading) {
    return (
      <section
        dir="rtl"
        className="w-full rounded-[24px] bg-[#F3F4F6] px-6 py-4"
      >
        در حال دریافت اطلاعات پروفایل...
      </section>
    );
  }

  if (error) {
    return (
      <section
        dir="rtl"
        className="w-full rounded-[24px] bg-[#F3F4F6] px-6 py-4"
      >
        دریافت اطلاعات پروفایل ناموفق بود.
      </section>
    );
  }

  const closePhotoModal = () => {
    setSelectedPhoto(profilePhoto);
    setSelectedPhotoId(null);
    photoFormik.resetForm();
    setIsPhotoModalOpen(false);
  };

  return (
    <section dir="rtl" className="w-full rounded-[24px] bg-[#F3F4F6] px-6 py-4">
      {/* تب‌ها */}
      <div className="flex justify-start">
        <div className="flex flex-wrap items-center justify-start gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("info")}
            className={`h-[37px] rounded-[14px] cursor-pointer border px-4 text-[14px] ${
              activeTab === "info"
                ? "border-[#008F7A] text-[#008F7A]"
                : "border-[#A5A5A5] text-[#929292]"
            }`}
          >
            اطلاعات کلی
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("location")}
            className={`h-[37px] rounded-[14px] cursor-pointer border px-4 text-[14px] ${
              activeTab === "location"
                ? "border-[#008F7A] text-[#008F7A]"
                : "border-[#A5A5A5] text-[#929292]"
            }`}
          >
            موقعیت مکانی
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("social")}
            className={`h-[37px] rounded-[14px] cursor-pointer border px-4 text-[14px] ${
              activeTab === "social"
                ? "border-[#008F7A] text-[#008F7A]"
                : "border-[#A5A5A5] text-[#929292]"
            }`}
          >
            شبکه اجتماعی
          </button>
        </div>
      </div>

      {/* عکس پروفایل */}
      {activeTab === "info" && (
        <div className="mt-3 flex justify-center">
          <div className="relative">
            <img
              src={profilePhoto}
              alt="تصویر پروفایل"
              className="h-[110px] w-[110px] rounded-full object-cover"
            />
            <button
              type="button"
              onClick={() => {
                setSelectedPhoto(profilePhoto);
                setSelectedPhotoId(null);
                photoFormik.resetForm();
                setIsPhotoModalOpen(true);
              }}
              aria-label="ویرایش تصویر پروفایل"
              className="absolute bottom-[-3px] left-[-3px] flex h-8 w-8 items-center justify-center rounded-full bg-[#EEEEEE] text-[#888888] shadow-md transition hover:bg-white"
            >
              <Pencil size={15} />
            </button>
          </div>
        </div>
      )}

      {/* فرم اطلاعات کلی */}
      {activeTab === "info" && (
        <>
          <form
            onSubmit={profileFormik.handleSubmit}
            className="mt-5 grid grid-cols-1 gap-x-9 gap-y-4 md:grid-cols-2"
          >
            <div>
              <label htmlFor="firstName" className={labelClass}>
                نام
              </label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                placeholder="نام خود را وارد کنید"
                value={profileFormik.values.firstName}
                onChange={profileFormik.handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="lastName" className={labelClass}>
                نام خانوادگی
              </label>
              <input
                id="lastName"
                name="lastName"
                type="text"
                placeholder="نام خانوادگی خود را وارد کنید"
                value={profileFormik.values.lastName}
                onChange={profileFormik.handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="nationalCode" className={labelClass}>
                کد ملی
              </label>
              <input
                id="nationalCode"
                name="nationalCode"
                type="text"
                inputMode="numeric"
                maxLength={10}
                placeholder="کد ملی 10 رقمی را وارد کنید"
                value={profileFormik.values.nationalCode}
                onChange={profileFormik.handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="gender" className={labelClass}>
                جنسیت
              </label>
              <div className="relative">
                <select
                  id="gender"
                  name="gender"
                  value={profileFormik.values.gender}
                  onChange={profileFormik.handleChange}
                  className={`${inputClass} cursor-pointer appearance-none`}
                >
                  <option value="" disabled>
                    انتخاب کنید
                  </option>
                  <option value="male">مرد</option>
                  <option value="female">زن</option>
                </select>

                <ChevronDown
                  size={16}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#888888]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="birthDate" className={labelClass}>
                تاریخ تولد
              </label>
              <div className="relative">
                <input
                  id="birthDate"
                  name="birthDate"
                  type="date"
                  value={profileFormik.values.birthDate}
                  onChange={profileFormik.handleChange}
                  onBlur={profileFormik.handleBlur}
                  className={inputClass}
                />
              </div>

              {(profileFormik.touched.birthDate ||
                profileFormik.submitCount > 0) &&
                profileFormik.errors.birthDate && (
                  <p className="mt-1 text-sm text-red-500">
                    {profileFormik.errors.birthDate}
                  </p>
                )}
            </div>

            <div>
              <label htmlFor="phone" className={labelClass}>
                شماره تلفن
              </label>
              <input
                id="phone"
                name="phoneNumber"
                type="tel"
                placeholder="شماره تلفن خود را وارد کنید"
                value={profileFormik.values.phoneNumber}
                onChange={profileFormik.handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="about" className={labelClass}>
                درباره من
              </label>
              <textarea
                id="about"
                name="aboutMe"
                rows={1}
                placeholder="توضیحات بیشتر راجع به خود وارد کنید"
                value={profileFormik.values.aboutMe}
                onChange={profileFormik.handleChange}
                className={`${inputClass} resize-none py-[10px]`}
              />
            </div>

            <div className="relative flex items-end justify-start">
              <button
                type="submit"
                disabled={updateProfile.isPending}
                className="mr-0 md:mr-85 h-[42px] rounded-[13px] bg-[#008F7A] px-5 text-[14px] text-white transition hover:bg-[#007866] disabled:opacity-60"
              >
                {updateProfile.isPending ? "در حال ذخیره..." : "ویرایش اطلاعات"}
              </button>
            </div>
          </form>
        </>
      )}

      {activeTab === "location" && (
        <Location birthDay={profileFormik.values.birthDate} />
      )}

      {activeTab === "social" && (
        <SocialNetwork birthDay={profileFormik.values.birthDate} />
      )}

      {/* مودال عکس پروفایل */}
      {isPhotoModalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
          onClick={closePhotoModal}
        >
          <div
            dir="ltr"
            className="relative w-full max-w-[716px] rounded-[18px] bg-white px-6 pb-6 pt-6 shadow-xl sm:px-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex justify-center">
              <img
                className="h-[185px] w-[185px] rounded-[20px] object-cover"
                src={selectedPhoto}
                alt="پیش‌نمایش عکس پروفایل"
              />
            </div>

            <div className="mt-6 flex items-center justify-center gap-6">
              <label
                className="flex h-[68px] w-[68px] cursor-pointer items-center justify-center rounded-[14px] border border-[#E5E5E5] text-[#E5E5E5] transition hover:border-[#008F7A] hover:text-[#008F7A]"
                title="افزودن عکس"
              >
                <Plus size={44} strokeWidth={2.5} />
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(event) => {
                    const file = event.target.files?.[0];

                    if (file) {
                      const imageUrl = URL.createObjectURL(file);

                      photoFormik.setFieldValue("photo", file);
                      setSelectedPhoto(imageUrl);
                    }

                    event.target.value = "";
                  }}
                />
              </label>

              <button
                type="button"
                onClick={() => {
                  setSelectedPhoto(pinki);
                  setSelectedPhotoId(null);
                  photoFormik.setFieldValue("photo", null);
                  photoFormik.setFieldTouched("photo", false);
                }}
                className={`h-[68px] w-[68px] overflow-hidden rounded-[14px] border-[3px] transition ${
                  selectedPhoto === pinki
                    ? "border-[#008F7A]"
                    : "border-transparent"
                }`}
              >
                <img
                  src={pinki}
                  alt="عکس فعلی"
                  className="h-full w-full object-cover"
                />
              </button>
              {data?.userPicture?.map((photo, index) => (
                <div key={photo.id} className="relative h-[68px] w-[68px]">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPhoto(photo.puctureAddress);
                      setSelectedPhotoId(photo.id);
                      photoFormik.resetForm();
                    }}
                    className={`h-full w-full overflow-hidden rounded-[14px] border-[3px] transition ${
                      selectedPhoto === photo.puctureAddress
                        ? "border-[#008F7A]"
                        : "border-transparent"
                    }`}
                  >
                    <img
                      src={photo.puctureAddress}
                      alt={`عکس انتخابی ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeletePhoto(photo)}
                    disabled={deleteProfileImage.isPending}
                    className="absolute -right-2 -top-2 z-10 rounded-full bg-red-500 px-2 py-1 text-xs text-white"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>

            {photoFormik.submitCount > 0 && photoFormik.errors.photo && (
              <p className="mt-2 text-center text-sm text-red-500">
                {photoFormik.errors.photo}
              </p>
            )}

            <div className="mt-6 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setSelectedPhoto(profilePhoto);
                  setSelectedPhotoId(null);
                  photoFormik.resetForm();
                  setIsPhotoModalOpen(false);
                }}
                className="h-[38px] rounded-[13px] border border-[#AAAAAA] px-4 text-[13px] text-[#888888] transition hover:bg-gray-50"
              >
                بستن/انصراف
              </button>

              <button
                type="button"
                onClick={async () => {
                  // عکس جدید انتخاب شده
                  if (photoFormik.values.photo) {
                    photoFormik.handleSubmit();
                    return;
                  }

                  // عکس ذخیره‌شده انتخاب شده
                  if (selectedPhotoId) {
                    try {
                      await selectProfileImage.mutateAsync(selectedPhotoId);
                      await refetch();

                      setProfilePhoto(selectedPhoto);
                      setSelectedPhoto(selectedPhoto);

                      setIsPhotoModalOpen(false);
                      toast.success("تصویر پروفایل با موفقیت تغییر کرد.");
                    } catch (error) {
                      console.error(
                        "خطای انتخاب عکس:",
                        error.response?.data || error,
                      );
                      toast.error("انتخاب تصویر پروفایل ناموفق بود.");
                    }

                    return;
                  }

                  // عکس پیش‌فرض انتخاب شده
                  if (selectedPhoto === pinki) {
                    toast.error("انتخاب عکس پیش‌فرض هنوز API ندارد.");
                  }
                }}
                disabled={
                  addProfileImage.isPending || selectProfileImage.isPending
                }
                className="h-[38px] rounded-[13px] bg-[#008F7A] px-4 text-[13px] text-white transition hover:bg-[#007866]"
              >
                تأیید عکس
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default GeneralInformation;
