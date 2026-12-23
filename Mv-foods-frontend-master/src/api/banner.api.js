import axiosInstance from "./axiosInstance";

export const getBanners = async () => {
  const response = await axiosInstance.get("/banner");
  return response.data;
};
