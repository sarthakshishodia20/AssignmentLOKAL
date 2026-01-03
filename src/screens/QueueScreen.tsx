import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import DraggableFlatList, {
  RenderItemParams,
  ScaleDecorator,
} from 'react-native-draggable-flatlist';
import { useQueueStore } from '../store/queueStore';
import { usePlayerStore } from '../store/playerStore';
import { Song } from '../types';
import SongCard from '../components/SongCard';

const QueueScreen: React.FC = () => {
  const navigation = useNavigation();
  
  const queue = useQueueStore((state) => state.queue);
  const currentIndex = useQueueStore((state) => state.currentIndex);
  const playAtIndex = useQueueStore((state) => state.playAtIndex);
  const removeFromQueue = useQueueStore((state) => state.removeFromQueue);
  const reorderQueue = useQueueStore((state) => state.reorderQueue);
  const clearQueue = useQueueStore((state) => state.clearQueue);
  
  const currentSong = usePlayerStore((state) => state.currentSong);

  const handleClearQueue = () => {
    Alert.alert(
      'Clear Queue',
      'Are you sure you want to clear the queue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => {
            clearQueue();
            navigation.goBack();
          },
        },
      ]
    );
  };

  const handleRemoveSong = (index: number) => {
    removeFromQueue(index);
  };

  const renderItem = ({ item, index, drag, isActive }: RenderItemParams<Song>) => {
    const isCurrent = currentSong?.id === item.id;

    return (
      <ScaleDecorator>
        <View
          style={[
            styles.songContainer,
            isActive && styles.songContainerActive,
            isCurrent && styles.currentSong,
          ]}
        >
          <TouchableOpacity
            onLongPress={drag}
            style={styles.dragHandle}
          >
            <Ionicons name="reorder-two" size={24} color="#b3b3b3" />
          </TouchableOpacity>

          <View style={styles.songContent}>
            <SongCard
              song={item}
              onPress={() => playAtIndex(index)}
              isPlaying={isCurrent}
            />
          </View>

          <TouchableOpacity
            onPress={() => handleRemoveSong(index)}
            style={styles.removeButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="close-circle" size={24} color="#b3b3b3" />
          </TouchableOpacity>
        </View>
      </ScaleDecorator>
    );
  };

  if (queue.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Queue</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={styles.emptyContainer}>
          <Ionicons name="musical-notes-outline" size={64} color="#404040" />
          <Text style={styles.emptyText}>Queue is empty</Text>
          <Text style={styles.emptySubtext}>Add songs to start playing</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Queue ({queue.length})</Text>
        <TouchableOpacity onPress={handleClearQueue} style={styles.clearButton}>
          <Text style={styles.clearText}>Clear</Text>
        </TouchableOpacity>
      </View>

      <DraggableFlatList
        data={queue}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        onDragEnd={({ data, from, to }) => {
          if (from !== to) {
            reorderQueue(from, to);
          }
        }}
        contentContainerStyle={styles.listContent}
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    paddingTop: 60,
    backgroundColor: '#1a1a1a',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  clearButton: {
    padding: 8,
  },
  clearText: {
    fontSize: 16,
    color: '#1db954',
  },
  listContent: {
    paddingBottom: 100,
  },
  songContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
    marginBottom: 1,
  },
  songContainerActive: {
    backgroundColor: '#2a2a2a',
  },
  currentSong: {
    borderLeftWidth: 4,
    borderLeftColor: '#1db954',
  },
  dragHandle: {
    padding: 12,
  },
  songContent: {
    flex: 1,
  },
  removeButton: {
    padding: 12,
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

export default QueueScreen;
