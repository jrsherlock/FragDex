/**
 * Home Stack Navigator
 * Stack navigator for Collection/Home screens
 */

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeStackParamList } from './types';
import { useTheme } from '../contexts/ThemeContext';

// Import screens (will create placeholder screens)
import HomeScreen from '../screens/Home/HomeScreen';
import FragranceDetailScreen from '../screens/FragranceDetail/FragranceDetailScreen';

const Stack = createNativeStackNavigator<HomeStackParamList>();

const HomeStackNavigator: React.FC = () => {
  const { theme } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.theme.surface,
        },
        headerTintColor: theme.theme.text.primary,
        headerTitleStyle: {
          fontFamily: theme.fonts.primary.semibold,
          fontSize: theme.fontSizes.lg,
        },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: 'My Collection' }}
      />
      <Stack.Screen
        name="FragranceDetail"
        component={FragranceDetailScreen}
        options={{ title: 'Fragrance Details' }}
      />
    </Stack.Navigator>
  );
};

export default HomeStackNavigator;
