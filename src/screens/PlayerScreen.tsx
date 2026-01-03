import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { usePlayerStore } from '../store/playerStore';
import { useQueueStore } from '../store/queueStore';
import { getImageUrl } from '../utils/helpers';
import SeekBar from '../components/SeekBar';
import PlayerControls from '../components/PlayerControls';

const PlayerScreen: React.FC = () => {
  const navigation = useNavigation();
  
  const currentSong = usePlayerStore((state) => state.currentSong);
  const isPlaying = usePlayerStore((state) => state.isPlaying);
  const isLoading = usePlayerStore((state) => state.isLoading);
  const position = usePlayerStore((state) => state.position);
  const duration = usePlayerStore((state) => state.duration);
  const shuffle = usePlayerStore((state) => state.shuffle);
  const repeat = usePlayerStore((state) => state.repeat);
  
  const pause = usePlayerStore((state) => state.pause);
  const resume = usePlayerStore((state) => state.resume);
  const seek = usePlayerStore((state) => state.seek);
  const toggleShuffle = usePlayerStore((state) => state.toggleShuffle);
  const cycleRepeat = usePlayerStore((state) => state.cycleRepeat);
  
  const playNext = useQueueStore((state) => state.playNext);
  const playPrevious = useQueueStore((state) => state.playPrevious);
  const shuffleQueue = useQueueStore((state) => state.shuffleQueue);

  if (!currentSong) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No song playing</Text>
      </View>
    );
  }

  const imageUrl = getImageUrl(currentSong.image, '500x500');

  const handlePlayPause = async () => {
    if (isPlaying) {
      await pause();
    } else {
      await resume();
    }
  };

  const handleShuffle = () => {
    toggleShuffle();
    shuffleQueue();
  };

  const handleOpenQueue = () => {
    navigation.navigate('Queue' as never);
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#1a1a1a', '#121212', '#000']}
        style={styles.gradient}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerButton}>
              <Ionicons name="chevron-down" size={28} color="#fff" />
            </TouchableOpacity>

            <TouchableOpacity onPress={handleOpenQueue} style={styles.headerButton}>
              <Ionicons name="list" size={24} color="#fff" />
            </TouchableOpacity>
          </View>

          {/* Artwork */}
          <View style={styles.artworkContainer}>
            <Image
              source={{ uri: imageUrl }}
              style={styles.artwork}
              resizeMode="cover"
            />
          </View>

          {/* Song Info */}
          <View style={styles.infoContainer}>
            <Text style={styles.title} numberOfLines={2}>
              {currentSong.name}
            </Text>
            <Text style={styles.artist} numberOfLines={1}>
              {currentSong.primaryArtists}
            </Text>
          </View>

          {/* Seek Bar */}
          <View style={styles.seekBarContainer}>
            <SeekBar
              position={position}
              duration={duration}
              onSeek={seek}
            />
          </View>

          {/* Controls */}
          <View style={styles.controlsContainer}>
            <PlayerControls
              isPlaying={isPlaying}
              isLoading={isLoading}
              shuffle={shuffle}
              repeat={repeat}
              onPlayPause={handlePlayPause}
              onNext={playNext}
              onPrevious={playPrevious}
              onShuffle={handleShuffle}
              onRepeat={cycleRepeat}
            />
          </View>
        </ScrollView>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  gradient: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#121212',
  },
  emptyText: {
    fontSize: 18,
    color: '#b3b3b3',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 20,
  },
  headerButton: {
    padding: 8,
  },
  artworkContainer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  artwork: {
    width: 320,
    height: 320,
    borderRadius: 8,
    backgroundColor: '#333',
  },
  infoContainer: {
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
    textAlign: 'center',
  },
  artist: {
    fontSize: 18,
    color: '#b3b3b3',
    textAlign: 'center',
  },
  seekBarContainer: {
    marginBottom: 30,
  },
  controlsContainer: {
    marginBottom: 40,
  },
});

export default PlayerScreen;
