import { useMutation } from '@tanstack/react-query';
import { router } from 'expo-router';

import { useAuthStore } from '@/store/auth';
import { loginApi } from '../api/login.api';

export function useLogin() {
  const { setTokens, setUserDetails } = useAuthStore((state) => state);

  return useMutation({
    mutationFn: loginApi,
    onSuccess: (data) => {
      setUserDetails({ userName: data.username });
      setTokens({ access: data.access, refresh: data.refresh });

      router.replace('/(main)');
    },
    onError: () => {
      alert('Something went wrong');
    },
  });
}
