import { Link, NavLink } from 'react-router-dom';

export function Header() {
  const userId = localStorage.getItem('userId');

  return (
    <header className="w-full bg-slate-900 text-white shadow-md">
      <div className="w-full max-w-full mx-auto flex items-center justify-between px-8 py-4">
        
        {/* 좌측 로고 */}
        <Link to="/posts" className="text-xl font-bold tracking-wide">
          DB 게시판
        </Link>

        {/* 우측 메뉴 */}
        <nav className="flex gap-8 text-sm">
          <NavLink
            to="/posts"
            className={({ isActive }) =>
              isActive ? 'font-semibold text-emerald-300' : 'hover:text-emerald-300'
            }
          >
            게시글 목록
          </NavLink>

          <NavLink
            to="/posts/write"
            className={({ isActive }) =>
              isActive ? 'font-semibold text-emerald-300' : 'hover:text-emerald-300'
            }
          >
            글쓰기
          </NavLink>

          {userId ? (
            <button
              onClick={() => {
                localStorage.removeItem('userId');
                window.location.href = '/login';
              }}
              className="hover:text-emerald-300"
            >
              로그아웃
            </button>
          ) : (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  isActive ? 'font-semibold text-emerald-300' : 'hover:text-emerald-300'
                }
              >
                로그인
              </NavLink>

              <NavLink
                to="/register"
                className={({ isActive }) =>
                  isActive ? 'font-semibold text-emerald-300' : 'hover:text-emerald-300'
                }
              >
                회원가입
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
