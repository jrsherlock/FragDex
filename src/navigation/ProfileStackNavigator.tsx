/**
 * Profile Stack Navigator
 */

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ProfileStackParamList } from './types';
import { useTheme } from '../contexts/ThemeContext';

import ProfileScreen from '../screens/Profile/ProfileScreen';

const Stack = createNativeStackNavigator<ProfileStackParamList>();

const ProfileStackNavigator: React.FC = () => {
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
      }}
    >
      <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profile' }} />
    </Stack.Navigator>
  );
};

export default ProfileStackNavigator;
