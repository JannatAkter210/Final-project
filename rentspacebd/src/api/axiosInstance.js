import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://onrender.com",
});

// লগইন টোকেন স্বয়ংক্রিয়ভাবে ব্যাকএন্ডে পাঠানোর জন্য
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
