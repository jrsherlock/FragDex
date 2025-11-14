/**
 * Home Screen
 * Main collection view
 */

import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../../navigation/types';
import { useTheme } from '../../contexts/ThemeContext';
import { useCollectionStore, useAuthStore } from '../../stores';

type Props = NativeStackScreenProps<HomeStackParamList, 'Home'>;

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { theme } = useTheme();
  const { user } = useAuthStore();
  const { fragrances, getStats } = useCollectionStore();
  const stats = getStats();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.theme.background,
    },
    header: {
      padding: theme.spacing.xl,
      backgroundColor: theme.theme.surface,
    },
    greeting: {
      ...theme.textVariants.h3,
      color: theme.theme.text.primary,
      marginBottom: theme.spacing.sm,
    },
    statsRow: {
      flexDirection: 'row',
      gap: theme.spacing.lg,
    },
    statCard: {
      flex: 1,
      backgroundColor: theme.theme.surfaceVariant,
      padding: theme.spacing.lg,
      borderRadius: theme.borderRadius.md,
      alignItems: 'center',
    },
    statNumber: {
      ...theme.textVariants.h2,
      color: theme.colors.primary[500],
    },
    statLabel: {
      ...theme.textVariants.caption,
      color: theme.theme.text.secondary,
      marginTop: theme.spacing.xs,
    },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: theme.spacing.xl,
    },
    emptyText: {
      ...theme.textVariants.body,
      color: theme.theme.text.secondary,
      textAlign: 'center',
      marginBottom: theme.spacing.xl,
    },
    addButton: {
      backgroundColor: theme.colors.primary[500],
      paddingHorizontal: theme.spacing.xl,
      paddingVertical: theme.spacing.lg,
      borderRadius: theme.borderRadius.lg,
    },
    addButtonText: {
      ...theme.textVariants.button,
      color: theme.theme.text.inverse,
    },
  });

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>
        Your collection is empty.{'\n'}Start by scanning your first fragrance!
      </Text>
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('Main', { screen: 'ScannerTab' })}
      >
        <Text style={styles.addButtonText}>Scan Fragrance</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>
          Welcome, {user?.displayName || user?.username || 'Collector'}!
        </Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{stats.total}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{stats.owned}</Text>
            <Text style={styles.statLabel}>Owned</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{stats.wishlist}</Text>
            <Text style={styles.statLabel}>Wishlist</Text>
          </View>
        </View>
      </View>

      {fragrances.length === 0 ? (
        renderEmptyState()
      ) : (
        <FlatList
          data={fragrances}
          keyExtractor={(item) => item.userCollectionId}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('FragranceDetail', { fragranceId: item.id })
              }
            >
              <Text>{item.name}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
};

export default HomeScreen;
