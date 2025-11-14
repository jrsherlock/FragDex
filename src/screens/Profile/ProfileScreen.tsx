/**
 * Profile Screen
 * User profile, settings, and stats
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuthStore } from '../../stores';

const ProfileScreen: React.FC = () => {
  const { theme } = useTheme();
  const { user, logout } = useAuthStore();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.theme.background,
      padding: theme.spacing.xl,
    },
    header: {
      alignItems: 'center',
      marginBottom: theme.spacing['3xl'],
    },
    username: {
      ...theme.textVariants.h2,
      color: theme.theme.text.primary,
      marginBottom: theme.spacing.sm,
    },
    email: {
      ...theme.textVariants.body,
      color: theme.theme.text.secondary,
    },
    section: {
      marginBottom: theme.spacing.xl,
    },
    sectionTitle: {
      ...theme.textVariants.h4,
      color: theme.theme.text.primary,
      marginBottom: theme.spacing.md,
    },
    menuItem: {
      backgroundColor: theme.theme.surfaceVariant,
      padding: theme.spacing.lg,
      borderRadius: theme.borderRadius.md,
      marginBottom: theme.spacing.sm,
    },
    menuItemText: {
      ...theme.textVariants.body,
      color: theme.theme.text.primary,
    },
    logoutButton: {
      backgroundColor: theme.colors.error.main,
      padding: theme.spacing.lg,
      borderRadius: theme.borderRadius.md,
      alignItems: 'center',
      marginTop: theme.spacing.xl,
    },
    logoutText: {
      ...theme.textVariants.button,
      color: theme.theme.text.inverse,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.username}>{user?.username}</Text>
        <Text style={styles.email}>{user?.email}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuItemText}>Settings</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuItemText}>Achievements</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuItemText}>Analytics</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={logout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ProfileScreen;
