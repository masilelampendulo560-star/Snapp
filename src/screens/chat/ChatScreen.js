import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Send } from 'lucide-react-native';
import { theme } from '../../theme/theme';

const MOCK_MESSAGES = [
    { id: '1', text: 'Hey! How are you?', sender: 'them', time: '10:00 AM' },
    { id: '2', text: 'I am doing great, working on the app!', sender: 'me', time: '10:02 AM' },
    { id: '3', text: 'That sounds amazing, can\'t wait to see it.', sender: 'them', time: '10:05 AM' },
];

export default function ChatScreen({ route, navigation }) {
    const { userName } = route.params || { userName: 'User' };
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState(MOCK_MESSAGES);

    const sendMessage = () => {
        if (!message.trim()) return;
        const newMsg = {
            id: Date.now().toString(),
            text: message,
            sender: 'me',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages([...messages, newMsg]);
        setMessage('');
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <ArrowLeft size={24} color={theme.colors.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{userName}</Text>
                <View style={{ width: 24 }} />
            </View>

            <FlatList
                data={messages}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.chatContent}
                renderItem={({ item }) => (
                    <View style={[
                        styles.bubble,
                        item.sender === 'me' ? styles.bubbleMe : styles.bubbleThem
                    ]}>
                        <Text style={[
                            styles.messageText,
                            item.sender === 'me' ? styles.textMe : styles.textThem
                        ]}>{item.text}</Text>
                        <Text style={[
                            styles.timeText,
                            item.sender === 'me' ? styles.textMe : styles.textThem
                        ]}>{item.time}</Text>
                    </View>
                )}
            />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.inputContainer}
            >
                <TextInput
                    style={styles.input}
                    placeholder="Type a message..."
                    placeholderTextColor={theme.colors.textSecondary}
                    value={message}
                    onChangeText={setMessage}
                />
                <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
                    <Send size={20} color={theme.colors.surface} />
                </TouchableOpacity>
            </KeyboardAvoidingView>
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
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
        backgroundColor: theme.colors.surface,
    },
    headerTitle: {
        fontFamily: theme.typography.fontFamily.bold,
        fontSize: theme.typography.sizes.h3,
        color: theme.colors.text,
    },
    chatContent: {
        padding: theme.spacing.m,
    },
    bubble: {
        maxWidth: '80%',
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.l,
        marginBottom: theme.spacing.s,
    },
    bubbleMe: {
        alignSelf: 'flex-end',
        backgroundColor: theme.colors.primary,
        borderBottomRightRadius: 2,
    },
    bubbleThem: {
        alignSelf: 'flex-start',
        backgroundColor: theme.colors.border,
        borderBottomLeftRadius: 2,
    },
    messageText: {
        fontSize: theme.typography.sizes.body,
        fontFamily: theme.typography.fontFamily.regular,
    },
    timeText: {
        fontSize: 10,
        marginTop: 4,
        opacity: 0.7,
        alignSelf: 'flex-end',
    },
    textMe: {
        color: theme.colors.surface,
    },
    textThem: {
        color: theme.colors.text,
    },
    inputContainer: {
        flexDirection: 'row',
        padding: theme.spacing.m,
        backgroundColor: theme.colors.surface,
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
        alignItems: 'center',
    },
    input: {
        flex: 1,
        backgroundColor: theme.colors.background,
        borderRadius: theme.borderRadius.round,
        paddingHorizontal: theme.spacing.m,
        paddingVertical: theme.spacing.s,
        marginRight: theme.spacing.m,
        color: theme.colors.text,
    },
    sendButton: {
        backgroundColor: theme.colors.primary,
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
