# MicroMarket Mobile App

React Native mobile application for the Micro Marketplace, built with Expo.

## Features

- User authentication (Login/Register)
- Browse products with search
- View product details
- Favorite/unfavorite products
- Pull to refresh
- Native mobile UI

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI: `npm install -g expo-cli`
- Expo Go app on your phone (iOS/Android)
- Backend API running (see backend README)

## Setup

1. **Navigate to mobile folder:**
   ```bash
   cd mobile
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create a `.env` file:
   ```env
   EXPO_PUBLIC_API_BASE_URL=http://localhost:5000/api
   ```
   For production, use your backend URL:
   ```env
   EXPO_PUBLIC_API_BASE_URL=https://your-backend.onrender.com/api
   ```

4. **Start the development server:**
   ```bash
   npm start
   ```

5. **Run on device:**
   - Scan the QR code with Expo Go app (iOS) or Camera app (Android)
   - Or press `i` for iOS simulator, `a` for Android emulator

## Testing

### iOS Simulator
```bash
npm run ios
```

### Android Emulator
```bash
npm run android
```

### Web Browser
```bash
npm run web
```

## Test Credentials

After running the backend seed script:

**User 1:**
- Email: `test@example.com`
- Password: `password123`

**User 2:**
- Email: `admin@example.com`
- Password: `admin123`
