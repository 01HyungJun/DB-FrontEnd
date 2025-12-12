import type { LoginFormValues } from '../components/LoginForm';
import { LoginForm } from '../components/LoginForm';
import { useLoginMutation } from '../hooks';

export function LoginPage() {
  const loginMutation = useLoginMutation();

  const handleLogin = (values: LoginFormValues) => {
    loginMutation.mutate({
      email: values.email,
      password: values.password,
    });
  };

  return (
    <div className="w-fit bg-white rounded-2xl shadow-lg px-12 py-10">
      <LoginForm
        onSubmit={handleLogin}
        isLoading={loginMutation.isPending}
      />

      {/* 에러 메시지만 아래에 추가 */}
      {loginMutation.isError && (
        <p className="mt-4 text-sm text-red-600">
          {loginMutation.error?.message ?? '로그인에 실패했습니다.'}
        </p>
      )}
    </div>
  );
}