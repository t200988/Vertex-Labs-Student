import { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import useProfileInfo from "../../../hooks/Dashboard/useProfileInfo";

import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import useUpdateProfileInfo from "../../../hooks/Dashboard/useUpdateProfileInfo";
import createProfileFormData from "../../../Utils/profileFormData";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";

const defaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const MapViewUpdater = ({ latitude, longitude }) => {
  const map = useMap();

  useEffect(() => {
    const lat = Number(latitude);
    const lng = Number(longitude);

    if (
      latitude !== "" &&
      longitude !== "" &&
      Number.isFinite(lat) &&
      Number.isFinite(lng) &&
      lat >= -90 &&
      lat <= 90 &&
      lng >= -180 &&
      lng <= 180
    ) {
      map.setView([lat, lng], 15);
    }
  }, [latitude, longitude, map]);

  return null;
};

const locationValidationSchema = Yup.object({
  fullAddress: Yup.string().trim(),

  latitude: Yup.number()
    .typeError("عرض جغرافیایی باید عدد باشد.")
    .required("عرض جغرافیایی را وارد کنید.")
    .min(-90, "عرض جغرافیایی نمی‌تواند کمتر از 90- باشد.")
    .max(90, "عرض جغرافیایی نمی‌تواند بیشتر از 90 باشد."),

  longitude: Yup.number()
    .typeError("طول جغرافیایی باید عدد باشد.")
    .required("طول جغرافیایی را وارد کنید.")
    .min(-180, "طول جغرافیایی نمی‌تواند کمتر از 180- باشد.")
    .max(180, "طول جغرافیایی نمی‌تواند بیشتر از 180 باشد."),
});

const Location = ({ birthDay }) => {
  const updateProfile = useUpdateProfileInfo();
  const { data } = useProfileInfo();

  const locationFormik = useFormik({
    initialValues: {
      fullAddress: "",
      latitude: "35.6892",
      longitude: "51.3890",
    },

    validationSchema: locationValidationSchema,

    onSubmit: async (values) => {
      const formData = createProfileFormData(
        {
          HomeAddress: values.fullAddress.trim(),
          Latitude: values.latitude,
          Longitude: values.longitude,
        },
        birthDay,
      );

      try {
        await updateProfile.mutateAsync(formData);

        toast.success("آدرس با موفقیت ذخیره شد.", {
          description: "موقعیت مکانی شما به‌روزرسانی شد.",
        });
      } catch (error) {
        console.error(error.response?.data || error.message);

        toast.error("ذخیره آدرس ناموفق بود.", {
          description: "لطفاً دوباره تلاش کنید.",
        });
      }
    },
  });
  useEffect(() => {
    if (data) {
      locationFormik.setValues({
        fullAddress: data.homeAddress ?? "",
        latitude: String(data.latitude ?? "35.6892"),
        longitude: String(data.longitude ?? "51.3890"),
      });
    }
  }, [data]);

  const inputClass =
    "h-[42px] w-full bg-[#ffffff] rounded-[13px] border border-[#E8E8E8] px-3 text-right text-[14px] text-black outline-none placeholder:text-[#929292] focus:border-[#008F7A] transition";

  const labelClass = "mb-2 block text-[14px] font-medium text-black";

  // وقتی روی نقشه کلیک می‌کنیم، مختصات انتخاب می‌شوند.
  const MapClickHandler = () => {
    useMapEvents({
      click: async (event) => {
        const { lat, lng } = event.latlng;

        locationFormik.setFieldValue("latitude", lat.toFixed(6));
        locationFormik.setFieldValue("longitude", lng.toFixed(6));

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&accept-language=fa`,
          );

          if (!response.ok) {
            throw new Error("دریافت آدرس ناموفق بود");
          }

          const result = await response.json();

          locationFormik.setFieldValue(
            "fullAddress",
            result.display_name || "",
          );
        } catch (error) {
          console.error("Reverse Geocoding Error:", error);
          toast.error("دریافت آدرس این موقعیت ناموفق بود.");
        }
      },
    });

    return null;
  };

  const validLatitude =
    locationFormik.values.latitude.trim() !== "" &&
    Number.isFinite(Number(locationFormik.values.latitude)) &&
    Number(locationFormik.values.latitude) >= -90 &&
    Number(locationFormik.values.latitude) <= 90;

  const validLongitude =
    locationFormik.values.longitude.trim() !== "" &&
    Number.isFinite(Number(locationFormik.values.longitude)) &&
    Number(locationFormik.values.longitude) >= -180 &&
    Number(locationFormik.values.longitude) <= 180;

  const markerPosition = [
    Number(locationFormik.values.latitude),
    Number(locationFormik.values.longitude),
  ];

  return (
    <form onSubmit={locationFormik.handleSubmit} className="mt-5">
      {/* آدرس کامل */}
      <div>
        <label htmlFor="fullAddress" className={labelClass}>
          آدرس کامل
        </label>

        <input
          id="fullAddress"
          name="fullAddress"
          value={locationFormik.values.fullAddress}
          onChange={locationFormik.handleChange}
          onBlur={locationFormik.handleBlur}
          placeholder="آدرس محل سکونت خود را وارد کنید یا روی نقشه انتخاب کنید"
          className={inputClass}
        />
        {locationFormik.touched.fullAddress &&
          locationFormik.errors.fullAddress && (
            <p className="mt-1 text-sm text-red-500">
              {locationFormik.errors.fullAddress}
            </p>
          )}
      </div>

      {/* مختصات جغرافیایی */}
      <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-2">
        <div>
          <label htmlFor="longitude" className={labelClass}>
            طول جغرافیایی
          </label>
          <input
            id="longitude"
            name="longitude"
            value={locationFormik.values.longitude}
            onChange={locationFormik.handleChange}
            onBlur={locationFormik.handleBlur}
            placeholder="طول جغرافیایی را وارد کنید"
            className={inputClass}
          />
          {locationFormik.touched.longitude &&
            locationFormik.errors.longitude && (
              <p className="mt-1 text-sm text-red-500">
                {locationFormik.errors.longitude}
              </p>
            )}
        </div>

        <div>
          <label htmlFor="latitude" className={labelClass}>
            عرض جغرافیایی
          </label>

          <input
            id="latitude"
            name="latitude"
            value={locationFormik.values.latitude}
            onChange={locationFormik.handleChange}
            onBlur={locationFormik.handleBlur}
            placeholder="عرض جغرافیایی را وارد کنید"
            className={inputClass}
          />
          {locationFormik.touched.latitude &&
            locationFormik.errors.latitude && (
              <p className="mt-1 text-sm text-red-500">
                {locationFormik.errors.latitude}
              </p>
            )}
        </div>
      </div>

      {/* نقشه تعاملی */}
      <div className="mt-8 h-[178px] w-full overflow-hidden rounded-[19px]">
        <MapContainer
          center={markerPosition}
          zoom={12}
          className="h-full w-full"
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <MapViewUpdater
            latitude={locationFormik.values.latitude}
            longitude={locationFormik.values.longitude}
          />

          <MapClickHandler />

          {validLatitude && validLongitude && (
            <Marker position={markerPosition} icon={defaultIcon} />
          )}
        </MapContainer>
      </div>

      <p className="mt-2 text-[12px] text-[#777777]">
        برای انتخاب موقعیت، روی نقطه دلخواه نقشه کلیک کن.
      </p>

      {/* دکمه ویرایش اطلاعات */}
      <div className="mt-6 flex justify-start">
        <button
          type="submit"
          disabled={updateProfile.isPending}
          className="flex h-[42px] items-center gap-2 rounded-[13px] bg-[#008F7A] px-5 text-[14px] text-white transition hover:bg-[#007866] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {updateProfile.isPending ? "در حال ذخیره..." : "ویرایش اطلاعات"}
        </button>
      </div>
    </form>
  );
};

export default Location;
