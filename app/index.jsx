import Screen from '@/components/screen';
import { router } from 'expo-router';
import { Button, Text, View } from 'react-native';

export default function Tab() {
  return (
    <Screen>
      <View className=" bg-blue-500 w-full h-full">  
        <Text className="text-red-500 text-2xl font-bold">Tab [Home]</Text>
        <Button title="Go to Settings" onPress={() => router.push('/settings')} />
      </View>
    </Screen>
  );
}

