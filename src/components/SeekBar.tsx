import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Slider } from 'react-native';
import { formatDuration } from '../utils/helpers';

interface SeekBarProps {
  position: number;
  duration: number;
  onSeek: (value: number) => void;
}

const SeekBar: React.FC<SeekBarProps> = ({ position, duration, onSeek }) => {
  const [seeking, setSeeking] = useState(false);
  const [seekPosition, setSeekPosition] = useState(0);

  useEffect(() => {
    if (!seeking) {
      setSeekPosition(position);
    }
  }, [position, seeking]);

  const handleSlidingStart = () => {
    setSeeking(true);
  };

  const handleSlidingComplete = (value: number) => {
    setSeeking(false);
    onSeek(value);
  };

  const handleValueChange = (value: number) => {
    setSeekPosition(value);
  };

  const currentPosition = seeking ? seekPosition : position;

  return (
    <View style={styles.container}>
      <Slider
        style={styles.slider}
        value={currentPosition}
        minimumValue={0}
        maximumValue={duration || 1}
        minimumTrackTintColor="#1db954"
        maximumTrackTintColor="#404040"
        thumbTintColor="#fff"
        onSlidingStart={handleSlidingStart}
        onSlidingComplete={handleSlidingComplete}
        onValueChange={handleValueChange}
      />
      <View style={styles.timeContainer}>
        <Text style={styles.timeText}>{formatDuration(currentPosition / 1000)}</Text>
        <Text style={styles.timeText}>{formatDuration(duration / 1000)}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  slider: {
    width: '100%',
    height: 40,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  timeText: {
    fontSize: 12,
    color: '#b3b3b3',
  },
});

export default SeekBar;
