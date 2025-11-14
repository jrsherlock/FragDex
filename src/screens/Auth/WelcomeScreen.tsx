/**
 * Welcome Screen
 * Initial landing screen for unauthenticated users
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../navigation/types';
import { useTheme } from '../../contexts/ThemeContext';

type Props = NativeStackScreenProps<AuthStackParamList, 'Welcome'>;

const WelcomeScreen: React.FC<Props> = ({ navigation }) => {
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
      ...theme.textVariants.h1,
      color: theme.theme.text.primary,
      marginBottom: theme.spacing.md,
    },
    subtitle: {
      ...theme.textVariants.body,
      color: theme.theme.text.secondary,
      textAlign: 'center',
      marginBottom: theme.spacing['4xl'],
    },
    button: {
      backgroundColor: theme.colors.primary[500],
      paddingHorizontal: theme.spacing['4xl'],
      paddingVertical: theme.spacing.lg,
      borderRadius: theme.borderRadius.lg,
      width: '100%',
      alignItems: 'center',
    },
    buttonText: {
      ...theme.textVariants.button,
      color: theme.theme.text.inverse,
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>FragDex</Text>
      <Text style={styles.subtitle}>
        Your digital fragrance collection, powered by AI
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
};

export default WelcomeScreen;
