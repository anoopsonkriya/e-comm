import axios from "axios";

let api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "https://api.team-sync.space/",
  withCredentials: true,
  timeout: 15000,
});

export default api;