import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface OrganFoodLogoProps {
  size?: number;
  showText?: boolean;
}

export function OrganFoodLogo({ size = 42, showText = true }: OrganFoodLogoProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[colors.mintDark, colors.lemonDark]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.logoIcon, { width: size, height: size, borderRadius: size * 0.33 }]}
      >
        <Text style={[styles.emoji, { fontSize: size * 0.5 }]}>🥗</Text>
      </LinearGradient>
      {showText && (
        <Text style={[styles.logoText, { color: colors.textDark, fontSize: size * 0.55 }]}>
          ORGAN<Text style={{ color: colors.mintDark }}>FOOD</Text>
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    // Basic emoji styling
  },
  logoText: {
    fontWeight: '900',
    letterSpacing: -0.5,
    // Note: Pacifico font not yet loaded, using system bold
  },
});
