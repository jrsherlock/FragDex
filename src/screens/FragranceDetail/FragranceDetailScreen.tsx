/**
 * Fragrance Detail Screen
 * Shows detailed information about a fragrance
 */

import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../../navigation/types';
import { useTheme } from '../../contexts/ThemeContext';

type Props = NativeStackScreenProps<HomeStackParamList, 'FragranceDetail'>;

const FragranceDetailScreen: React.FC<Props> = ({ route }) => {
  const { fragranceId } = route.params;
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.theme.background,
    },
    content: {
      padding: theme.spacing.xl,
    },
    title: {
      ...theme.textVariants.h2,
      color: theme.theme.text.primary,
    },
    subtitle: {
      ...theme.textVariants.body,
      color: theme.theme.text.secondary,
      marginTop: theme.spacing.md,
    },
  });

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Fragrance Detail</Text>
        <Text style={styles.subtitle}>ID: {fragranceId}</Text>
        <Text style={styles.subtitle}>
          This is a placeholder screen. Full details will be implemented next.
        </Text>
      </View>
    </ScrollView>
  );
};

export default FragranceDetailScreen;
