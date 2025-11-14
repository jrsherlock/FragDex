/**
 * Main Tab Navigator
 * Bottom tab navigation for the main app screens
 */

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from './types';
import { useTheme } from '../contexts/ThemeContext';

// Import stack navigators (will create these next)
import HomeStackNavigator from './HomeStackNavigator';
import PokeDexStackNavigator from './PokeDexStackNavigator';
import SocialStackNavigator from './SocialStackNavigator';
import ProfileStackNavigator from './ProfileStackNavigator';

// Import screens
import ScannerScreen from '../screens/Scanner/ScannerScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();

const MainTabNavigator: React.FC = () => {
  const { theme } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.theme.surface,
          borderTopColor: theme.theme.border,
          borderTopWidth: 1,
          height: theme.layout.tabBarHeight,
          paddingBottom: theme.spacing.sm,
          paddingTop: theme.spacing.sm,
        },
        tabBarActiveTintColor: theme.colors.primary[500],
        tabBarInactiveTintColor: theme.theme.text.secondary,
        tabBarLabelStyle: {
          fontSize: theme.fontSizes.xs,
          fontFamily: theme.fonts.primary.medium,
        },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={{
          tabBarLabel: 'Collection',
          // Icon will be added when we create icon components
        }}
      />
      <Tab.Screen
        name="PokeDexTab"
        component={PokeDexStackNavigator}
        options={{
          tabBarLabel: 'PokeDex',
        }}
      />
      <Tab.Screen
        name="ScannerTab"
        component={ScannerScreen}
        options={{
          tabBarLabel: 'Scan',
        }}
      />
      <Tab.Screen
        name="SocialTab"
        component={SocialStackNavigator}
        options={{
          tabBarLabel: 'Social',
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileStackNavigator}
        options={{
          tabBarLabel: 'Profile',
        }}
      />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;
