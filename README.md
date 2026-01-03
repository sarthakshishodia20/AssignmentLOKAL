# Music Player - React Native App

A feature-rich music streaming application built with React Native (Expo) using the JioSaavn API.

## Features

- 🎵 **Music Streaming**: Stream songs from JioSaavn API
- 🔍 **Search**: Search for songs, albums, and artists
- 📱 **Full Player**: Complete playback controls with seek bar
- 🎛️ **Mini Player**: Persistent bottom player synced across screens
- 📝 **Queue Management**: Add, remove, and reorder songs with drag-and-drop
- 🔀 **Shuffle & Repeat**: Multiple playback modes
- 📥 **Offline Downloads**: Download songs for offline playback
- 🔄 **Background Playback**: Continue playing when app is minimized
- 💾 **State Persistence**: Queue and settings persist across app restarts

## Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Navigation**: React Navigation v6
- **State Management**: Zustand
- **Storage**: React Native MMKV
- **Audio**: expo-av
- **UI Components**: Custom components with React Native

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- Android Studio (for Android) or Xcode (for iOS)

## Installation

1. **Clone the repository:**
```bash
git clone <repository-url>
cd Assignment
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm start
```

4. **Run on a device:**
   - For Android: Press `a` in the terminal or run `npm run android`
   - For iOS: Press `i` in the terminal or run `npm run ios`
   - For Web: Press `w` in the terminal or run `npm run web`

## Building APK

### Using EAS Build (Recommended)

1. **Install EAS CLI:**
```bash
npm install -g eas-cli
```

2. **Login to Expo:**
```bash
eas login
```

3. **Configure the build:**
```bash
eas build:configure
```

4. **Build APK:**
```bash
eas build --platform android --profile preview
```

### Using Expo Build

1. **Build APK:**
```bash
expo build:android -t apk
```

2. **Download the APK from the link provided**

## Project Structure

```
Assignment/
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── MiniPlayer.tsx
│   │   ├── PlayerControls.tsx
│   │   ├── SeekBar.tsx
│   │   └── SongCard.tsx
│   ├── navigation/         # Navigation configuration
│   │   └── AppNavigator.tsx
│   ├── screens/           # App screens
│   │   ├── HomeScreen.tsx
│   │   ├── SearchScreen.tsx
│   │   ├── PlayerScreen.tsx
│   │   ├── QueueScreen.tsx
│   │   └── DownloadsScreen.tsx
│   ├── services/          # API and service layers
│   │   ├── api.ts
│   │   ├── audioService.ts
│   │   └── downloadService.ts
│   ├── store/             # Zustand state management
│   │   ├── playerStore.ts
│   │   ├── queueStore.ts
│   │   └── downloadStore.ts
│   ├── types/             # TypeScript type definitions
│   │   └── index.ts
│   └── utils/             # Utility functions
│       ├── helpers.ts
│       └── storage.ts
├── App.tsx                # Entry point
├── app.json              # Expo configuration
└── package.json          # Dependencies
```

## Architecture

### State Management
- **Zustand** is used for global state management
- Three main stores:
  - `playerStore`: Manages playback state (play, pause, seek)
  - `queueStore`: Manages the song queue
  - `downloadStore`: Manages offline downloads

### Audio Service
- Uses `expo-av` for audio playback
- Configured for background playback
- Supports seeking, play/pause, and playback status tracking

### Storage
- **MMKV** for fast, synchronous storage
- Persists queue, playback position, and settings
- Downloads stored in document directory

### Navigation
- Bottom tab navigation for main screens (Home, Search, Downloads)
- Modal stack navigation for Player and Queue screens
- Mini player overlay persists across all screens

## Key Features Implementation

### Background Playback
- Configured in `app.json` with `UIBackgroundModes: ["audio"]`
- Audio service initializes with `staysActiveInBackground: true`
- Works when app is minimized or screen is off

### Queue Persistence
- Queue saved to MMKV on every change
- Restored on app launch
- Current index and position tracked

### Shuffle & Repeat
- Shuffle: Reorders queue while keeping current song first
- Repeat modes: off, one (repeat current), all (repeat queue)
- State persisted across sessions

### Offline Downloads
- Songs downloaded to device storage
- Playable without internet connection
- Download progress tracking
- Delete downloaded songs

## API Integration

Uses JioSaavn API (https://saavn.sumit.co):
- Search songs, albums, artists, playlists
- Get song details and download URLs
- No API key required

## Trade-offs & Design Decisions

### Zustand over Redux
- **Pro**: Simpler API, less boilerplate, better TypeScript support
- **Pro**: Smaller bundle size
- **Con**: Less middleware ecosystem

### MMKV over AsyncStorage
- **Pro**: Much faster (~30x)
- **Pro**: Synchronous API
- **Con**: Slightly larger bundle size

### expo-av for Audio
- **Pro**: Native Expo support, good documentation
- **Pro**: Works with Expo Go
- **Con**: Less features than react-native-track-player

### Custom Components vs UI Library
- **Pro**: Full control over styling
- **Pro**: Smaller bundle size
- **Con**: More development time

## Known Limitations

1. **No Lyrics**: API doesn't provide lyrics data
2. **Limited Offline**: Only downloaded songs work offline
3. **No Playlists**: Basic queue management only
4. **Android Focus**: Optimized primarily for Android

## Troubleshooting

### Audio not playing
- Check internet connection
- Verify API is accessible
- Check device volume and audio output

### Queue not persisting
- Clear app data and restart
- Check MMKV storage permissions

### Build errors
- Clear cache: `expo start -c`
- Delete node_modules and reinstall
- Update Expo SDK: `expo upgrade`

## Future Enhancements

- User authentication and playlists
- Lyrics integration
- Audio equalizer
- Crossfade between songs
- Social features (share songs)
- Sleep timer

## License

MIT License

## Author

Built for React Native Intern Assignment
