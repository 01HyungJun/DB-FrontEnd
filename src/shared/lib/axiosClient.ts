import axios from 'axios';

export const axiosClient = axios.create({
  baseURL: 'http://localhost:8080/api/v1',
  withCredentials: false,
});

// 예: 공통 헤더(userId 등) 붙이고 싶을 때
axiosClient.interceptors.request.use((config) => {
  const userId = localStorage.getItem('userId');
  if (userId) {
    // 백엔드에서 필요하면 이 헤더 읽어서 사용
    config.headers['X-USER-ID'] = userId;
  }
  return config;
});