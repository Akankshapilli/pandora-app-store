import API from "./api";

export const getAllApps = async () => {
  const response = await API.get("/apps");
  return response.data;
};

export const getAppById = async (id) => {
  const response = await API.get(`/apps/${id}`);
  return response.data;
};

export const getAppDetails = async (id) => {
  const response = await API.get(`/apps/${id}`);
  return response.data;
};

export const getAppsByCategory = async (category) => {
  const response = await API.get(`/apps/category/${category}`);
  return response.data;
};

export const searchApps = async (query) => {
  const response = await API.get(`/apps/search?name=${query}`);
  return response.data;
};
