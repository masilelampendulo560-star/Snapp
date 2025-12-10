import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Plus } from 'lucide-react-native';
import { theme } from '../../theme/theme';
import Avatar from '../common/Avatar';

export default function StoryRail({ stories = [] }) {
    return (
        <View style={styles.container}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                {/* Add Story Button */}
                <TouchableOpacity style={styles.storyItem}>
                    <View style={[styles.storyRing, { borderColor: 'transparent' }]}>
                        <Avatar size={60} />
                        <View style={styles.addIcon}>
                            <Plus size={16} color={theme.colors.surface} />
                        </View>
                    </View>
                    <Text style={styles.storyUsername}>Your Story</Text>
                </TouchableOpacity>

                {/* User Stories */}
                {stories.map((story) => (
                    <TouchableOpacity key={story.id} style={styles.storyItem}>
                        <View style={styles.storyRing}>
                            <Avatar source={story.user.avatar} size={60} style={styles.avatar} />
                        </View>
                        <Text style={styles.storyUsername} numberOfLines={1}>{story.user.name}</Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingVertical: theme.spacing.m,
        backgroundColor: theme.colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
    },
    scrollContent: {
        paddingHorizontal: theme.spacing.m,
    },
    storyItem: {
        marginRight: theme.spacing.m,
        alignItems: 'center',
        width: 70,
    },
    storyRing: {
        width: 68,
        height: 68,
        borderRadius: 34,
        borderWidth: 2,
        borderColor: theme.colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: theme.spacing.xs,
        position: 'relative',
    },
    avatar: {
        borderWidth: 2,
        borderColor: theme.colors.surface,
    },
    addIcon: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: theme.colors.primary,
        borderRadius: 12,
        width: 24,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: theme.colors.surface,
    },
    storyUsername: {
        fontFamily: theme.typography.fontFamily.regular,
        fontSize: theme.typography.sizes.small,
        color: theme.colors.text,
        textAlign: 'center',
    },
});
