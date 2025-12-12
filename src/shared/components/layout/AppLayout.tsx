import type { ReactNode } from 'react';
import { Header } from './Header';

type AppLayoutProps = {
  children: ReactNode;
};

// export function AppLayout({ children }: AppLayoutProps) {
//   return (
//     <div className="min-h-screen bg-slate-100">
//       <Header />
//       <main className="max-w-4xl mx-auto px-4 py-6">{children}</main>
//     </div>
//   );
// }

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      {/* 상단 공통 헤더 */}
      <Header />

      {/* 헤더 아래 영역: 화면을 가득 채우고, 가운데 정렬 */}
      <main className="flex-1 flex items-center justify-center">
        {children}
      </main>
    </div>
  );
}