# ChatApp

A React Native Expo app that provides a modern chat messaging interface.

## Features

- **Chats Tab**: List of conversations with last message preview, unread counts, and online status
- **Individual Chat**: Message bubbles with timestamp, message status indicators (sent/delivered/read)
- **Status Tab**: Stories/Status updates in circular format with viewed/unviewed states
- **Calls Tab**: Call history with audio/video call types and direction indicators
- **Settings Tab**: User profile and settings options

## UI Components

- ChatApp-style green color scheme (#25D366)
- Chat bubbles with proper styling
- Avatar placeholders with initials
- Message status icons (single/double checkmarks)
- Floating Action Buttons
- Tab navigation with proper icons
- Search functionality in headers

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Run on your device:
   - Install Expo Go app on your phone
   - Scan the QR code displayed in the terminal
   - Or run `npm run ios` / `npm run android` for simulators

## Project Structure

```
src/
├── components/
│   └── Navigation.tsx       # Main navigation component
├── screens/
│   ├── ChatsScreen.tsx      # Chat list screen
│   ├── ChatDetailScreen.tsx # Individual chat screen
│   ├── StatusScreen.tsx     # Status/Stories screen
│   ├── CallsScreen.tsx      # Calls history screen
│   └── SettingsScreen.tsx   # Settings screen
├── constants/
│   ├── colors.ts           # ChatApp color palette
│   └── data.ts             # Mock data for development
└── types/
    └── index.ts            # TypeScript type definitions
```

## Technologies Used

- **React Native** with Expo
- **TypeScript** for type safety
- **React Navigation** for navigation
- **React Native Paper** for UI components
- **Expo Vector Icons** for icons
- **React Native Safe Area Context** for safe area handling

## Mock Data

The app uses mock data for demonstration:
- Sample chats with different message states
- Mock call history with various call types
- Sample status updates
- Placeholder user profile

## Notes

This is a UI clone for demonstration purposes. It includes:
- Static mock data
- No real messaging functionality
- No backend integration
- Basic navigation between screens
- ChatApp visual design and layout