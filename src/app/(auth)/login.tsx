import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

import { LoginForm } from '@/features/auth/components/login-form';
import { useLogin } from '@/features/auth/hooks/use-login';

export default function LoginScreen() {
  const { mutate, isPending } = useLogin();

  return (
    <KeyboardAwareScrollView contentContainerClassName="flex-1 justify-center items-center p-2">
      <LoginForm className="w-full max-w-lg" handleSumit={mutate} isSubmitting={isPending} />
    </KeyboardAwareScrollView>
  );
}
