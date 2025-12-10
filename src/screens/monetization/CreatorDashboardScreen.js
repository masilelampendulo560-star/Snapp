import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../../theme/theme';
import { ArrowLeft, TrendingUp, DollarSign, Users, Award } from 'lucide-react-native';

const ADS_DATA = [
    { id: '1', title: 'Summer Collection', views: '20k', status: 'Active', earnings: '$50.00' },
    { id: '2', title: 'Tech Review', views: '5k', status: 'Completed', earnings: '$12.50' },
];

export default function CreatorDashboardScreen({ navigation }) {
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <ArrowLeft size={24} color={theme.colors.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Creator Dashboard</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {/* Earnings Card */}
                <View style={[styles.card, styles.earningsCard]}>
                    <Text style={styles.cardLabel}>Total Earnings</Text>
                    <Text style={styles.earningsAmount}>$1,240.50</Text>
                    <View style={styles.growthRow}>
                        <TrendingUp size={16} color="white" />
                        <Text style={styles.growthText}>+15% this month</Text>
                    </View>
                </View>

                {/* Stats Grid */}
                <View style={styles.grid}>
                    <View style={styles.statCard}>
                        <Users size={24} color={theme.colors.primary} />
                        <Text style={styles.statNumber}>12.5k</Text>
                        <Text style={styles.statLabel}>Reach</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Award size={24} color={theme.colors.secondary} />
                        <Text style={styles.statNumber}>4.8/5</Text>
                        <Text style={styles.statLabel}>Rating</Text>
                    </View>
                </View>

                {/* Monetization / Ads */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Sponsored Content</Text>
                    <TouchableOpacity>
                        <Text style={styles.linkText}>See All</Text>
                    </TouchableOpacity>
                </View>

                {ADS_DATA.map((ad) => (
                    <View key={ad.id} style={styles.adItem}>
                        <View>
                            <Text style={styles.adTitle}>{ad.title}</Text>
                            <Text style={styles.adSubtitle}>{ad.views} views • {ad.status}</Text>
                        </View>
                        <Text style={styles.adEarnings}>{ad.earnings}</Text>
                    </View>
                ))}

                {/* Tools */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Tools</Text>
                </View>
                <TouchableOpacity style={styles.toolItem}>
                    <View style={styles.iconBox}>
                        <DollarSign size={20} color="white" />
                    </View>
                    <View style={styles.toolInfo}>
                        <Text style={styles.toolTitle}>Payout Settings</Text>
                        <Text style={styles.toolSubtitle}>Manage your bank account</Text>
                    </View>
                </TouchableOpacity>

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
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: theme.spacing.m,
        backgroundColor: theme.colors.surface,
    },
    headerTitle: {
        fontFamily: theme.typography.fontFamily.bold,
        fontSize: theme.typography.sizes.h3,
        color: theme.colors.text,
    },
    content: {
        padding: theme.spacing.m,
    },
    card: {
        padding: theme.spacing.l,
        borderRadius: theme.borderRadius.l,
        marginBottom: theme.spacing.l,
    },
    earningsCard: {
        backgroundColor: theme.colors.primary,
    },
    cardLabel: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 14,
        marginBottom: 4,
    },
    earningsAmount: {
        color: 'white',
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    growthRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    growthText: {
        color: 'white',
        marginLeft: 4,
        fontSize: 12,
    },
    grid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: theme.spacing.l,
    },
    statCard: {
        backgroundColor: theme.colors.surface,
        width: '48%',
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.m,
        alignItems: 'center',
        shadowColor: theme.colors.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        elevation: 2,
    },
    statNumber: {
        fontSize: 20,
        fontWeight: 'bold',
        color: theme.colors.text,
        marginTop: 8,
        marginBottom: 2,
    },
    statLabel: {
        fontSize: 12,
        color: theme.colors.textSecondary,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.m,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.colors.text,
    },
    linkText: {
        color: theme.colors.primary,
        fontWeight: '600',
    },
    adItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.m,
        marginBottom: theme.spacing.m,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    adTitle: {
        fontWeight: 'bold',
        color: theme.colors.text,
        fontSize: 16,
    },
    adSubtitle: {
        color: theme.colors.textSecondary,
        fontSize: 12,
    },
    adEarnings: {
        fontWeight: 'bold',
        color: theme.colors.success,
        fontSize: 16,
    },
    toolItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.m,
        marginBottom: theme.spacing.s,
    },
    iconBox: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: theme.colors.secondary,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: theme.spacing.m,
    },
    toolInfo: {
        flex: 1,
    },
    toolTitle: {
        fontWeight: 'bold',
        color: theme.colors.text,
        fontSize: 16,
    },
    toolSubtitle: {
        color: theme.colors.textSecondary,
        fontSize: 12,
    },
});
