import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { AppTabBar } from '@/components/navigation/AppTabBar';
import { DemoListPage } from '@/pages/demo/DemoListPage';
import { HomePage } from '@/pages/home/HomePage';
import { SettingsPage } from '@/pages/settings/SettingsPage';
import type { MainTabParamList } from '@/navigation/types';

const Tab = createBottomTabNavigator<MainTabParamList>();

export function MainTabs() {
  return (
    <Tab.Navigator
      tabBar={(props) => <AppTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomePage}
        options={{
          title: '首页',
        }}
      />
      <Tab.Screen
        name="DemoList"
        component={DemoListPage}
        options={{
          title: '列表',
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsPage}
        options={{
          title: '设置',
        }}
      />
    </Tab.Navigator>
  );
}
