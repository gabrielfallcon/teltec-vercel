import axios from 'axios';

export const api = axios.create({
  baseURL: process.env.STRAPI_API_URL || 'https://api.teltec.com.br',
});
