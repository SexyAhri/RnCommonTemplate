import type { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList>;
  Login: undefined;
  DemoDetail: {
    id: string;
    title: string;
  };
};

export type MainTabParamList = {
  Home: undefined;
  DemoList: undefined;
  Settings: undefined;
};
