import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // 에러 났다고 계속 재시도하는 것 방지
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});