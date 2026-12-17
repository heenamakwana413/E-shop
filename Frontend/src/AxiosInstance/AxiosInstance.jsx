import axios from "axios";

const token = localStorage.getItem("userToken");

const instance = axios.create({
  baseURL: `${import.meta.env.VITE_BASE_URL}`,
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

export default instance;
