import { axiosClient } from '../../shared/lib/axiosClient';
import type { ApiResponse } from '../../shared/api/types';
import type { GetCategoriesData } from './types';

export async function fetchCategories(): Promise<GetCategoriesData> {
  const res = await axiosClient.get<ApiResponse<GetCategoriesData>>('/categories');

  if (!res.data.success || !res.data.data) {
    throw new Error(res.data.error?.message ?? '카테고리 목록 조회에 실패했습니다.');
  }

  return res.data.data;
}