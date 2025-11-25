import axios from "axios";
export const BASE_URL = "http://localhost:3003";
export const http = axios.create({
  baseURL: BASE_URL,
 
});