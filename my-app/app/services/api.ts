import axios from "axios";

const BASE_URL = "http://localhost:8000/api"; // change to your Django backend

export const loginUser = async (email: string, password: string) => {
  // expected backend: returns { token, user }
  const res = await axios.post(`${BASE_URL}/login/`, { email, password });
  return res.data;
};

export const signupUser = async (username: string, email: string, password: string) => {
  const res = await axios.post(`${BASE_URL}/signup/`, { username, email, password });
  return res.data;
};

export const getFeed = async () => {
  const res = await axios.get(`${BASE_URL}/feed/`);
  return res.data;
};
