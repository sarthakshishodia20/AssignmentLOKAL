import React from 'react';
import { View, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface PlayerControlsProps {
  isPlaying: boolean;
  isLoading: boolean;
  shuffle: boolean;
  repeat: 'off' | 'one' | 'all';
  onPlayPause: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onShuffle: () => void;
  onRepeat: () => void;
}

const PlayerControls: React.FC<PlayerControlsProps> = ({
  isPlaying,
  isLoading,
  shuffle,
  repeat,
  onPlayPause,
  onNext,
  onPrevious,
  onShuffle,
  onRepeat,
}) => {
  const getRepeatIcon = () => {
    if (repeat === 'one') return 'repeat-outline';
    return 'repeat';
  };

  const getRepeatColor = () => {
    return repeat !== 'off' ? '#1db954' : '#b3b3b3';
  };

  return (
    <View style={styles.container}>
      <View style={styles.topControls}>
        <TouchableOpacity onPress={onShuffle} style={styles.iconButton}>
          <Ionicons
            name="shuffle"
            size={24}
            color={shuffle ? '#1db954' : '#b3b3b3'}
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={onRepeat} style={styles.iconButton}>
          <Ionicons
            name={getRepeatIcon() as any}
            size={24}
            color={getRepeatColor()}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.mainControls}>
        <TouchableOpacity onPress={onPrevious} style={styles.controlButton}>
          <Ionicons name="play-skip-back" size={32} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onPlayPause}
          style={styles.playButton}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#000" size="large" />
          ) : (
            <Ionicons
              name={isPlaying ? 'pause' : 'play'}
              size={40}
              color="#000"
            />
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={onNext} style={styles.controlButton}>
          <Ionicons name="play-skip-forward" size={32} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  topControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    marginBottom: 20,
  },
  mainControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 30,
  },
  iconButton: {
    padding: 10,
  },
  controlButton: {
    padding: 10,
  },
  playButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#1db954',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default PlayerControls;
