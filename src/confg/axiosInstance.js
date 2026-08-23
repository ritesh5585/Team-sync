import axios from "axios";

export const axiosinstance = axios.create({
    baseURL: "https://team-sync-backend-n78w.onrender.com/api",
    withCredentials: true
})

axiosinstance.interceptors.response.use(
    (response) => response,
    async (error) => {
        let originalReq = error.config

        if (error?.response?.status === 401 && !originalReq.retry) {
            originalReq.retry = true;

            try {
                await axiosinstance.get("/auth/get-accessToken");
                return axiosinstance(originalReq);
            } catch (err) {
                window.location.href = "/login";
                return Promise.reject(err);
            }
        }

        return Promise.reject(error);
    }
)