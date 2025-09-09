import axios from "axios";

const instance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || "http://localhost:8080",
  withCredentials: true,
});

instance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); // 동료 코드와 규칙 통일
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

instance.interceptors.response.use(
  (res) => res,
  (err) => {
    const msg = err?.response?.data?.error?.message || err.message;
    console.error("[API ERROR]", msg, err?.response);
    throw err;
  }
);

export default instance;
