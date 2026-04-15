import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { router, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import {
  Alert,
  BackHandler,
  Platform, 
  StatusBar as RNStatusBar,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const STATUS_BAR_HEIGHT = Platform.OS === 'ios' ? 0 : (RNStatusBar.currentHeight ?? 0);

export default function RegistrationSuccessScreen() {
  useEffect(() => {
    const backAction = () => {
      Alert.alert('Exit App', 'Do you want to close the app?', [
        {
          text: 'Cancel',
          onPress: () => null,
          style: 'cancel',
        },
        { text: 'YES', onPress: () => BackHandler.exitApp() },
      ]);
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <Stack.Screen options={{ gestureEnabled: false, headerShown: false }} />

      {/* Header */}
      <View style={styles.header}>
        <View style={{ width: 40 }} />
        <Text style={styles.headerTitle}>Registration</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Body */}
      <View style={styles.body}>
...
        {/* Success Icon */}
        <View style={styles.successCircle}>
          <Ionicons name="checkmark" size={44} color="#FFFFFF" />
        </View>

        <Text style={styles.successTitle}>Request Received</Text>
        <Text style={styles.successDesc}>
          Your registration has been submitted successfully. Your data has been saved and is now under review.
        </Text>

        {/* Approval Pending Card */}
        <View style={styles.pendingCard}>
          <View style={styles.pendingTop}>
            <View style={styles.pendingIconBox}>
              <MaterialCommunityIcons name="clock-outline" size={24} color="#FFFFFF" />
            </View>
            <Text style={styles.pendingTitle}>Approval Pending</Text>
          </View>
          <Text style={styles.pendingDesc}>
            Registration under review. Please wait 24–48 hours.{'\n'}
            You'll be notified once approved or if changes needed
          </Text>
        </View>

        {/* Temporary Simulate Button */}
        <TouchableOpacity
          style={styles.simulateBtn}
          onPress={() => router.push('/registration-approved')}
        >
          <Text style={styles.simulateBtnText}>Simulate Approval (Dev Only)</Text>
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
    width: 40, height: 40, borderRadius: 20,
    borderWidth: 1, borderColor: '#E0E0E0',
    backgroundColor: '#FFFFFF',
    justifyContent: 'center', alignItems: 'center',
  },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  body: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 48,
    alignItems: 'center',
  },
  successCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#0767B6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#0767B6',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  successTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0D0D0D',
    marginBottom: 12,
    textAlign: 'center',
  },
  successDesc: {
    fontSize: 14,
    color: '#777',
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: 48,
    paddingHorizontal: 8,
  },
  pendingCard: {
    width: '100%',
    borderWidth: 1.5,
    borderColor: '#0767B6',
    borderRadius: 16,
    padding: 18,
    marginBottom: 32,
  },
  pendingTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  pendingIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#0767B6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pendingTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0D0D0D',
  },
  pendingDesc: {
    fontSize: 13,
    color: '#555',
    lineHeight: 20,
    textAlign: 'center',
  },
  simulateBtn: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#0767B6',
    borderStyle: 'dashed',
  },
  simulateBtnText: {
    color: '#0767B6',
    fontSize: 12,
    fontWeight: '600',
  },
});
