import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, Image, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, TrendingUp, Music, Hash } from 'lucide-react-native';
import { theme } from '../../theme/theme';

const TRENDING_TOPICS = [
    { id: '1', name: '#SummerVibes', posts: '1.2M' },
    { id: '2', name: '#TechNews', posts: '856K' },
    { id: '3', name: '#Foodie', posts: '543K' },
    { id: '4', name: '#Travel', posts: '230K' },
];

const EXPLORE_GRID = [
    { id: '1', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9' },
    { id: '2', image: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3' },
    { id: '3', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330' },
    { id: '4', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d' },
    { id: '5', image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e' },
    { id: '6', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d' },
];

export default function ExploreScreen({ navigation }) {
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <View style={styles.searchBar}>
                    <Search size={20} color={theme.colors.textSecondary} />
                    <TextInput
                        style={styles.input}
                        placeholder="Search people, tags, places..."
                        placeholderTextColor={theme.colors.textSecondary}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>
                <TouchableOpacity
                    style={styles.nearbyButton}
                    onPress={() => navigation.navigate('NearbyUsers')}
                >
                    <Text style={styles.nearbyText}>Nearby</Text>
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Trending Tags - Horizontal Scroll */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Trending Now</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.trendingRail}>
                        {TRENDING_TOPICS.map((topic) => (
                            <TouchableOpacity key={topic.id} style={styles.trendCard}>
                                <TrendingUp size={16} color={theme.colors.primary} style={styles.trendIcon} />
                                <Text style={styles.trendName}>{topic.name}</Text>
                                <Text style={styles.trendStats}>{topic.posts}</Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* Masonry-style Grid (Simplified as 2 column) */}
                <View style={styles.gridContainer}>
                    {EXPLORE_GRID.map((item) => (
                        <TouchableOpacity key={item.id} style={styles.gridItem}>
                            <Image source={{ uri: item.image }} style={styles.gridImage} />
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    header: {
        padding: theme.spacing.m,
        backgroundColor: theme.colors.surface,
        flexDirection: 'row', // Added for horizontal layout
        alignItems: 'center', // Added for vertical alignment
    },
    searchBar: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.background,
        borderRadius: theme.borderRadius.m,
        paddingHorizontal: theme.spacing.m,
        paddingVertical: theme.spacing.s,
        borderWidth: 1,
        borderColor: theme.colors.border,
        marginRight: theme.spacing.s,
    },
    nearbyButton: {
        justifyContent: 'center',
        paddingHorizontal: theme.spacing.s,
    },
    nearbyText: {
        color: theme.colors.primary,
        fontFamily: theme.typography.fontFamily.medium,
    },
    input: {
        flex: 1,
        marginLeft: theme.spacing.s,
        fontFamily: theme.typography.fontFamily.regular,
        fontSize: theme.typography.sizes.body,
        color: theme.colors.text,
    },
    scrollContent: {
        paddingBottom: 80,
    },
    section: {
        paddingVertical: theme.spacing.m,
    },
    sectionTitle: {
        paddingHorizontal: theme.spacing.m,
        marginBottom: theme.spacing.s,
        fontFamily: theme.typography.fontFamily.bold,
        fontSize: theme.typography.sizes.h3,
        color: theme.colors.text,
    },
    trendingRail: {
        paddingLeft: theme.spacing.m,
    },
    trendCard: {
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.m,
        marginRight: theme.spacing.m,
        shadowColor: theme.colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
        minWidth: 120,
    },
    trendIcon: {
        marginBottom: theme.spacing.s,
    },
    trendName: {
        fontFamily: theme.typography.fontFamily.medium,
        fontSize: theme.typography.sizes.body,
        color: theme.colors.text,
    },
    trendStats: {
        fontFamily: theme.typography.fontFamily.regular,
        fontSize: theme.typography.sizes.small,
        color: theme.colors.textSecondary,
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        padding: theme.spacing.xs,
    },
    gridItem: {
        width: '33.33%',
        padding: theme.spacing.xs,
        aspectRatio: 1,
    },
    gridImage: {
        width: '100%',
        height: '100%',
        borderRadius: theme.borderRadius.s,
    },
});
