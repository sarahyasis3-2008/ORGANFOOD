import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, ScrollView, SafeAreaView, Platform } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { OrganFoodLogo } from '@/components/OrganFoodLogo';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { router } from 'expo-router';

export default function LoginScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const [role, setRole] = useState('Directivo');

  const roles = [
    { id: 'Directivo', icon: 'school', label: 'Directivo' },
    { id: 'Docente', icon: 'chalkboard-teacher', label: 'Docente' },
    { id: 'Monitor', icon: 'utensils', label: 'Monitor' },
    { id: 'Estudiante', icon: 'user-graduate', label: 'Estudiante' },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <OrganFoodLogo size={60} showText={false} />
          <Text style={[styles.title, { color: colors.textDark }]}>¡Bienvenido de nuevo!</Text>
          <Text style={[styles.subtitle, { color: colors.textLight }]}>Ingresa a tu cuenta de OrganFood</Text>
        </View>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: colors.textMid }]}>Correo institucional</Text>
            <View style={[styles.inputWrapper, { backgroundColor: colors.cream, borderColor: 'rgba(180,160,220,0.25)' }]}>
              <Ionicons name="mail-outline" size={20} color={colors.textLight} style={styles.inputIcon} />
              <TextInput 
                placeholder="usuario@colegio.edu.co" 
                placeholderTextColor={colors.textLight}
                style={[styles.input, { color: colors.textDark }]}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: colors.textMid }]}>Contraseña</Text>
            <View style={[styles.inputWrapper, { backgroundColor: colors.cream, borderColor: 'rgba(180,160,220,0.25)' }]}>
              <Ionicons name="lock-closed-outline" size={20} color={colors.textLight} style={styles.inputIcon} />
              <TextInput 
                placeholder="••••••••" 
                placeholderTextColor={colors.textLight}
                secureTextEntry
                style={[styles.input, { color: colors.textDark }]}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: colors.textMid }]}>Entrar como</Text>
            <View style={styles.roleGrid}>
              {roles.map((r) => (
                <TouchableOpacity
                  key={r.id}
                  style={[
                    styles.roleBtn,
                    { 
                      backgroundColor: role === r.id ? colors.mint : colors.cream,
                      borderColor: role === r.id ? colors.mintDark : 'rgba(180,160,220,0.2)'
                    }
                  ]}
                  onPress={() => setRole(r.id)}
                >
                  <FontAwesome5 name={r.icon} size={14} color={role === r.id ? colors.textDark : colors.textMid} />
                  <Text style={[styles.roleLabel, { color: role === r.id ? colors.textDark : colors.textMid }]}>{r.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <TouchableOpacity onPress={() => router.replace('/(tabs)')}>
            <LinearGradient
              colors={[colors.mintDark, '#52B88A']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.submitBtn}
            >
              <Text style={styles.submitBtnText}>Ingresar a OrganFood</Text>
              <Ionicons name="arrow-forward" size={18} color="white" />
            </LinearGradient>
          </TouchableOpacity>

          <View style={styles.divider}>
            <View style={styles.line} />
            <Text style={[styles.dividerText, { color: colors.textLight }]}>o continúa con</Text>
            <View style={styles.line} />
          </View>

          <TouchableOpacity style={[styles.googleBtn, { borderColor: 'rgba(180,160,220,0.25)' }]}>
            <Ionicons name="logo-google" size={18} color="#EA4335" />
            <Text style={[styles.googleBtnText, { color: colors.textDark }]}>Continuar con Google institucional</Text>
          </TouchableOpacity>

          <Text style={[styles.footerText, { color: colors.textLight }]}>
            ¿Tu institución aún no está registrada?{' '}
            <Text style={{ color: colors.mintDark, fontWeight: '700' }}>Regístrala aquí →</Text>
          </Text>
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
    justifyContent: 'center',
    minHeight: '100%',
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    marginTop: 16,
  },
  subtitle: {
    fontSize: 14,
    marginTop: 4,
  },
  form: {
    width: '100%',
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderRadius: 14,
    paddingHorizontal: 12,
  },
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    height: 48,
    fontSize: 15,
  },
  roleGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  roleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 2,
    width: '48%',
  },
  roleLabel: {
    fontSize: 13,
    fontWeight: '700',
  },
  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    borderRadius: 14,
    marginTop: 10,
    shadowColor: '#6DCCA0',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 6,
  },
  submitBtnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '800',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(180,160,220,0.2)',
  },
  dividerText: {
    paddingHorizontal: 12,
    fontSize: 12,
    fontWeight: '600',
  },
  googleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 2,
    backgroundColor: 'white',
  },
  googleBtnText: {
    fontSize: 14,
    fontWeight: '700',
  },
  footerText: {
    textAlign: 'center',
    fontSize: 13,
    marginTop: 24,
  },
});
