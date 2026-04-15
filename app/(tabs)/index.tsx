import { AssignmentCard } from '@/src/components/dashboard/AssignmentCard';
import { OverviewCard } from '@/src/components/dashboard/OverviewCard';
import { StatCardsRow } from '@/src/components/dashboard/StatCards';
import { ASSIGNMENTS, USER } from '@/src/data/dashboard';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import {
  Image,
  Platform, StatusBar as RNStatusBar,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const STATUS_BAR_HEIGHT = Platform.OS === 'ios' ? 0 : (RNStatusBar.currentHeight ?? 0);

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      {/* ── Static Header (does not scroll) ── */}
      <View style={styles.staticHeader}>
        {/* Logo image */}
        <Image
          source={require('@/src/assets/logo1.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* Greeting + Location */}
        <View style={styles.greetingRow}>
          <Text style={styles.greeting}>Hi, {USER.name}</Text>
          <View style={styles.locationRow}>
            <Ionicons name="location-sharp" size={14} color="#0767B6" />
            <Text style={styles.locationText} numberOfLines={1}>{USER.location}..</Text>
          </View>
        </View>
      </View>

      {/* ── Scrollable Content ── */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <StatCardsRow />
        <OverviewCard />
        <Text style={styles.sectionTitle}>Today's Work Assignments</Text>
        {ASSIGNMENTS.map((a) => (
          <AssignmentCard key={a.id} item={a} onPress={() => { }} />
        ))}
        <View style={{ height: 20 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6F8',
    paddingTop: Platform.OS === 'android' ? STATUS_BAR_HEIGHT : 0,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
  },
  /* Static header */
  staticHeader: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 10,
    backgroundColor: '#F5F6F8',
  },
  logo: {
    width: 160,
    height: 40,
    marginBottom: 4,
  },
  /* Greeting */
  greetingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0D0D0D',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    maxWidth: 140,
  },
  locationText: {
    fontSize: 13,
    color: '#0767B6',
    fontWeight: '500',
  },
  /* Section title */
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0D0D0D',
    marginBottom: 12,
  },
});
