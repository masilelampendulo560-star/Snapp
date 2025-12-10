import React from 'react';
import { View, Text, StyleSheet, Button, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';
import { useAuth } from '../../context/AuthContext';
import Avatar from '../../components/common/Avatar';

export default function ProfileScreen() {
    const { logout } = useAuth();

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Avatar size={100} style={styles.avatar} />
                <Text style={styles.name}>My Profile</Text>
                <Text style={styles.bio}>Digital Explorer & App Creator 🚀</Text>
            </View>

            <View style={styles.stats}>
                <View style={styles.statItem}>
                    <Text style={styles.statNumber}>128</Text>
                    <Text style={styles.statLabel}>Posts</Text>
                </View>
                <View style={styles.statItem}>
                    <Text style={styles.statNumber}>1.2k</Text>
                    <Text style={styles.statLabel}>Followers</Text>
                </View>
                <View style={styles.statItem}>
                    <Text style={styles.statNumber}>840</Text>
                    <Text style={styles.statLabel}>Following</Text>
                </View>
            </View>

            <View style={styles.actions}>
                <TouchableOpacity
                    style={styles.creatorButton}
                    onPress={() => navigation.navigate('CreatorDashboard')}
                >
                    <Text style={styles.creatorButtonText}>Creator Tools</Text>
                </TouchableOpacity>
                <Button title="Logout" onPress={logout} color={theme.colors.error} />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
        alignItems: 'center',
        paddingTop: theme.spacing.xl,
    },
    header: {
        alignItems: 'center',
        marginBottom: theme.spacing.xl,
    },
    avatar: {
        marginBottom: theme.spacing.m,
    },
    name: {
        fontFamily: theme.typography.fontFamily.bold,
        fontSize: theme.typography.sizes.h1,
        color: theme.colors.text,
    },
    bio: {
        fontFamily: theme.typography.fontFamily.regular,
        fontSize: theme.typography.sizes.body,
        color: theme.colors.textSecondary,
        marginTop: theme.spacing.s,
    },
    stats: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        paddingHorizontal: theme.spacing.l,
        marginBottom: theme.spacing.xl,
    },
    statItem: {
        alignItems: 'center',
    },
    statNumber: {
        fontFamily: theme.typography.fontFamily.bold,
        fontSize: theme.typography.sizes.h2,
        color: theme.colors.text,
    },
    statLabel: {
        fontFamily: theme.typography.fontFamily.regular,
        fontSize: theme.typography.sizes.small,
        color: theme.colors.textSecondary,
    },
    actions: {
        width: '80%',
    },
    creatorButton: {
        backgroundColor: theme.colors.primary,
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.m,
        alignItems: 'center',
        marginBottom: theme.spacing.m,
    },
    creatorButtonText: {
        color: theme.colors.surface,
        fontFamily: theme.typography.fontFamily.bold,
        fontSize: theme.typography.sizes.body,
    },
});
