export interface Song {
  id: string;
  name: string;
  type?: string;
  album: {
    id: string;
    name: string;
    url: string;
  };
  year: string;
  releaseDate: string | null;
  duration: string;
  label: string;
  primaryArtists: string;
  primaryArtistsId: string;
  featuredArtists: string;
  featuredArtistsId: string;
  explicitContent: number;
  playCount: string;
  language: string;
  hasLyrics: string;
  url: string;
  copyright: string;
  image: ImageQuality[];
  downloadUrl: DownloadQuality[];
}

export interface ImageQuality {
  quality: string;
  link?: string;
  url?: string;
}

export interface DownloadQuality {
  quality: string;
  link?: string;
  url?: string;
}

export interface SearchResponse {
  status: string;
  data: {
    results: Song[];
    total: number;
    start: number;
  };
}

export interface SongDetailResponse {
  success: boolean;
  data: Song[];
}

export interface PlayerState {
  currentSong: Song | null;
  isPlaying: boolean;
  position: number;
  duration: number;
  isLoading: boolean;
  shuffle: boolean;
  repeat: 'off' | 'one' | 'all';
}

export interface QueueState {
  queue: Song[];
  currentIndex: number;
}

export interface DownloadedSong extends Song {
  localUri: string;
  downloadedAt: number;
}

export interface DownloadState {
  downloads: DownloadedSong[];
  downloading: { [key: string]: number }; // songId -> progress (0-1)
}
