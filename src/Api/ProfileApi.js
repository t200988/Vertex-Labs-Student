import api from "./axios";

const getProfileInfo = async () => {
  const response = await api.get("/SharePanel/GetProfileInfo");
  return response.data;
};

export default getProfileInfo;

export const updateProfileInfo = async (profileData) => {
  const response = await api.put(
    "/SharePanel/UpdateProfileInfo",
    profileData
  );

  return response.data;
};

export const addProfileImage = async (formData) => {
  const response = await api.post(
    "/SharePanel/AddProfileImage",
    formData
  );

  return response.data;
};

export const selectProfileImage = async (imageId) => {
  const formData = new FormData();
  formData.append("ImageId", imageId);

  const response = await api.post(
    "/SharePanel/SelectProfileImage",
    formData
  );

  return response.data;
};

export const deleteProfileImage = async (imageId) => {
  const formData = new FormData();
  formData.append("DeleteEntityId", imageId);

  const response = await api.delete(
    "/SharePanel/DeleteProfileImage",
    { data: formData }
  );

  return response.data;
};