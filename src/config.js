// Use relative URL in development to leverage proxy, or absolute URL from env
export const API_URL = process.env.REACT_APP_API_URL || '/api'; 

export const API_CONFIG = {
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
}; 