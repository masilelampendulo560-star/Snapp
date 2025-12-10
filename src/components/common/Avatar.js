import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { theme } from '../../theme/theme';

export default function Avatar({ source, size = 40, style }) {
    return (
        <View style={[styles.container, { width: size, height: size, borderRadius: size / 2 }, style]}>
            <Image
                source={{ uri: source || 'https://via.placeholder.com/150' }}
                style={[styles.image, { width: size, height: size, borderRadius: size / 2 }]}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: theme.colors.border,
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: '100%',
    },
});
