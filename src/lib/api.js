import axios from "axios";

let api = axios.create({
  baseURL: "http://api.team-sync.space",
  withCredentials: true,
});

export default api;