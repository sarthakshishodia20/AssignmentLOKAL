import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Song } from '../types';
import { getImageUrl, formatDuration } from '../utils/helpers';

interface SongCardProps {
  song: Song;
  onPress: () => void;
  onMorePress?: () => void;
  isPlaying?: boolean;
}

const SongCard: React.FC<SongCardProps> = ({ song, onPress, onMorePress, isPlaying = false }) => {
  const imageUrl = getImageUrl(song.image, '150x150');

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Image
        source={{ uri: imageUrl }}
        style={[styles.image, isPlaying && styles.imagePlaying]}
      />
      
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>
          {song.name}
        </Text>
        <Text style={styles.subtitle} numberOfLines={1}>
          {song.primaryArtists}
        </Text>
        <Text style={styles.meta} numberOfLines={1}>
          {song.album.name} • {formatDuration(song.duration)}
        </Text>
      </View>

      {onMorePress && (
        <TouchableOpacity
          style={styles.moreButton}
          onPress={onMorePress}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Text style={styles.moreIcon}>⋮</Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#1a1a1a',
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: '#333',
  },
  imagePlaying: {
    borderWidth: 2,
    borderColor: '#1db954',
  },
  info: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#b3b3b3',
    marginBottom: 2,
  },
  meta: {
    fontSize: 12,
    color: '#808080',
  },
  moreButton: {
    padding: 8,
  },
  moreIcon: {
    fontSize: 20,
    color: '#b3b3b3',
  },
});

export default SongCard;
