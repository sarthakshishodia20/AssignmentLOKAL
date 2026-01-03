import axios from 'axios';
import { SearchResponse, Song, SongDetailResponse } from '../types';

const BASE_URL = 'https://saavn.sumit.co/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export const searchSongs = async (query: string, page: number = 1, limit: number = 20): Promise<SearchResponse> => {
  try {
    const response = await api.get<SearchResponse>('/search/songs', {
      params: { query, page, limit },
    });
    return response.data;
  } catch (error) {
    console.error('Error searching songs:', error);
    throw error;
  }
};

export const searchAlbums = async (query: string, page: number = 1, limit: number = 20) => {
  try {
    const response = await api.get('/search/albums', {
      params: { query, page, limit },
    });
    return response.data;
  } catch (error) {
    console.error('Error searching albums:', error);
    throw error;
  }
};

export const searchArtists = async (query: string, page: number = 1, limit: number = 20) => {
  try {
    const response = await api.get('/search/artists', {
      params: { query, page, limit },
    });
    return response.data;
  } catch (error) {
    console.error('Error searching artists:', error);
    throw error;
  }
};

export const searchPlaylists = async (query: string, page: number = 1, limit: number = 20) => {
  try {
    const response = await api.get('/search/playlists', {
      params: { query, page, limit },
    });
    return response.data;
  } catch (error) {
    console.error('Error searching playlists:', error);
    throw error;
  }
};

export const getSongById = async (id: string): Promise<Song | null> => {
  try {
    const response = await api.get<SongDetailResponse>(`/songs/${id}`);
    if (response.data.success && response.data.data.length > 0) {
      return response.data.data[0];
    }
    return null;
  } catch (error) {
    console.error('Error getting song details:', error);
    throw error;
  }
};

export const getSongSuggestions = async (id: string): Promise<Song[]> => {
  try {
    const response = await api.get<SongDetailResponse>(`/songs/${id}/suggestions`);
    if (response.data.success) {
      return response.data.data;
    }
    return [];
  } catch (error) {
    console.error('Error getting song suggestions:', error);
    return [];
  }
};

export const getArtistSongs = async (artistId: string): Promise<Song[]> => {
  try {
    const response = await api.get(`/artists/${artistId}/songs`);
    if (response.data.success) {
      return response.data.data;
    }
    return [];
  } catch (error) {
    console.error('Error getting artist songs:', error);
    return [];
  }
};

export default api;
