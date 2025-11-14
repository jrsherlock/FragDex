/**
 * PokeDex Stack Navigator
 */

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PokeDexStackParamList } from './types';
import { useTheme } from '../contexts/ThemeContext';

import PokeDexScreen from '../screens/PokeDex/PokeDexScreen';

const Stack = createNativeStackNavigator<PokeDexStackParamList>();

const PokeDexStackNavigator: React.FC = () => {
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
      <Stack.Screen name="PokeDex" component={PokeDexScreen} options={{ title: 'FragDex' }} />
    </Stack.Navigator>
  );
};

export default PokeDexStackNavigator;
