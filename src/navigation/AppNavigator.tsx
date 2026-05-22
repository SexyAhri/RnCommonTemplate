import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { MainTabs } from '@/navigation/MainTabs';
import { LoginPage } from '@/pages/auth/LoginPage';
import { DemoDetailPage } from '@/pages/demo/DemoDetailPage';
import type { RootStackParamList } from '@/navigation/types';
import { colors } from '@/styles/theme';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: colors.background,
          },
        }}
      >
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="Login" component={LoginPage} />
        <Stack.Screen name="DemoDetail" component={DemoDetailPage} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
