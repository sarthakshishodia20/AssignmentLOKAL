import { create } from 'zustand';
import { DownloadState, DownloadedSong, Song } from '../types';
import { downloadSong, deleteSong, isDownloaded } from '../services/downloadService';
import { saveData, getData, StorageKeys } from '../utils/storage';

interface DownloadStore extends DownloadState {
  startDownload: (song: Song) => Promise<void>;
  removeDownload: (songId: string) => Promise<void>;
  isDownloaded: (songId: string) => boolean;
  restoreDownloads: () => void;
  saveDownloads: () => void;
}

export const useDownloadStore = create<DownloadStore>((set, get) => ({
  downloads: [],
  downloading: {},

  startDownload: async (song: Song) => {
    const { downloads, downloading } = get();
    
    // Check if already downloaded
    if (downloads.some(d => d.id === song.id)) {
      return;
    }
    
    // Check if already downloading
    if (downloading[song.id] !== undefined) {
      return;
    }
    
    // Start download
    set({ downloading: { ...downloading, [song.id]: 0 } });
    
    const downloadedSong = await downloadSong(song, (progress) => {
      const { downloading } = get();
      set({ downloading: { ...downloading, [song.id]: progress } });
    });
    
    if (downloadedSong) {
      const { downloads, downloading } = get();
      const newDownloading = { ...downloading };
      delete newDownloading[song.id];
      
      const newDownloads = [...downloads, downloadedSong];
      set({
        downloads: newDownloads,
        downloading: newDownloading,
      });
      
      get().saveDownloads();
    } else {
      // Download failed
      const { downloading } = get();
      const newDownloading = { ...downloading };
      delete newDownloading[song.id];
      set({ downloading: newDownloading });
    }
  },

  removeDownload: async (songId: string) => {
    const success = await deleteSong(songId);
    
    if (success) {
      const { downloads } = get();
      const newDownloads = downloads.filter(d => d.id !== songId);
      set({ downloads: newDownloads });
      get().saveDownloads();
    }
  },

  isDownloaded: (songId: string) => {
    const { downloads } = get();
    return downloads.some(d => d.id === songId);
  },

  saveDownloads: () => {
    const { downloads } = get();
    saveData(StorageKeys.DOWNLOADS, downloads);
  },

  restoreDownloads: async () => {
    const savedDownloads = getData(StorageKeys.DOWNLOADS);
    
    if (savedDownloads && Array.isArray(savedDownloads)) {
      // Verify each download still exists
      const validDownloads: DownloadedSong[] = [];
      
      for (const download of savedDownloads) {
        const exists = await isDownloaded(download.id);
        if (exists) {
          validDownloads.push(download);
        }
      }
      
      set({ downloads: validDownloads });
      
      // Update storage if some downloads were removed
      if (validDownloads.length !== savedDownloads.length) {
        get().saveDownloads();
      }
    }
  },
}));
