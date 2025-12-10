import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../../theme/theme';

export default function CameraScreen() {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Camera Stub</Text>
            <Text style={styles.subtext}>Camera permissions and logic to be implemented</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        color: 'white',
        fontSize: 24,
        fontWeight: 'bold',
    },
    subtext: {
        color: '#ccc',
        marginTop: 10,
    },
});
