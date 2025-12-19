import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useAuthStore } from '@/store/auth';
import { View } from 'react-native';

export default function HomeScreen() {
  const { User, logout } = useAuthStore();

  return (
    <View className="flex-1 items-center justify-center">
      <Text>{User?.userName}</Text>

      <Button variant={'destructive'} onPress={logout}>
        <Text>Logout</Text>
      </Button>
    </View>
  );
}
