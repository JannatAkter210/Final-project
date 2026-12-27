import axios from "axios";

const serverHost = "renter-server-5s5v";
const axiosInstance = axios.create({
  baseURL: `https://${serverHost}about:sanitized`,
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosInstance;
