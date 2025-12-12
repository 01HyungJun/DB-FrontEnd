import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { login, register } from './api';
import type {
  LoginRequest,
  LoginResponseData,
  RegisterRequest,
  RegisterResponseData,
} from './types';

export function useLoginMutation() {
  const navigate = useNavigate();

  return useMutation<LoginResponseData, Error, LoginRequest>({
    mutationFn: login,
    onSuccess: (data) => {
      localStorage.setItem('userId', String(data.userId));
      navigate('/posts');
    },
  });
}

export function useRegisterMutation() {
  const navigate = useNavigate();

  return useMutation<RegisterResponseData, Error, RegisterRequest>({
    mutationFn: register,
    onSuccess: (data) => {
      localStorage.setItem('userId', String(data.userId));
      navigate('/posts');
    },
  });
}