import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HeartHandshake, ArrowLeft } from 'lucide-react-native';
import { theme } from '../../theme/theme';

const SUPPORT_PODS = [
    { id: '1', title: 'Anxiety Support', members: 1240, color: '#FF9F43' },
    { id: '2', title: 'Work Stress', members: 856, color: '#54A0FF' },
    { id: '3', title: 'Relationship Advice', members: 2341, color: '#FF6B6B' },
    { id: '4', title: 'Grief & Loss', members: 432, color: '#5F27CD' },
    { id: '5', title: 'Self Improvement', members: 3100, color: '#10AC84' },
];

export default function SupportPodScreen({ navigation }) {
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <ArrowLeft size={24} color={theme.colors.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Support Pods</Text>
                <HeartHandshake size={24} color={theme.colors.primary} />
            </View>

            <Text style={styles.description}>
                Safe, private spaces to share and get support.
                Everything here is anonymous.
            </Text>

            <FlatList
                data={SUPPORT_PODS}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <TouchableOpacity style={[styles.card, { borderLeftColor: item.color }]}>
                        <View>
                            <Text style={styles.podTitle}>{item.title}</Text>
                            <Text style={styles.podMembers}>{item.members} members online</Text>
                        </View>
                        <TouchableOpacity style={[styles.joinButton, { backgroundColor: item.color }]}>
                            <Text style={styles.joinText}>Join</Text>
                        </TouchableOpacity>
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
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: theme.spacing.m,
        backgroundColor: theme.colors.surface,
    },
    headerTitle: {
        fontFamily: theme.typography.fontFamily.bold,
        fontSize: theme.typography.sizes.h2,
        color: theme.colors.text,
    },
    description: {
        padding: theme.spacing.m,
        fontFamily: theme.typography.fontFamily.regular,
        fontSize: theme.typography.sizes.body,
        color: theme.colors.textSecondary,
        backgroundColor: theme.colors.surface,
        marginBottom: theme.spacing.s,
    },
    listContent: {
        padding: theme.spacing.m,
    },
    card: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.l,
        marginBottom: theme.spacing.m,
        borderRadius: theme.borderRadius.m,
        borderLeftWidth: 6,
        shadowColor: theme.colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    podTitle: {
        fontFamily: theme.typography.fontFamily.bold,
        fontSize: theme.typography.sizes.h3,
        color: theme.colors.text,
        marginBottom: 4,
    },
    podMembers: {
        fontFamily: theme.typography.fontFamily.regular,
        fontSize: theme.typography.sizes.small,
        color: theme.colors.textSecondary,
    },
    joinButton: {
        paddingHorizontal: theme.spacing.m,
        paddingVertical: theme.spacing.s,
        borderRadius: theme.borderRadius.round,
    },
    joinText: {
        color: theme.colors.surface,
        fontFamily: theme.typography.fontFamily.medium,
        fontWeight: 'bold',
    },
});
