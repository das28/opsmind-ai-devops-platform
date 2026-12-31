
import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  timeout: 10000,
});

export const getBackendHealth = async () => {
  const response = await api.get("/health");
  return response.data;
};

export const getContainers = async () => {
  const response = await api.get("/containers");
  return response.data;
};

export const getContainerSummary = async () => {
  const response = await api.get("/containers/summary");
  return response.data;
};

export default api;
