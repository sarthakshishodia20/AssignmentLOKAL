import { create } from 'zustand';
import { QueueState, Song } from '../types';
import { saveData, getData, StorageKeys } from '../utils/storage';
import { usePlayerStore } from './playerStore';
import { shuffleArray } from '../utils/helpers';

interface QueueStore extends QueueState {
  setQueue: (songs: Song[], startIndex?: number) => void;
  addToQueue: (song: Song) => void;
  removeFromQueue: (index: number) => void;
  reorderQueue: (from: number, to: number) => void;
  clearQueue: () => void;
  playNext: () => void;
  playPrevious: () => void;
  playAtIndex: (index: number) => void;
  shuffleQueue: () => void;
  restoreQueue: () => void;
  saveQueue: () => void;
}

let originalQueue: Song[] = []; // Store original order before shuffle

export const useQueueStore = create<QueueStore>((set, get) => ({
  queue: [],
  currentIndex: 0,

  setQueue: (songs: Song[], startIndex: number = 0) => {
    set({ queue: songs, currentIndex: startIndex });
    originalQueue = [...songs];
    get().saveQueue();
    
    if (songs.length > 0 && songs[startIndex]) {
      usePlayerStore.getState().playSong(songs[startIndex]);
    }
  },

  addToQueue: (song: Song) => {
    const { queue } = get();
    const newQueue = [...queue, song];
    set({ queue: newQueue });
    originalQueue = [...newQueue];
    get().saveQueue();
  },

  removeFromQueue: (index: number) => {
    const { queue, currentIndex } = get();
    const newQueue = queue.filter((_, i) => i !== index);
    
    let newIndex = currentIndex;
    if (index < currentIndex) {
      newIndex = currentIndex - 1;
    } else if (index === currentIndex) {
      // If removing current song, stay at same index
      newIndex = Math.min(currentIndex, newQueue.length - 1);
    }
    
    set({ queue: newQueue, currentIndex: newIndex });
    originalQueue = [...newQueue];
    get().saveQueue();
  },

  reorderQueue: (from: number, to: number) => {
    const { queue, currentIndex } = get();
    const newQueue = [...queue];
    const [movedItem] = newQueue.splice(from, 1);
    newQueue.splice(to, 0, movedItem);
    
    let newIndex = currentIndex;
    if (from === currentIndex) {
      newIndex = to;
    } else if (from < currentIndex && to >= currentIndex) {
      newIndex = currentIndex - 1;
    } else if (from > currentIndex && to <= currentIndex) {
      newIndex = currentIndex + 1;
    }
    
    set({ queue: newQueue, currentIndex: newIndex });
    originalQueue = [...newQueue];
    get().saveQueue();
  },

  clearQueue: () => {
    set({ queue: [], currentIndex: 0 });
    originalQueue = [];
    get().saveQueue();
  },

  playNext: () => {
    const { queue, currentIndex } = get();
    const { shuffle, repeat } = usePlayerStore.getState();
    
    if (queue.length === 0) return;
    
    let nextIndex = currentIndex + 1;
    
    if (nextIndex >= queue.length) {
      if (repeat === 'all') {
        nextIndex = 0;
      } else {
        return; // End of queue
      }
    }
    
    set({ currentIndex: nextIndex });
    get().saveQueue();
    
    if (queue[nextIndex]) {
      usePlayerStore.getState().playSong(queue[nextIndex]);
    }
  },

  playPrevious: () => {
    const { queue, currentIndex } = get();
    
    if (queue.length === 0) return;
    
    let prevIndex = currentIndex - 1;
    
    if (prevIndex < 0) {
      prevIndex = queue.length - 1;
    }
    
    set({ currentIndex: prevIndex });
    get().saveQueue();
    
    if (queue[prevIndex]) {
      usePlayerStore.getState().playSong(queue[prevIndex]);
    }
  },

  playAtIndex: (index: number) => {
    const { queue } = get();
    
    if (index >= 0 && index < queue.length) {
      set({ currentIndex: index });
      get().saveQueue();
      usePlayerStore.getState().playSong(queue[index]);
    }
  },

  shuffleQueue: () => {
    const { queue, currentIndex } = get();
    const { shuffle } = usePlayerStore.getState();
    
    if (shuffle) {
      // Shuffle: keep current song at index 0, shuffle rest
      const currentSong = queue[currentIndex];
      const otherSongs = queue.filter((_, i) => i !== currentIndex);
      const shuffled = shuffleArray(otherSongs);
      const newQueue = [currentSong, ...shuffled];
      
      set({ queue: newQueue, currentIndex: 0 });
      get().saveQueue();
    } else {
      // Unshuffle: restore original order
      const currentSong = queue[currentIndex];
      const newIndex = originalQueue.findIndex(s => s.id === currentSong.id);
      
      set({ queue: originalQueue, currentIndex: newIndex >= 0 ? newIndex : 0 });
      get().saveQueue();
    }
  },

  saveQueue: () => {
    const { queue, currentIndex } = get();
    saveData(StorageKeys.QUEUE, queue);
    saveData(StorageKeys.CURRENT_INDEX, currentIndex);
  },

  restoreQueue: () => {
    const savedQueue = getData(StorageKeys.QUEUE);
    const savedIndex = getData(StorageKeys.CURRENT_INDEX);
    
    if (savedQueue && Array.isArray(savedQueue)) {
      set({
        queue: savedQueue,
        currentIndex: savedIndex || 0,
      });
      originalQueue = [...savedQueue];
    }
  },
}));
