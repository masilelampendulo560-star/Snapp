import React, { useState } from 'react';
import { View, StyleSheet, FlatList, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';
import StoryRail from '../../components/feed/StoryRail';
import FeedPost from '../../components/feed/FeedPost';

// Mock Data
const MOCK_STORIES = [
    { id: '1', user: { name: 'Alex', avatar: 'https://i.pravatar.cc/150?u=1' } },
    { id: '2', user: { name: 'Sam', avatar: 'https://i.pravatar.cc/150?u=2' } },
    { id: '3', user: { name: 'Jordan', avatar: 'https://i.pravatar.cc/150?u=3' } },
    { id: '4', user: { name: 'Casey', avatar: 'https://i.pravatar.cc/150?u=4' } },
    { id: '5', user: { name: 'Taylor', avatar: 'https://i.pravatar.cc/150?u=5' } },
];

const MOCK_POSTS = [
    {
        id: '1',
        user: { name: 'Alex Johnson', avatar: 'https://i.pravatar.cc/150?u=1' },
        location: 'Central Park, NY',
        image: 'https://images.unsplash.com/photo-1546026423-cc4642628d2b',
        caption: 'Great day at the park! 🌳☀️ #nature #weekend',
        likes: 124,
        timestamp: '2 hours ago',
    },
    {
        id: '2',
        user: { name: 'Sam Smith', avatar: 'https://i.pravatar.cc/150?u=2' },
        location: 'San Francisco, CA',
        image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34',
        caption: 'City lights 🌉',
        likes: 89,
        timestamp: '4 hours ago',
    },
    {
        id: '3',
        user: { name: 'Jordan Lee', avatar: 'https://i.pravatar.cc/150?u=3' },
        location: null,
        image: null,
        caption: 'Just thinking about how amazing this app is going to be! 🚀',
        likes: 45,
        timestamp: '5 hours ago',
    },
];

export default function HomeScreen() {
    const [refreshing, setRefreshing] = useState(false);

    const onRefresh = () => {
        setRefreshing(true);
        setTimeout(() => {
            setRefreshing(false);
        }, 2000);
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <FlatList
                data={MOCK_POSTS}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <FeedPost post={item} />}
                ListHeaderComponent={<StoryRail stories={MOCK_STORIES} />}
                contentContainerStyle={styles.listContent}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.colors.primary} />
                }
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    listContent: {
        paddingBottom: 80, // Space for tab bar
    },
});
