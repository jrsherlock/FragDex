/**
 * Social Stack Navigator
 */

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SocialStackParamList } from './types';
import { useTheme } from '../contexts/ThemeContext';

import SocialScreen from '../screens/Social/SocialScreen';

const Stack = createNativeStackNavigator<SocialStackParamList>();

const SocialStackNavigator: React.FC = () => {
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
      <Stack.Screen name="Feed" component={SocialScreen} options={{ title: 'Community' }} />
    </Stack.Navigator>
  );
};

export default SocialStackNavigator;
