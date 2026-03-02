import axios from "axios";

const BASE_URL = "http://localhost:3000";

export const getOverview = (userId) =>
  axios.get(`${BASE_URL}/dashboard/${userId}`);

export const getCategory = (userId) =>
  axios.get(`${BASE_URL}/dashboard/category/${userId}`);

export const getTrend = (userId) =>
  axios.get(`${BASE_URL}/dashboard/trend/${userId}`);

export const getAlerts = (userId) =>
  axios.get(`${BASE_URL}/dashboard/alerts/${userId}`);

export const getExplanation = (userId) =>
  axios.get(`${BASE_URL}/dashboard/explanation/${userId}`);
