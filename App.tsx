import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from './src/navigation/AppNavigator';
import { initializeAudio } from './src/services/audioService';
import { useQueueStore } from './src/store/queueStore';

export default function App() {
  const restoreQueue = useQueueStore((state) => state.restoreQueue);

  useEffect(() => {
    // Initialize audio configuration
    initializeAudio();
    
    // Restore queue from storage
    restoreQueue();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar style="light" />
      <AppNavigator />
    </GestureHandlerRootView>
  );
}
