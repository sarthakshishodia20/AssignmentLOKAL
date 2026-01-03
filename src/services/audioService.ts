import { Audio, AVPlaybackStatus } from 'expo-av';
import { Song } from '../types';
import { getDownloadUrl } from '../utils/helpers';

let sound: Audio.Sound | null = null;
let currentSongId: string | null = null;

export const initializeAudio = async () => {
  try {
    await Audio.setAudioModeAsync({
      staysActiveInBackground: true,
      playsInSilentModeIOS: true,
      shouldDuckAndroid: true,
      playThroughEarpieceAndroid: false,
      allowsRecordingIOS: false,
    });
  } catch (error) {
    console.error('Error initializing audio:', error);
  }
};

export const loadAndPlaySong = async (
  song: Song,
  onStatusUpdate: (status: AVPlaybackStatus) => void
): Promise<void> => {
  try {
    // If there's a different song loaded, unload it
    if (sound && currentSongId !== song.id) {
      await sound.unloadAsync();
      sound = null;
    }

    // If same song, just resume
    if (sound && currentSongId === song.id) {
      await sound.playAsync();
      return;
    }

    // Load new song
    const downloadUrl = getDownloadUrl(song.downloadUrl, '320kbps');
    
    const { sound: newSound } = await Audio.Sound.createAsync(
      { uri: downloadUrl },
      { shouldPlay: true, progressUpdateIntervalMillis: 1000 },
      onStatusUpdate
    );

    sound = newSound;
    currentSongId = song.id;
  } catch (error) {
    console.error('Error loading song:', error);
    throw error;
  }
};

export const pauseSong = async (): Promise<void> => {
  try {
    if (sound) {
      await sound.pauseAsync();
    }
  } catch (error) {
    console.error('Error pausing song:', error);
  }
};

export const resumeSong = async (): Promise<void> => {
  try {
    if (sound) {
      await sound.playAsync();
    }
  } catch (error) {
    console.error('Error resuming song:', error);
  }
};

export const seekToPosition = async (positionMillis: number): Promise<void> => {
  try {
    if (sound) {
      await sound.setPositionAsync(positionMillis);
    }
  } catch (error) {
    console.error('Error seeking:', error);
  }
};

export const unloadSound = async (): Promise<void> => {
  try {
    if (sound) {
      await sound.unloadAsync();
      sound = null;
      currentSongId = null;
    }
  } catch (error) {
    console.error('Error unloading sound:', error);
  }
};

export const getCurrentSound = () => sound;

export const setPlaybackRate = async (rate: number): Promise<void> => {
  try {
    if (sound) {
      await sound.setRateAsync(rate, true);
    }
  } catch (error) {
    console.error('Error setting playback rate:', error);
  }
};
