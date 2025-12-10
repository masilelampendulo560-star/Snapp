import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MapPin, UserPlus } from 'lucide-react-native';
import { theme } from '../../theme/theme';
import Avatar from '../../components/common/Avatar';

// Mock Location Data
const NEARBY_USERS = [
    { id: '1', name: 'Sarah Connor', distance: '0.2 km', avatar: 'https://i.pravatar.cc/150?u=sarah' },
    { id: '2', name: 'John Doe', distance: '0.5 km', avatar: 'https://i.pravatar.cc/150?u=john' },
    { id: '3', name: 'Emily Blunt', distance: '1.2 km', avatar: 'https://i.pravatar.cc/150?u=emily' },
    { id: '4', name: 'Michael Scott', distance: '1.5 km', avatar: 'https://i.pravatar.cc/150?u=michael' },
];

export default function NearbyUsersScreen() {
    const [loading, setLoading] = useState(false);

    const handleConnect = (userName) => {
        Alert.alert('Connect', `Friend request sent to ${userName}!`);
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <View style={styles.titleRow}>
                    <MapPin size={24} color={theme.colors.primary} />
                    <Text style={styles.title}>People Nearby</Text>
                </View>
                <Text style={styles.subtitle}>Find new friends in your community</Text>
            </View>

            <FlatList
                data={NEARBY_USERS}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <View style={styles.userCard}>
                        <Avatar source={item.avatar} size={50} />
                        <View style={styles.userInfo}>
                            <Text style={styles.userName}>{item.name}</Text>
                            <Text style={styles.userDistance}>{item.distance} away</Text>
                        </View>
                        <TouchableOpacity
                            style={styles.connectButton}
                            onPress={() => handleConnect(item.name)}
                        >
                            <UserPlus size={20} color={theme.colors.surface} />
                        </TouchableOpacity>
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
        padding: theme.spacing.m,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
        backgroundColor: theme.colors.surface,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: theme.spacing.xs,
    },
    title: {
        fontFamily: theme.typography.fontFamily.bold,
        fontSize: theme.typography.sizes.h2,
        color: theme.colors.text,
        marginLeft: theme.spacing.s,
    },
    subtitle: {
        fontFamily: theme.typography.fontFamily.regular,
        fontSize: theme.typography.sizes.body,
        color: theme.colors.textSecondary,
    },
    listContent: {
        padding: theme.spacing.m,
    },
    userCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.m,
        marginBottom: theme.spacing.m,
        borderRadius: theme.borderRadius.m,
        shadowColor: theme.colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    userInfo: {
        flex: 1,
        marginLeft: theme.spacing.m,
    },
    userName: {
        fontFamily: theme.typography.fontFamily.bold,
        fontSize: theme.typography.sizes.body,
        color: theme.colors.text,
    },
    userDistance: {
        fontFamily: theme.typography.fontFamily.regular,
        fontSize: theme.typography.sizes.small,
        color: theme.colors.textSecondary,
    },
    connectButton: {
        backgroundColor: theme.colors.secondary,
        padding: theme.spacing.s,
        borderRadius: theme.borderRadius.round,
    },
});
