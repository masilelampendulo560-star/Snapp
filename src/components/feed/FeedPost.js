import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { Heart, MessageCircle, Share2, MoreHorizontal, Bookmark } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { theme } from '../../theme/theme';
import Avatar from '../common/Avatar';

const { width } = Dimensions.get('window');

export default function FeedPost({ post }) {
    const [liked, setLiked] = useState(false);

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.userInfo}>
                    <Avatar source={post.user.avatar} size={40} />
                    <View style={styles.userText}>
                        <Text style={styles.username}>{post.user.name}</Text>
                        <Text style={styles.location}>{post.location || 'Unknown Location'}</Text>
                    </View>
                </View>
                <TouchableOpacity>
                    <MoreHorizontal size={24} color={theme.colors.text} />
                </TouchableOpacity>
            </View>

            {/* Content */}
            <View style={styles.content}>
                {post.image && (
                    <Image source={{ uri: post.image }} style={styles.postImage} resizeMode="cover" />
                )}
                <Text style={styles.caption}>
                    <Text style={styles.username}>{post.user.name}</Text> {post.caption}
                </Text>
            </View>

            {/* Actions */}
            <View style={styles.actions}>
                <View style={styles.leftActions}>
                    <TouchableOpacity
                        onPress={() => {
                            setLiked(!liked);
                            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                        }}
                        style={styles.actionButton}
                    >
                        <Heart
                            size={28}
                            color={liked ? theme.colors.error : theme.colors.text}
                            fill={liked ? theme.colors.error : 'transparent'}
                        />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionButton}>
                        <MessageCircle size={28} color={theme.colors.text} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionButton}>
                        <Share2 size={28} color={theme.colors.text} />
                    </TouchableOpacity>
                </View>
                <TouchableOpacity>
                    <Bookmark size={28} color={theme.colors.text} />
                </TouchableOpacity>
            </View>

            {/* Stats */}
            <View style={styles.stats}>
                <Text style={styles.likes}>{post.likes} likes</Text>
                <Text style={styles.time}>{post.timestamp}</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: theme.colors.surface,
        marginBottom: theme.spacing.m,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: theme.spacing.m,
    },
    userInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    userText: {
        marginLeft: theme.spacing.s,
    },
    username: {
        fontFamily: theme.typography.fontFamily.bold,
        fontSize: theme.typography.sizes.body,
        color: theme.colors.text,
    },
    location: {
        fontFamily: theme.typography.fontFamily.regular,
        fontSize: theme.typography.sizes.small,
        color: theme.colors.textSecondary,
    },
    content: {
        width: width,
    },
    postImage: {
        width: width,
        height: width, // Square aspect ratio for simplicity
    },
    caption: {
        padding: theme.spacing.m,
        fontFamily: theme.typography.fontFamily.regular,
        fontSize: theme.typography.sizes.body,
        color: theme.colors.text,
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: theme.spacing.m,
        paddingBottom: theme.spacing.s,
    },
    leftActions: {
        flexDirection: 'row',
    },
    actionButton: {
        marginRight: theme.spacing.m,
    },
    stats: {
        paddingHorizontal: theme.spacing.m,
        paddingBottom: theme.spacing.m,
    },
    likes: {
        fontFamily: theme.typography.fontFamily.bold,
        fontSize: theme.typography.sizes.body,
        color: theme.colors.text,
    },
    time: {
        fontFamily: theme.typography.fontFamily.regular,
        fontSize: theme.typography.sizes.small,
        color: theme.colors.textSecondary,
        marginTop: theme.spacing.xs,
    },
});
