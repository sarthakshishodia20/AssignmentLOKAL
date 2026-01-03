import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { searchSongs } from '../services/api';
import { Song } from '../types';
import SongCard from '../components/SongCard';
import { useQueueStore } from '../store/queueStore';
import { usePlayerStore } from '../store/playerStore';

const HomeScreen: React.FC = () => {
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const setQueue = useQueueStore((state) => state.setQueue);
  const currentSong = usePlayerStore((state) => state.currentSong);

  useEffect(() => {
    loadSongs();
  }, []);

  const loadSongs = async (pageNum: number = 1, refresh: boolean = false) => {
    try {
      if (refresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      // Default search for popular songs
      const response = await searchSongs('arijit', pageNum, 20);

      if (response.data && response.data.results) {
        if (refresh) {
          setSongs(response.data.results);
        } else {
          setSongs((prev) => [...prev, ...response.data.results]);
        }
        
        setHasMore(response.data.results.length === 20);
        setPage(pageNum);
      }
    } catch (error) {
      console.error('Error loading songs:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    loadSongs(1, true);
  };

  const handleLoadMore = () => {
    if (!loading && hasMore) {
      loadSongs(page + 1);
    }
  };

  const handleSongPress = (song: Song, index: number) => {
    setQueue(songs, index);
  };

  const renderSong = ({ item, index }: { item: Song; index: number }) => (
    <SongCard
      song={item}
      onPress={() => handleSongPress(item, index)}
      isPlaying={currentSong?.id === item.id}
    />
  );

  const renderFooter = () => {
    if (!loading) return null;
    return (
      <View style={styles.footer}>
        <ActivityIndicator color="#1db954" size="small" />
      </View>
    );
  };

  if (loading && !refreshing && songs.length === 0) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color="#1db954" size="large" />
        <Text style={styles.loadingText}>Loading songs...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Music Player</Text>
        <Text style={styles.headerSubtitle}>Popular Songs</Text>
      </View>

      <FlatList
        data={songs}
        renderItem={renderSong}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor="#1db954"
            colors={['#1db954']}
          />
        }
        removeClippedSubviews
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#121212',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#b3b3b3',
  },
  header: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#1a1a1a',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#b3b3b3',
  },
  listContent: {
    paddingBottom: 100,
  },
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
});

export default HomeScreen;
