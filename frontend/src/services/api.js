import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  const requestUrl = config.url || "";
  const isPublicRoute = ["token/", "register/"].some((route) => requestUrl.includes(route));

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  } else if (!isPublicRoute) {
    console.warn("Sesión no encontrada para esta solicitud");
  }

  return config;
});

api.interceptors.response.use(
  response => response,
  error => {
    const requestUrl = error.config?.url || "";
    const isPublicRoute = ["token/", "register/"].some((route) => requestUrl.includes(route));

    if (error.response?.status === 401 && !isPublicRoute) {
      console.error("❌ 401 - Token inválido o expirado");
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;