/**
 * Root Navigator
 * Handles top-level navigation between auth and main app
 */

import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { useAuthStore } from '../stores';
import { useTheme } from '../contexts/ThemeContext';

// Import navigators
import AuthStackNavigator from './AuthStackNavigator';
import MainTabNavigator from './MainTabNavigator';

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator: React.FC = () => {
  const { isAuthenticated, isLoading, restoreSession } = useAuthStore();
  const { theme } = useTheme();

  // Restore session on mount
  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  if (isLoading) {
    // TODO: Add splash screen component
    return null;
  }

  return (
    <NavigationContainer
      theme={{
        dark: theme.mode === 'dark',
        colors: {
          primary: theme.colors.primary[500],
          background: theme.theme.background,
          card: theme.theme.surface,
          text: theme.theme.text.primary,
          border: theme.theme.border,
          notification: theme.colors.primary[500],
        },
      }}
    >
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated ? (
          <Stack.Screen name="Main" component={MainTabNavigator} />
        ) : (
          <Stack.Screen name="Auth" component={AuthStackNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
