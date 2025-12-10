```javascript
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WelcomeScreen from '../screens/auth/WelcomeScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import SignupScreen from '../screens/auth/SignupScreen';
import MainTabNavigator from './MainTabNavigator';
import CreatePostScreen from '../screens/post/CreatePostScreen';
import CameraScreen from '../screens/post/CameraScreen';
import ChatScreen from '../screens/chat/ChatScreen';
import NearbyUsersScreen from '../screens/main/NearbyUsersScreen';
import SupportPodScreen from '../screens/community/SupportPodScreen';
import ReportScreen from '../screens/safety/ReportScreen';
import NotificationsScreen from '../screens/notifications/NotificationsScreen';
import CreatorDashboardScreen from '../screens/monetization/CreatorDashboardScreen';
import ChatListScreen from '../screens/chat/ChatListScreen';
import { theme } from '../theme/theme';
import { useAuth } from '../context/AuthContext';

const Stack = createNativeStackNavigator();

function AuthStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.colors.background },
      }}
    >
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />
    </Stack.Navigator>
  );
}

function MainStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.colors.background },
      }}
    >
      <Stack.Screen name="MainTabs" component={MainTabNavigator} />
      <Stack.Screen 
        name="CreatePost" 
        component={CreatePostScreen} 
        options={{ presentation: 'modal' }}
      />
      <Stack.Screen name="Camera" component={CameraScreen} />
      <Stack.Screen name="ChatList" component={ChatListScreen} />
      <Stack.Screen name="ChatDetail" component={ChatScreen} />
      <Stack.Screen name="NearbyUsers" component={NearbyUsersScreen} />
      <Stack.Screen name="SupportPods" component={SupportPodScreen} />
      <Stack.Screen name="Report" component={ReportScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="CreatorDashboard" component={CreatorDashboardScreen} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return null; 
  }

  return (
    <NavigationContainer>
      {user ? <MainStack /> : <AuthStack />}
    </NavigationContainer>
  );
}
```
