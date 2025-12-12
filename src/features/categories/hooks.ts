import { useQuery } from '@tanstack/react-query';
import { fetchCategories } from './api';
import type { GetCategoriesData } from './types';

export function useCategories() {
  return useQuery<GetCategoriesData>({
    queryKey: ['categories'],
    queryFn: fetchCategories,
  });
}