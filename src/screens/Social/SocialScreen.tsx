/**
 * Social Screen
 * Community feed and social features
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';

const SocialScreen: React.FC = () => {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.theme.background,
      justifyContent: 'center',
      alignItems: 'center',
      padding: theme.spacing.xl,
    },
    title: {
      ...theme.textVariants.h2,
      color: theme.theme.text.primary,
      marginBottom: theme.spacing.md,
    },
    subtitle: {
      ...theme.textVariants.body,
      color: theme.theme.text.secondary,
      textAlign: 'center',
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Community</Text>
      <Text style={styles.subtitle}>
        Discover collections and notes from other fragrance enthusiasts
      </Text>
    </View>
  );
};

export default SocialScreen;
