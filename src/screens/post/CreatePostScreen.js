import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { X, Image as ImageIcon, Camera, MapPin } from 'lucide-react-native';
import { theme } from '../../theme/theme';
import Avatar from '../../components/common/Avatar';

export default function CreatePostScreen({ navigation }) {
    const [caption, setCaption] = useState('');
    const [image, setImage] = useState(null);

    const handlePost = () => {
        if (!caption && !image) {
            Alert.alert('Empty Post', 'Please add some text or media.');
            return;
        }
        // Logic to save post would go here
        navigation.goBack();
    };

    const pickImage = () => {
        // Placeholder for ImagePicker
        Alert.alert('Pick Image', 'Image Picker to be implemented');
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <X size={24} color={theme.colors.text} />
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.postButton, (!caption && !image) && styles.disabledButton]}
                    onPress={handlePost}
                    disabled={!caption && !image}
                >
                    <Text style={styles.postButtonText}>Post</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.content}>
                <View style={styles.inputRow}>
                    <Avatar size={40} />
                    <TextInput
                        style={styles.input}
                        placeholder="What's on your mind?"
                        placeholderTextColor={theme.colors.textSecondary}
                        multiline
                        value={caption}
                        onChangeText={setCaption}
                        autoFocus
                    />
                </View>

                {image && (
                    <View style={styles.imagePreview}>
                        <Image source={{ uri: image }} style={styles.preview} />
                        <TouchableOpacity style={styles.removeImage} onPress={() => setImage(null)}>
                            <X size={16} color={theme.colors.surface} />
                        </TouchableOpacity>
                    </View>
                )}
            </View>

            {/* Toolbar */}
            <View style={styles.toolbar}>
                <TouchableOpacity style={styles.toolItem} onPress={pickImage}>
                    <ImageIcon size={24} color={theme.colors.primary} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.toolItem} onPress={() => navigation.navigate('Camera')}>
                    <Camera size={24} color={theme.colors.primary} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.toolItem}>
                    <MapPin size={24} color={theme.colors.primary} />
                </TouchableOpacity>
            </View>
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
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: theme.spacing.m,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.border,
    },
    postButton: {
        backgroundColor: theme.colors.primary,
        paddingHorizontal: theme.spacing.m,
        paddingVertical: theme.spacing.s,
        borderRadius: theme.borderRadius.round,
    },
    disabledButton: {
        opacity: 0.5,
    },
    postButtonText: {
        color: theme.colors.surface,
        fontFamily: theme.typography.fontFamily.medium,
        fontWeight: '600',
    },
    content: {
        flex: 1,
        padding: theme.spacing.m,
    },
    inputRow: {
        flexDirection: 'row',
    },
    input: {
        flex: 1,
        marginLeft: theme.spacing.m,
        fontFamily: theme.typography.fontFamily.regular,
        fontSize: theme.typography.sizes.body,
        color: theme.colors.text,
        textAlignVertical: 'top',
        minHeight: 100,
    },
    toolbar: {
        flexDirection: 'row',
        padding: theme.spacing.m,
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
        backgroundColor: theme.colors.surface,
    },
    toolItem: {
        marginRight: theme.spacing.xl,
    },
    imagePreview: {
        marginTop: theme.spacing.m,
        position: 'relative',
    },
    preview: {
        width: '100%',
        height: 200,
        borderRadius: theme.borderRadius.m,
    },
    removeImage: {
        position: 'absolute',
        top: theme.spacing.s,
        right: theme.spacing.s,
        backgroundColor: 'rgba(0,0,0,0.5)',
        borderRadius: 12,
        padding: 4,
    },
});
