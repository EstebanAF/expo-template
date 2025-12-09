import Screen from '@/components/screen';
import { router } from 'expo-router';
import { Button, Text, View } from 'react-native';

export default function Tab() {
  return (
    <Screen>
      <Text className="text-yellow-500 text-2xl font-bold">Tab test [Settings]</Text>
      <Button title="Go to Home" onPress={() => router.push('/')} />
      <View className="bg-green-500 w-full h-full"></View>
    </Screen>
  );
}
