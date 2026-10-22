
import axios from "axios";

const api = axios.create({
  baseURL: "https://fe-api.hexorix.net",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
