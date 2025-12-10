export const theme = {
    colors: {
        primary: '#6C63FF', // Purple
        secondary: '#FF6584', // Coral
        background: '#F8F9FA',
        surface: '#FFFFFF',
        text: '#2D3436',
        textSecondary: '#636E72',
        border: '#DFE6E9',
        error: '#D63031',
        success: '#00B894',
        warning: '#FDCB6E',
        shadow: '#000000',
        overlay: 'rgba(0, 0, 0, 0.5)',
    },
    spacing: {
        xs: 4,
        s: 8,
        m: 16,
        l: 24,
        xl: 32,
        xxl: 40,
    },
    typography: {
        fontFamily: {
            regular: 'System',
            medium: 'System',
            bold: 'System',
        },
        sizes: {
            h1: 32,
            h2: 24,
            h3: 20,
            body: 16,
            caption: 14,
            small: 12,
        },
        lineHeights: {
            h1: 40,
            h2: 32,
            h3: 28,
            body: 24,
            caption: 20,
        },
    },
    borderRadius: {
        s: 8,
        m: 12,
        l: 20,
        xl: 30,
        round: 9999,
    },
    shadows: {
        small: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 2,
        },
        medium: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.15,
            shadowRadius: 8,
            elevation: 4,
        },
        large: {
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.2,
            shadowRadius: 16,
            elevation: 8,
        },
    },
    animation: {
        scale: {
            pressed: 0.95,
            original: 1,
        },
    },
};
