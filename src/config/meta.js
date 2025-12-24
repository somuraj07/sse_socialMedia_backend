import axios from "axios";

export const metaApi = axios.create({
  baseURL: "https://graph.facebook.com/v19.0",
});
