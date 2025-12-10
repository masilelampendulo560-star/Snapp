import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';
import Avatar from '../../components/common/Avatar';

const CHATS = [
    { id: '1', user: 'Alex Johnson', lastMessage: 'See you tomorrow! 👋', time: '2m', unread: 2 },
    { id: '2', user: 'Dev Team', lastMessage: 'Meeting aligned for 3 PM', time: '1h', unread: 0 },
    { id: '3', user: 'Mom', lastMessage: 'Call me when you can', time: '3h', unread: 1 },
];

export default function ChatListScreen({ navigation }) {
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={styles.title}>Messages</Text>
            </View>

            <FlatList
                data={CHATS}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.chatItem}
                        onPress={() => navigation.navigate('ChatDetail', { userName: item.user })}
                    >
                        <Avatar size={50} />
                        <View style={styles.chatInfo}>
                            <View style={styles.row}>
                                <Text style={styles.userName}>{item.user}</Text>
                                <Text style={styles.time}>{item.time}</Text>
                            </View>
                            <View style={styles.row}>
                                <Text style={styles.lastMessage} numberOfLines={1}>{item.lastMessage}</Text>
                                {item.unread > 0 && (
                                    <View style={styles.badge}>
                                        <Text style={styles.badgeText}>{item.unread}</Text>
                                    </View>
                                )}
                            </View>
                        </View>
                    </TouchableOpacity>
                )}
            />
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
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
        backgroundColor: theme.colors.surface,
    },
    title: {
        fontFamily: theme.typography.fontFamily.bold,
        fontSize: theme.typography.sizes.h1,
        color: theme.colors.text,
    },
    chatItem: {
        flexDirection: 'row',
        padding: theme.spacing.m,
        backgroundColor: theme.colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
        alignItems: 'center',
    },
    chatInfo: {
        flex: 1,
        marginLeft: theme.spacing.m,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    userName: {
        fontFamily: theme.typography.fontFamily.bold,
        fontSize: theme.typography.sizes.body,
        color: theme.colors.text,
    },
    time: {
        fontFamily: theme.typography.fontFamily.regular,
        fontSize: theme.typography.sizes.small,
        color: theme.colors.textSecondary,
    },
    lastMessage: {
        flex: 1,
        fontFamily: theme.typography.fontFamily.regular,
        fontSize: theme.typography.sizes.body,
        color: theme.colors.textSecondary,
        marginRight: theme.spacing.s,
    },
    badge: {
        backgroundColor: theme.colors.primary,
        borderRadius: theme.borderRadius.round,
        paddingHorizontal: 8,
        paddingVertical: 2,
    },
    badgeText: {
        color: theme.colors.surface,
        fontSize: 10,
        fontWeight: 'bold',
    },
});
