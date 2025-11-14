/**
 * Scanner Screen
 * Barcode and image scanning for fragrance identification
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';

const ScannerScreen: React.FC = () => {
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
      marginBottom: theme.spacing.xl,
    },
    button: {
      backgroundColor: theme.colors.primary[500],
      paddingHorizontal: theme.spacing.xl,
      paddingVertical: theme.spacing.lg,
      borderRadius: theme.borderRadius.lg,
      marginBottom: theme.spacing.md,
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
      <Text style={styles.title}>Scan Fragrance</Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Scan Barcode</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Take Photo</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Choose from Gallery</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ScannerScreen;
