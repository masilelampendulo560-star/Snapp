import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, FlatList, Dimensions, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Heart, MessageCircle, Share2, MoreHorizontal } from 'lucide-react-native';
import { theme } from '../../theme/theme';
import Avatar from '../../components/common/Avatar';
import { Video } from 'expo-av'; // Using expo-av for video playback

const { width, height } = Dimensions.get('window');
// Height of tab bar needs to be accounted for, or use absolute positioning for full immersion
const SCREEN_HEIGHT = height - 48; // Approximation

const MOCK_REELS = [
    {
        id: '1',
        user: 'dance_queen',
        avatar: 'https://i.pravatar.cc/150?u=dq',
        video: 'https://joy.videvo.net/videvo_files/video/free/2019-11/small_watermarked/190301_1_25_11_preview.webm', // Placeholder
        caption: 'New dance challenge! 💃 #dance #viral',
        likes: '1.2M',
        comments: '4.5k'
    },
    {
        id: '2',
        user: 'travel_guy',
        avatar: 'https://i.pravatar.cc/150?u=tg',
        video: 'https://joy.videvo.net/videvo_files/video/free/2019-09/small_watermarked/190828_27_Supertrees_HD_17_preview.webm', // Placeholder
        caption: 'Singapore is amazing! 🇸🇬 #travel #asia',
        likes: '850k',
        comments: '2.1k'
    },
    {
        id: '3',
        user: 'tech_insider',
        avatar: 'https://i.pravatar.cc/150?u=ti',
        video: 'https://joy.videvo.net/videvo_files/video/free/2015-08/small_watermarked/Typing_dark_04_Videvo_preview.webm', // Placeholder
        caption: 'Coding late night 🌙 #tech #coding',
        likes: '45k',
        comments: '300'
    },
];

const ReelItem = ({ item, isActive }) => {
    const video = useRef(null);
    const [status, setStatus] = useState({});

    React.useEffect(() => {
        if (isActive) {
            video.current?.playAsync();
        } else {
            video.current?.pauseAsync();
        }
    }, [isActive]);

    return (
        <View style={styles.reelContainer}>
            <Video
                ref={video}
                style={styles.video}
                source={{ uri: item.video }}
                resizeMode="cover"
                isLooping
                onPlaybackStatusUpdate={status => setStatus(() => status)}
            />

            {/* Overlay UI */}
            <View style={styles.overlay}>
                <View style={styles.rightActions}>
                    <TouchableOpacity style={styles.actionButton}>
                        <Heart size={32} color="white" />
                        <Text style={styles.actionText}>{item.likes}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionButton}>
                        <MessageCircle size={32} color="white" />
                        <Text style={styles.actionText}>{item.comments}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionButton}>
                        <Share2 size={32} color="white" />
                        <Text style={styles.actionText}>Share</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionButton}>
                        <MoreHorizontal size={32} color="white" />
                    </TouchableOpacity>
                </View>

                <View style={styles.bottomInfo}>
                    <View style={styles.userInfo}>
                        <Avatar source={item.avatar} size={40} style={{ borderWidth: 1, borderColor: 'white' }} />
                        <Text style={styles.username}>@{item.user}</Text>
                        <TouchableOpacity style={styles.followButton}>
                            <Text style={styles.followText}>Follow</Text>
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.caption}>{item.caption}</Text>
                    <View style={styles.audioRow}>
                        <Text style={styles.audioText} numberOfLines={1}>🎵 Original Audio - {item.user}</Text>
                    </View>
                </View>
            </View>
        </View>
    );
};

export default function ReelsScreen() {
    const [activeindex, setActiveIndex] = useState(0);

    const onViewableItemsChanged = useRef(({ viewableItems }) => {
        if (viewableItems.length > 0) {
            setActiveIndex(viewableItems[0].index);
        }
    }).current;

    return (
        <View style={styles.container}>
            <FlatList
                data={MOCK_REELS}
                renderItem={({ item, index }) => <ReelItem item={item} isActive={index === activeindex} />}
                keyExtractor={item => item.id}
                pagingEnabled
                vertical
                showsVerticalScrollIndicator={false}
                snapToInterval={SCREEN_HEIGHT} // This ensures full screen snap
                snapToAlignment="start"
                decelerationRate="fast"
                onViewableItemsChanged={onViewableItemsChanged}
                viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
                getItemLayout={(data, index) => (
                    { length: SCREEN_HEIGHT, offset: SCREEN_HEIGHT * index, index }
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',
    },
    reelContainer: {
        width: width,
        height: SCREEN_HEIGHT,
        position: 'relative',
    },
    video: {
        width: '100%',
        height: '100%',
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0,0,0,0.1)', // Slight scrim
    },
    rightActions: {
        position: 'absolute',
        right: 10,
        bottom: 100,
        alignItems: 'center',
    },
    actionButton: {
        alignItems: 'center',
        marginBottom: 20,
    },
    actionText: {
        color: 'white',
        fontSize: 12,
        marginTop: 5,
        fontFamily: theme.typography.fontFamily.medium,
    },
    bottomInfo: {
        padding: 20,
        paddingBottom: 40, // Space for tab bar if needed
        width: '80%',
    },
    userInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    username: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 10,
    },
    followButton: {
        marginLeft: 10,
        borderWidth: 1,
        borderColor: 'white',
        borderRadius: 4,
        paddingHorizontal: 8,
        paddingVertical: 2,
    },
    followText: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
    },
    caption: {
        color: 'white',
        fontSize: 14,
        marginBottom: 10,
    },
    audioRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    audioText: {
        color: 'white',
        fontSize: 12,
    },
});
