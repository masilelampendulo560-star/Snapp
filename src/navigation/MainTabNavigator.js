import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, Search, PlusSquare, Play, User, Bell, HeartHandshake, MessageCircle } from 'lucide-react-native';
import { View, TouchableOpacity } from 'react-native';
import HomeScreen from '../screens/main/HomeScreen';
import ExploreScreen from '../screens/explore/ExploreScreen';
import ChatListScreen from '../screens/chat/ChatListScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import CreatePostScreen from '../screens/post/CreatePostScreen';
import ReelsScreen from '../screens/reels/ReelsScreen';
import { theme } from '../theme/theme';

const Tab = createBottomTabNavigator();

const HomeHeaderRight = ({ navigation }) => (
    <View style={{ flexDirection: 'row', marginRight: 16 }}>
        <TouchableOpacity onPress={() => navigation.navigate('SupportPods')} style={{ marginRight: 16 }}>
            <HeartHandshake size={24} color={theme.colors.text} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('ChatList')} style={{ marginRight: 16 }}>
            <MessageCircle size={24} color={theme.colors.text} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Notifications')}>
            <Bell size={24} color={theme.colors.text} />
        </TouchableOpacity>
    </View>
);

export default function MainTabNavigator() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: theme.colors.surface,
                    borderTopColor: theme.colors.border,
                    height: 60,
                    paddingBottom: 8,
                    paddingTop: 8,
                },
                tabBarActiveTintColor: theme.colors.primary,
                tabBarInactiveTintColor: theme.colors.textSecondary,
                tabBarShowLabel: false,
            }}
        >
            <Tab.Screen
                name="Feed"
                component={HomeScreen}
                options={({ navigation }) => ({
                    tabBarIcon: ({ color }) => <Home size={24} color={color} />,
                    headerShown: true,
                    headerRight: () => (
                        <HomeHeaderRight navigation={navigation} />
                    ),
                    headerTitle: 'Snap',
                    headerTitleStyle: { fontFamily: theme.typography.fontFamily.bold, color: theme.colors.primary, fontSize: 24 }
                })}
            />
            <Tab.Screen
                name="Explore"
                component={ExploreScreen}
                options={{
                    tabBarIcon: ({ color }) => <Search size={24} color={color} />,
                }}
            />
            <Tab.Screen
                name="Create"
                component={CreatePostScreen}
                options={{
                    tabBarIcon: ({ color }) => <PlusSquare size={24} color={color} />,
                    presentation: 'modal',
                }}
                listeners={({ navigation }) => ({
                    tabPress: (e) => {
                        e.preventDefault();
                        navigation.navigate('CreatePost');
                    },
                })}
            />
            <Tab.Screen
                name="Reels"
                component={ReelsScreen}
                options={{
                    tabBarIcon: ({ color }) => <Play size={24} color={color} />,
                    tabBarStyle: { backgroundColor: 'black', borderTopColor: '#333' },
                    tabBarActiveTintColor: 'white',
                }}
            />
            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    tabBarIcon: ({ color }) => <User size={24} color={color} />,
                }}
            />
        </Tab.Navigator>
    );
}
