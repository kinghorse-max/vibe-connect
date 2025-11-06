# Entertainment Platform - Mobile App (React Native)

Mobile application for iOS and Android using React Native.

## Setup Instructions

### Prerequisites

1. **Node.js** (v18+)
2. **React Native CLI**: `npm install -g react-native-cli`
3. **Android Studio** (for Android)
4. **Xcode** (for iOS - Mac only)

### Initialize React Native Project

```bash
# Create new React Native project
npx react-native init EntertainmentApp
cd EntertainmentApp

# Install dependencies
npm install @react-navigation/native @react-navigation/stack @react-navigation/bottom-tabs
npm install react-native-screens react-native-safe-area-context
npm install axios socket.io-client
npm install @react-native-async-storage/async-storage
npm install react-native-vector-icons
npm install react-native-image-picker
npm install react-native-date-picker
```

### Project Structure

```
EntertainmentApp/
├── src/
│   ├── screens/
│   │   ├── SplashScreen.js
│   │   ├── LoginScreen.js
│   │   ├── RegisterScreen.js
│   │   ├── HomeScreen.js
│   │   ├── SearchScreen.js
│   │   ├── ProfileScreen.js
│   │   ├── SubjectProfileScreen.js
│   │   ├── BookingScreen.js
│   │   ├── MessagesScreen.js
│   │   ├── NotificationsScreen.js
│   │   ├── DashboardScreen.js
│   │   ├── CreatePostScreen.js
│   │   └── ManageBookingsScreen.js
│   ├── components/
│   │   ├── Header.js
│   │   ├── PostCard.js
│   │   ├── SubjectCard.js
│   │   └── BottomNav.js
│   ├── navigation/
│   │   ├── AppNavigator.js
│   │   └── AuthNavigator.js
│   ├── services/
│   │   ├── api.js
│   │   └── socket.js
│   ├── context/
│   │   └── AuthContext.js
│   ├── utils/
│   │   └── constants.js
│   └── theme/
│       └── colors.js
├── App.js
└── package.json
```

## Theme Configuration

Create `src/theme/colors.js`:

```javascript
export const colors = {
  // Dark theme
  darkBg: '#0D0D0D',
  darkCard: '#1C1C1E',
  darkBorder: '#2C2C2E',
  
  // Text
  textPrimary: '#FFFFFF',
  textSecondary: '#E5E5E5',
  textMuted: '#8E8E93',
  
  // Neon accents
  neonPurple: '#8B5CF6',
  neonPink: '#FF2E63',
  neonBlue: '#3A86FF',
  
  // Status colors
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
};
```

## API Configuration

Create `src/services/api.js`:

```javascript
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = 'http://10.0.2.2:5000/api'; // Android emulator
// const API_URL = 'http://localhost:5000/api'; // iOS simulator

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

// Add auth token to requests
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
```

## Navigation Setup

Create `src/navigation/AppNavigator.js`:

```javascript
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';

// Import screens
import HomeScreen from '../screens/HomeScreen';
import SearchScreen from '../screens/SearchScreen';
import MessagesScreen from '../screens/MessagesScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#1C1C1E',
            borderTopColor: '#2C2C2E',
          },
          tabBarActiveTintColor: '#8B5CF6',
          tabBarInactiveTintColor: '#8E8E93',
        })}
      >
        <Tab.Screen 
          name="Home" 
          component={HomeScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Icon name="home" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen 
          name="Search" 
          component={SearchScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Icon name="search" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen 
          name="Messages" 
          component={MessagesScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Icon name="chatbubbles" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen 
          name="Profile" 
          component={ProfileScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Icon name="person" size={size} color={color} />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
```

## Running the App

### Android

```bash
# Start Metro bundler
npm start

# In another terminal, run Android
npm run android
```

### iOS (Mac only)

```bash
# Install pods
cd ios && pod install && cd ..

# Run iOS
npm run ios
```

## Key Differences from Web App

1. **Navigation**: Uses React Navigation instead of React Router
2. **Storage**: AsyncStorage instead of localStorage
3. **Styling**: StyleSheet API instead of CSS/Tailwind
4. **Icons**: react-native-vector-icons instead of Heroicons
5. **Forms**: Native inputs instead of HTML inputs
6. **API URL**: Different for emulator vs device

## Native Features to Implement

- **Camera/Gallery**: Image picker for posts and profile
- **Push Notifications**: FCM for booking alerts
- **Location Services**: GPS for nearby services
- **Calendar Integration**: Add bookings to calendar
- **Biometric Auth**: Fingerprint/Face ID login
- **Deep Linking**: Share subject profiles

## Styling Guidelines

Use the same dark + neon theme:

```javascript
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D0D0D',
  },
  card: {
    backgroundColor: '#1C1C1E',
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
  },
  gradientButton: {
    // Use react-native-linear-gradient for gradient buttons
  },
});
```

## Testing

```bash
# Run tests
npm test

# Run on physical device
npm run android -- --deviceId=<device-id>
```

## Build for Production

### Android APK

```bash
cd android
./gradlew assembleRelease
# APK in: android/app/build/outputs/apk/release/
```

### iOS

1. Open `ios/EntertainmentApp.xcworkspace` in Xcode
2. Select "Product" > "Archive"
3. Upload to App Store Connect

## Resources

- [React Native Docs](https://reactnative.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Async Storage](https://react-native-async-storage.github.io/async-storage/)

## License

MIT
