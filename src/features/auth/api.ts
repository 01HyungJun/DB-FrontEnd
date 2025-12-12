import { axiosClient } from '../../shared/lib/axiosClient';
import type { ApiResponse } from '../../shared/api/types';
import type {
  LoginRequest,
  LoginResponseData,
  RegisterRequest,
  RegisterResponseData,
} from './types';

export async function login(
  body: LoginRequest,
): Promise<LoginResponseData> {
  try {
    const res = await axiosClient.post<ApiResponse<LoginResponseData>>(
      '/auth/login',
      body,
    );

    if (!res.data.success || !res.data.data) {
      throw new Error(res.data.error?.message ?? '로그인에 실패했습니다.');
    }

    return res.data.data;
  } catch (err: any) {
    // axios 에러인 경우 서버 메시지 우선 사용
    const serverMsg =
      err?.response?.data?.error?.message ||
      err?.response?.data?.message ||
      err?.message;

    throw new Error(serverMsg ?? '로그인에 실패했습니다.');
  }
}

export async function register(
  body: RegisterRequest,
): Promise<RegisterResponseData> {
  const res = await axiosClient.post<ApiResponse<RegisterResponseData>>(
    '/auth/register',
    body,
  );

  if (!res.data.success || !res.data.data) {
    throw new Error(res.data.error?.message ?? '회원가입에 실패했습니다.');
  }

  return res.data.data;
}