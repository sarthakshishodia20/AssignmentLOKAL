import * as FileSystem from 'expo-file-system';
import { Song, DownloadedSong } from '../types';
import { getDownloadUrl } from '../utils/helpers';

const DOWNLOADS_DIR = `${FileSystem.documentDirectory}downloads/`;

export const initializeDownloadsDir = async () => {
  try {
    const dirInfo = await FileSystem.getInfoAsync(DOWNLOADS_DIR);
    if (!dirInfo.exists) {
      await FileSystem.makeDirectoryAsync(DOWNLOADS_DIR, { intermediates: true });
    }
  } catch (error) {
    console.error('Error initializing downloads directory:', error);
  }
};

export const downloadSong = async (
  song: Song,
  onProgress: (progress: number) => void
): Promise<DownloadedSong | null> => {
  try {
    await initializeDownloadsDir();

    const downloadUrl = getDownloadUrl(song.downloadUrl, '320kbps');
    const fileName = `${song.id}.mp4`;
    const fileUri = `${DOWNLOADS_DIR}${fileName}`;

    // Check if already downloaded
    const fileInfo = await FileSystem.getInfoAsync(fileUri);
    if (fileInfo.exists) {
      return {
        ...song,
        localUri: fileUri,
        downloadedAt: Date.now(),
      };
    }

    // Download the file
    const downloadResumable = FileSystem.createDownloadResumable(
      downloadUrl,
      fileUri,
      {},
      (downloadProgress) => {
        const progress = downloadProgress.totalBytesWritten / downloadProgress.totalBytesExpectedToWrite;
        onProgress(progress);
      }
    );

    const result = await downloadResumable.downloadAsync();
    
    if (result) {
      return {
        ...song,
        localUri: result.uri,
        downloadedAt: Date.now(),
      };
    }

    return null;
  } catch (error) {
    console.error('Error downloading song:', error);
    return null;
  }
};

export const deleteSong = async (songId: string): Promise<boolean> => {
  try {
    const fileName = `${songId}.mp4`;
    const fileUri = `${DOWNLOADS_DIR}${fileName}`;

    const fileInfo = await FileSystem.getInfoAsync(fileUri);
    if (fileInfo.exists) {
      await FileSystem.deleteAsync(fileUri);
      return true;
    }

    return false;
  } catch (error) {
    console.error('Error deleting song:', error);
    return false;
  }
};

export const isDownloaded = async (songId: string): Promise<boolean> => {
  try {
    const fileName = `${songId}.mp4`;
    const fileUri = `${DOWNLOADS_DIR}${fileName}`;

    const fileInfo = await FileSystem.getInfoAsync(fileUri);
    return fileInfo.exists;
  } catch (error) {
    console.error('Error checking if song is downloaded:', error);
    return false;
  }
};

export const getDownloadedSongUri = (songId: string): string => {
  return `${DOWNLOADS_DIR}${songId}.mp4`;
};
