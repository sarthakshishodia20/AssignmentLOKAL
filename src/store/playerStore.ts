import { create } from 'zustand';
import { AVPlaybackStatus } from 'expo-av';
import { PlayerState, Song } from '../types';
import { loadAndPlaySong, pauseSong, resumeSong, seekToPosition } from '../services/audioService';
import { saveData, getData, StorageKeys } from '../utils/storage';

interface PlayerStore extends PlayerState {
  playSong: (song: Song) => Promise<void>;
  pause: () => Promise<void>;
  resume: () => Promise<void>;
  seek: (position: number) => Promise<void>;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
  updatePlaybackStatus: (status: AVPlaybackStatus) => void;
  setLoading: (loading: boolean) => void;
}

export const usePlayerStore = create<PlayerStore>((set, get) => ({
  currentSong: null,
  isPlaying: false,
  position: 0,
  duration: 0,
  isLoading: false,
  shuffle: getData(StorageKeys.SHUFFLE) || false,
  repeat: getData(StorageKeys.REPEAT) || 'off',

  playSong: async (song: Song) => {
    try {
      set({ isLoading: true, currentSong: song });
      
      await loadAndPlaySong(song, (status) => {
        get().updatePlaybackStatus(status);
      });
      
      set({ isPlaying: true, isLoading: false });
    } catch (error) {
      console.error('Error playing song:', error);
      set({ isLoading: false });
    }
  },

  pause: async () => {
    try {
      await pauseSong();
      set({ isPlaying: false });
    } catch (error) {
      console.error('Error pausing:', error);
    }
  },

  resume: async () => {
    try {
      await resumeSong();
      set({ isPlaying: true });
    } catch (error) {
      console.error('Error resuming:', error);
    }
  },

  seek: async (position: number) => {
    try {
      await seekToPosition(position);
      set({ position });
    } catch (error) {
      console.error('Error seeking:', error);
    }
  },

  toggleShuffle: () => {
    const newShuffle = !get().shuffle;
    set({ shuffle: newShuffle });
    saveData(StorageKeys.SHUFFLE, newShuffle);
  },

  cycleRepeat: () => {
    const current = get().repeat;
    const next = current === 'off' ? 'all' : current === 'all' ? 'one' : 'off';
    set({ repeat: next });
    saveData(StorageKeys.REPEAT, next);
  },

  updatePlaybackStatus: (status: AVPlaybackStatus) => {
    if (status.isLoaded) {
      set({
        position: status.positionMillis || 0,
        duration: status.durationMillis || 0,
        isPlaying: status.isPlaying,
      });

      // Handle song end
      if (status.didJustFinish) {
        // This will be handled by the queue store
        const { currentIndex, queue, playNext } = useQueueStore.getState();
        const { repeat } = get();
        
        if (repeat === 'one') {
          // Replay the same song
          const currentSong = get().currentSong;
          if (currentSong) {
            get().playSong(currentSong);
          }
        } else if (repeat === 'all' || currentIndex < queue.length - 1) {
          // Play next song
          playNext();
        } else {
          // End of queue
          set({ isPlaying: false });
        }
      }
    }
  },

  setLoading: (loading: boolean) => {
    set({ isLoading: loading });
  },
}));
