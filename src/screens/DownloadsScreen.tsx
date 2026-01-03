import React, { useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDownloadStore } from '../store/downloadStore';
import { useQueueStore } from '../store/queueStore';
import { usePlayerStore } from '../store/playerStore';
import { DownloadedSong } from '../types';
import SongCard from '../components/SongCard';

const DownloadsScreen: React.FC = () => {
  const downloads = useDownloadStore((state) => state.downloads);
  const removeDownload = useDownloadStore((state) => state.removeDownload);
  const restoreDownloads = useDownloadStore((state) => state.restoreDownloads);
  
  const setQueue = useQueueStore((state) => state.setQueue);
  const currentSong = usePlayerStore((state) => state.currentSong);

  useEffect(() => {
    restoreDownloads();
  }, []);

  const handleSongPress = (song: DownloadedSong, index: number) => {
    setQueue(downloads, index);
  };

  const handleDeleteSong = (song: DownloadedSong) => {
    Alert.alert(
      'Delete Download',
      `Are you sure you want to delete "${song.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => removeDownload(song.id),
        },
      ]
    );
  };

  const renderSong = ({ item, index }: { item: DownloadedSong; index: number }) => (
    <SongCard
      song={item}
      onPress={() => handleSongPress(item, index)}
      onMorePress={() => handleDeleteSong(item)}
      isPlaying={currentSong?.id === item.id}
    />
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="download-outline" size={64} color="#404040" />
      <Text style={styles.emptyText}>No downloads</Text>
      <Text style={styles.emptySubtext}>Download songs to listen offline</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Downloads</Text>
        {downloads.length > 0 && (
          <Text style={styles.headerSubtitle}>
            {downloads.length} {downloads.length === 1 ? 'song' : 'songs'}
          </Text>
        )}
      </View>

      <FlatList
        data={downloads}
        renderItem={renderSong}
        keyExtractor={(item) => item.id}
        contentContainerStyle={downloads.length > 0 ? styles.listContent : styles.emptyListContent}
        ListEmptyComponent={renderEmpty}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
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
  emptyListContent: {
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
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

export default DownloadsScreen;
