import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Bell } from 'lucide-react-native';
import { theme } from '../../theme/theme';
import Avatar from '../../components/common/Avatar';

const NOTIFICATIONS = [
    { id: '1', text: 'Alex liked your post.', time: '2m ago', read: false },
    { id: '2', text: 'Sam commented: "Amazing!"', time: '1h ago', read: false },
    { id: '3', text: 'Welcome to Snap! Start exploring.', time: '1d ago', read: true },
];

export default function NotificationsScreen({ navigation }) {
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <ArrowLeft size={24} color={theme.colors.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Notifications</Text>
                <Bell size={24} color={theme.colors.primary} />
            </View>

            <FlatList
                data={NOTIFICATIONS}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={[styles.item, !item.read && styles.unreadItem]}>
                        <Avatar size={40} />
                        <View style={styles.content}>
                            <Text style={styles.text}>{item.text}</Text>
                            <Text style={styles.time}>{item.time}</Text>
                        </View>
                        {!item.read && <View style={styles.dot} />}
                    </View>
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
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: theme.spacing.m,
        backgroundColor: theme.colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
    },
    headerTitle: {
        fontFamily: theme.typography.fontFamily.bold,
        fontSize: theme.typography.sizes.h3,
        color: theme.colors.text,
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: theme.spacing.m,
        backgroundColor: theme.colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
    },
    unreadItem: {
        backgroundColor: '#F0F4FF', // Light purple tint
    },
    content: {
        flex: 1,
        marginLeft: theme.spacing.m,
    },
    text: {
        fontFamily: theme.typography.fontFamily.regular,
        fontSize: theme.typography.sizes.body,
        color: theme.colors.text,
        marginBottom: 4,
    },
    time: {
        fontFamily: theme.typography.fontFamily.regular,
        fontSize: theme.typography.sizes.small,
        color: theme.colors.textSecondary,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: theme.colors.primary,
        marginLeft: theme.spacing.s,
    },
});
