import { ImageQuality, DownloadQuality } from '../types';

export const formatDuration = (seconds: number | string): string => {
  const sec = typeof seconds === 'string' ? parseInt(seconds, 10) : seconds;
  const minutes = Math.floor(sec / 60);
  const remainingSeconds = Math.floor(sec % 60);
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

export const getImageUrl = (images: ImageQuality[], quality: '50x50' | '150x150' | '500x500' = '500x500'): string => {
  const image = images.find(img => img.quality === quality);
  return image?.link || image?.url || images[images.length - 1]?.link || images[images.length - 1]?.url || '';
};

export const getDownloadUrl = (downloadUrls: DownloadQuality[], quality: '320kbps' | '160kbps' | '96kbps' = '320kbps'): string => {
  const url = downloadUrls.find(dl => dl.quality === quality);
  return url?.link || url?.url || downloadUrls[downloadUrls.length - 1]?.link || downloadUrls[downloadUrls.length - 1]?.url || '';
};

export const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};
