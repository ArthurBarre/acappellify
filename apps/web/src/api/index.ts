import axios from "axios";

export const http = axios.create({
  baseURL: "/api", // via nginx -> Nest
  withCredentials: false,
  timeout: 10 * 60 * 1000, // 10 minutes
});

// Interceptor réponse (erreurs propres)
http.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error)) {
      const message =
        error.response?.data?.message ||
        error.response?.data ||
        error.message ||
        "Une erreur réseau est survenue";
      return Promise.reject(new Error(message));
    }

    return Promise.reject(error);
  }
);
