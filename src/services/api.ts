import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://abundant-diamond-dbc23c137e.strapiapp.com/api/',
  headers: {
    'Content-Type': 'application/json',
  },
});
