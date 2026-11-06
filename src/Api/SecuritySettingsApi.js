import Axios from "./axios";

export const getSecurityInfo = async () => {
  const response = await Axios.get("/SharePanel/GetSecurityInfo");
  return response.data;
};

export const editSecurity = async (securityData) => {
  const response = await Axios.put(
    "/SharePanel/EditSecurity",
    securityData
  );

  return response.data;
};