import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { searchSongs } from '../services/api';
import { Song } from '../types';
import SongCard from '../components/SongCard';
import { useQueueStore } from '../store/queueStore';
import { usePlayerStore } from '../store/playerStore';
import { debounce } from '../utils/helpers';

const SearchScreen: React.FC = () => {
  const [query, setQuery] = useState('');
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const setQueue = useQueueStore((state) => state.setQueue);
  const currentSong = usePlayerStore((state) => state.currentSong);

  const performSearch = async (searchQuery: string, pageNum: number = 1) => {
    if (!searchQuery.trim()) {
      setSongs([]);
      return;
    }

    try {
      setLoading(true);

      const response = await searchSongs(searchQuery, pageNum, 20);

      if (response.data && response.data.results) {
        if (pageNum === 1) {
          setSongs(response.data.results);
        } else {
          setSongs((prev) => [...prev, ...response.data.results]);
        }
        
        setHasMore(response.data.results.length === 20);
        setPage(pageNum);
      }
    } catch (error) {
      console.error('Error searching:', error);
    } finally {
      setLoading(false);
    }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedSearch = useCallback(
    debounce((searchQuery: string) => {
      performSearch(searchQuery, 1);
    }, 500),
    []
  );

  const handleQueryChange = (text: string) => {
    setQuery(text);
    debouncedSearch(text);
  };

  const handleClearSearch = () => {
    setQuery('');
    setSongs([]);
  };

  const handleLoadMore = () => {
    if (!loading && hasMore && query.trim()) {
      performSearch(query, page + 1);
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

  const renderEmpty = () => {
    if (loading) return null;
    
    if (!query.trim()) {
      return (
        <View style={styles.emptyContainer}>
          <Ionicons name="search" size={64} color="#404040" />
          <Text style={styles.emptyText}>Search for songs, artists, or albums</Text>
        </View>
      );
    }

    if (songs.length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <Ionicons name="sad-outline" size={64} color="#404040" />
          <Text style={styles.emptyText}>No results found</Text>
          <Text style={styles.emptySubtext}>Try a different search query</Text>
        </View>
      );
    }

    return null;
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#b3b3b3" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search songs..."
            placeholderTextColor="#808080"
            value={query}
            onChangeText={handleQueryChange}
            autoCapitalize="none"
            autoCorrect={false}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={handleClearSearch}>
              <Ionicons name="close-circle" size={20} color="#b3b3b3" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <FlatList
        data={songs}
        renderItem={renderSong}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={renderEmpty}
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
  searchContainer: {
    padding: 16,
    paddingTop: 60,
    backgroundColor: '#1a1a1a',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#fff',
  },
  listContent: {
    paddingBottom: 100,
    flexGrow: 1,
  },
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 18,
    color: '#b3b3b3',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#808080',
    marginTop: 8,
  },
});

export default SearchScreen;
