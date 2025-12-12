import type { RegisterFormValues } from '../components/RegisterForm';
import { RegisterForm } from '../components/RegisterForm';
import { useRegisterMutation } from '../hooks';

export function RegisterPage() {
  const registerMutation = useRegisterMutation();

  const handleRegister = (values: RegisterFormValues) => {
    registerMutation.mutate({
      email: values.email,
      password: values.password,
      nickname: values.nickname,
    });
  };

  return (
    <div className="w-fit bg-white rounded-2xl shadow-lg px-12 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">회원가입</h1>
        <p className="text-sm text-slate-500">
          이메일과 닉네임, 비밀번호를 입력해 회원가입을 진행하세요.
        </p>
      </header>

      <RegisterForm
        onSubmit={handleRegister}
        isLoading={registerMutation.isPending}
      />

      {registerMutation.isError && (
        <p className="mt-4 text-sm text-red-600">
          {registerMutation.error?.message ??
            '회원가입에 실패했습니다. 입력 정보를 확인해 주세요.'}
        </p>
      )}
    </div>
  );
}