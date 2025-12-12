import { useState } from 'react';
import type { FormEvent } from 'react';

export type RegisterFormValues = {
  email: string;
  password: string;
  passwordConfirm: string;
  nickname: string;
};

type RegisterFormProps = {
  onSubmit?: (values: RegisterFormValues) => void;
  isLoading?: boolean;
};

export function RegisterForm({ onSubmit, isLoading }: RegisterFormProps) {
  const [values, setValues] = useState<RegisterFormValues>({
    email: '',
    password: '',
    passwordConfirm: '',
    nickname: '',
  });

  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!values.email.trim() || !values.password.trim() || !values.nickname.trim()) {
      setError('이메일, 비밀번호, 닉네임을 모두 입력해 주세요.');
      return;
    }

    if (values.password !== values.passwordConfirm) {
      setError('비밀번호와 비밀번호 확인이 일치하지 않습니다.');
      return;
    }

    setError(null);
    onSubmit?.(values);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-6">
      {error && (
        <div className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="space-y-1">
        <label htmlFor="email" className="block text-sm font-medium text-slate-700">
          이메일
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
          placeholder="example@test.com"
          value={values.email}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, email: e.target.value }))
          }
        />
      </div>

      <div className="space-y-1">
        <label htmlFor="nickname" className="block text-sm font-medium text-slate-700">
          닉네임
        </label>
        <input
          id="nickname"
          type="text"
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
          placeholder="닉네임을 입력하세요"
          value={values.nickname}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, nickname: e.target.value }))
          }
        />
      </div>

      <div className="space-y-1">
        <label htmlFor="password" className="block text-sm font-medium text-slate-700">
          비밀번호
        </label>
        <input
          id="password"
          type="password"
          autoComplete="new-password"
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
          placeholder="비밀번호를 입력하세요"
          value={values.password}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, password: e.target.value }))
          }
        />
      </div>

      <div className="space-y-1">
        <label
          htmlFor="passwordConfirm"
          className="block text-sm font-medium text-slate-700"
        >
          비밀번호 확인
        </label>
        <input
          id="passwordConfirm"
          type="password"
          autoComplete="new-password"
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
          placeholder="비밀번호를 한 번 더 입력하세요"
          value={values.passwordConfirm}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, passwordConfirm: e.target.value }))
          }
        />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full rounded-md bg-emerald-600 px-3 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isLoading ? '회원가입 중...' : '회원가입'}
      </button>
    </form>
  );
}