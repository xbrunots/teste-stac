import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack>
        <Stack.Screen 
          name="index" 
          options={{ 
            title: 'STAC App Builder',
            headerStyle: { backgroundColor: '#2563EB' },
            headerTintColor: '#FFFFFF',
            headerTitleStyle: { fontWeight: 'bold' }
          }} 
        />
      </Stack>
    </GestureHandlerRootView>
  );
}