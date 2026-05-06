import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface ShiftCardProps {
  room: string;
  time: string;
  backgroundColor: string;
  dotColor: string;
}

export function ShiftCard({ room, time, backgroundColor, dotColor }: ShiftCardProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  return (
    <View style={[styles.card, { backgroundColor }]}>
      <View style={[styles.dot, { backgroundColor: dotColor }]} />
      <View>
        <Text style={[styles.room, { color: colors.textDark }]}>{room}</Text>
        <Text style={[styles.time, { color: colors.textMid }]}>{time}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 14,
    marginBottom: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  room: {
    fontSize: 14,
    fontWeight: '800',
  },
  time: {
    fontSize: 12,
    marginTop: 2,
  },
});
