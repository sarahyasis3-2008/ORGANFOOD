import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, View, Text, ScrollView, SafeAreaView, Platform } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { OrganFoodLogo } from '@/components/OrganFoodLogo';
import { ShiftCard } from '@/components/ShiftCard';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header Section */}
        <View style={styles.header}>
          <OrganFoodLogo size={48} />
          <View style={styles.dateContainer}>
            <Text style={[styles.dateText, { color: colors.textMid }]}>Martes · 13 mayo</Text>
          </View>
        </View>

        {/* Hero-like Title */}
        <View style={styles.heroSection}>
          <Text style={[styles.heroTitle, { color: colors.textDark }]}>
            Turnos de <Text style={{ color: colors.mintDark }}>hoy</Text>
          </Text>
          <View style={styles.badge}>
            <Ionicons name="restaurant" size={14} color={colors.mintDark} />
            <Text style={[styles.badgeText, { color: colors.mintDark }]}>Comedor escolar</Text>
          </View>
        </View>

        {/* Schedule List */}
        <View style={styles.scheduleContainer}>
          <Text style={[styles.label, { color: colors.textMid }]}>🕐 Turno 1 · 11:30 AM</Text>
          <ShiftCard 
            room="Salón 7A" 
            time="11:30 – 12:00" 
            backgroundColor={colors.mint} 
            dotColor={colors.mintDark} 
          />
          <ShiftCard 
            room="Salón 8B" 
            time="11:30 – 12:00" 
            backgroundColor={colors.lavender} 
            dotColor={colors.lavenderDark} 
          />

          <Text style={[styles.label, { color: colors.textMid, marginTop: 16 }]}>🕛 Turno 2 · 12:00 PM</Text>
          <ShiftCard 
            room="Salón 9A" 
            time="12:00 – 12:30" 
            backgroundColor={colors.peach} 
            dotColor={colors.peachDark} 
          />
          <ShiftCard 
            room="Salón 10C" 
            time="12:00 – 12:30" 
            backgroundColor={colors.lemon} 
            dotColor={colors.lemonDark} 
          />
        </View>

        {/* Stats Strip */}
        <View style={[styles.statsStrip, { backgroundColor: colors.background === '#FDFAF5' ? '#FFFFFF' : '#1A1D1E' }]}>
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: colors.mintDark }]}>24</Text>
            <Text style={[styles.statLabel, { color: colors.textLight }]}>Grupos</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={[styles.statNumber, { color: colors.lavenderDark }]}>450</Text>
            <Text style={[styles.statLabel, { color: colors.textLight }]}>Almuerzos</Text>
          </View>
          <View style={styles.statItem}>
             <Text style={[styles.statNumber, { color: colors.peachDark }]}>0</Text>
             <Text style={[styles.statLabel, { color: colors.textLight }]}>Retrasos</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingTop: Platform.OS === 'android' ? 40 : 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  dateContainer: {
    backgroundColor: 'rgba(180,160,220,0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 50,
  },
  dateText: {
    fontSize: 12,
    fontWeight: '700',
  },
  heroSection: {
    marginBottom: 24,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: '900',
    marginBottom: 8,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(109,204,160,0.1)',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 50,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  scheduleContainer: {
    marginBottom: 32,
  },
  label: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 12,
    marginLeft: 4,
  },
  statsStrip: {
    flexDirection: 'row',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#64508C',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 4,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '900',
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
});
