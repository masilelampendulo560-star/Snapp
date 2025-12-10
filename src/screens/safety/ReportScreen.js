import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Send } from 'lucide-react-native';
import { theme } from '../../theme/theme';

export default function ReportScreen({ navigation }) {
    const [reason, setReason] = useState('');
    const [description, setDescription] = useState('');

    const handleSubmit = () => {
        if (!reason) {
            Alert.alert('Error', 'Please select a reason.');
            return;
        }
        Alert.alert('Report Submitted', 'Thank you for keeping Snap safe. We will review this shortly.', [
            { text: 'OK', onPress: () => navigation.goBack() }
        ]);
    };

    const reasons = ['Spam', 'Nudity', 'Hate Speech', 'Harassment', 'Misinformation'];

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <ArrowLeft size={24} color={theme.colors.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Report Content</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.label}>Why are you reporting this?</Text>
                <View style={styles.chipContainer}>
                    {reasons.map((r) => (
                        <TouchableOpacity
                            key={r}
                            style={[styles.chip, reason === r && styles.activeChip]}
                            onPress={() => setReason(r)}
                        >
                            <Text style={[styles.chipText, reason === r && styles.activeChipText]}>{r}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <Text style={styles.label}>Additional Details (Optional)</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Please describe the issue..."
                    placeholderTextColor={theme.colors.textSecondary}
                    multiline
                    numberOfLines={4}
                    value={description}
                    onChangeText={setDescription}
                />

                <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                    <Text style={styles.submitText}>Submit Report</Text>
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
    label: {
        fontFamily: theme.typography.fontFamily.bold,
        fontSize: theme.typography.sizes.body,
        color: theme.colors.text,
        marginBottom: theme.spacing.m,
        marginTop: theme.spacing.s,
    },
    chipContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: theme.spacing.l,
    },
    chip: {
        paddingHorizontal: theme.spacing.m,
        paddingVertical: theme.spacing.s,
        borderRadius: theme.borderRadius.round,
        backgroundColor: theme.colors.surface,
        borderWidth: 1,
        borderColor: theme.colors.border,
        marginRight: theme.spacing.s,
        marginBottom: theme.spacing.s,
    },
    activeChip: {
        backgroundColor: theme.colors.primary,
        borderColor: theme.colors.primary,
    },
    chipText: {
        color: theme.colors.text,
        fontSize: theme.typography.sizes.body,
    },
    activeChipText: {
        color: theme.colors.surface,
    },
    input: {
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.m,
        padding: theme.spacing.m,
        borderWidth: 1,
        borderColor: theme.colors.border,
        minHeight: 100,
        textAlignVertical: 'top',
        fontSize: theme.typography.sizes.body,
        color: theme.colors.text,
        marginBottom: theme.spacing.xl,
    },
    submitButton: {
        backgroundColor: theme.colors.error,
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.l,
        alignItems: 'center',
    },
    submitText: {
        color: theme.colors.surface,
        fontFamily: theme.typography.fontFamily.bold,
        fontSize: theme.typography.sizes.h3,
    },
});
