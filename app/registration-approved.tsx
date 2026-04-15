import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import {
  Platform,
  StatusBar as RNStatusBar,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const STATUS_BAR_HEIGHT = Platform.OS === 'ios' ? 0 : (RNStatusBar.currentHeight ?? 0);

export default function RegistrationApprovedScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={18} color="#555" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Registration</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.content}>
        {/* Success Icon */}
        <View style={styles.successCircle}>
          <View style={styles.innerCircle}>
            <Ionicons name="checkmark-circle" size={48} color="#4CD964" />
          </View>
        </View>

        <Text style={styles.title}>Registration Approved!</Text>
        <Text style={styles.subtitle}>
          Congratulations! Your role has been defined and{'\n'}your Partner ID has been created.
        </Text>

        {/* Info Cards */}
        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Partner ID</Text>
          <Text style={styles.infoValueBlue}>GMC-PTR-2026-0847</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Assigned Role</Text>
          <Text style={styles.infoValue}>Service Provider</Text>
        </View>
      </View>

      {/* Footer Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.dashboardButton}
          onPress={() => router.replace('/(tabs)')}
        >
          <Text style={styles.dashboardButtonText}>Go to Dashboard</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: Platform.OS === 'android' ? STATUS_BAR_HEIGHT : 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    alignItems: 'center',
    paddingTop: 40,
  },
  successCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#E8F9ED',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
  },
  innerCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    // shadow for the inner white circle if needed, though screenshot looks flat
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0D0D0D',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#777777',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 40,
  },
  infoCard: {
    width: '100%',
    backgroundColor: '#F0F7FF',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 16,
  },
  infoLabel: {
    fontSize: 13,
    color: '#666666',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000000',
  },
  infoValueBlue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0767B6',
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  dashboardButton: {
    backgroundColor: '#0767B6',
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
  },
  dashboardButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
