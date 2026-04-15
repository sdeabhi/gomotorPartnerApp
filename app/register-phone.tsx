import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useRef, useState } from 'react';
import { useAuthStore } from '../src/api/auth/useAuthStore';
import {
  KeyboardAvoidingView,
  Platform,
  StatusBar as RNStatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { registerPartner } from '../src/api/auth/authApi';

const STATUS_BAR_HEIGHT = Platform.OS === 'ios' ? 0 : (RNStatusBar.currentHeight ?? 0);

export default function RegisterPhoneScreen() {
  const { partnerTypeId, partnerType, roleId, setMobile, setGstNumber } = useAuthStore();
  const [phone, setPhone] = useState('');
  const [gst, setGst] = useState('');
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<TextInput>(null);

  const isCompany = partnerType === 'company';
  const canProceed = phone.length === 10 && (!isCompany || gst.length === 15);

  const handleProceed = async () => {
    if (!canProceed) return;
    
    setLoading(true);
    try {
      // 1. Update store
      setMobile(phone);
      if (isCompany) setGstNumber(gst);
      
      // 2. Clear to call the actual register API
      await registerPartner({
        partnerTypeId: partnerTypeId,
        roleId: roleId,
        mobile: phone,
        gstNumber: isCompany ? gst : undefined,
      });

      router.push('/verify-otp');
    } catch (error: any) {
      console.error('Registration failed:', error);
      const msg = error?.response?.data?.message || 'Failed to register. Please try again.';
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={18} color="#555" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Registration</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Content */}
        <View style={styles.content}>
          <Text style={styles.title}>Enter your mobile number</Text>
          <Text style={styles.subtitle}>We'll send you a OTP for verification</Text>

          <Text style={styles.label}>Phone</Text>
          <TouchableOpacity
            style={styles.phoneInputRow}
            onPress={() => inputRef.current?.focus()}
            activeOpacity={1}
          >
            <Text style={styles.flag}>🇮🇳</Text>
            <Text style={styles.code}>+91</Text>
            <View style={styles.divider} />
            <TextInput
              ref={inputRef}
              style={styles.phoneInput}
              value={phone}
              onChangeText={(t) => setPhone(t.replace(/[^0-9]/g, '').slice(0, 10))}
              placeholder="Enter your Phone"
              placeholderTextColor="#C0C4CC"
              keyboardType="number-pad"
              maxLength={10}
              returnKeyType="done"
            />
          </TouchableOpacity>

          {isCompany && (
            <>
              <Text style={[styles.label, { marginTop: 20 }]}>GST Number</Text>
              <TextInput
                style={styles.gstInput}
                value={gst}
                onChangeText={(t) => setGst(t.toUpperCase())}
                placeholder="Enter your GST Number"
                placeholderTextColor="#C0C4CC"
                autoCapitalize="characters"
                maxLength={15}
              />
            </>
          )}
        </View>

        {/* Proceed Button */}
        <View style={styles.bottomSection}>
          <TouchableOpacity
            style={[styles.proceedButton, (!canProceed || loading) && styles.proceedDisabled]}
            activeOpacity={canProceed ? 0.85 : 1}
            onPress={handleProceed}
            disabled={loading}
          >
            <Text style={[styles.proceedText, (!canProceed || loading) && styles.proceedTextDisabled]}>
              {loading ? 'Sending...' : 'Proceed'}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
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
    paddingHorizontal: 22,
    paddingTop: 28,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0D0D0D',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#777',
    marginBottom: 32,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#444',
    marginBottom: 8,
  },
  phoneInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === 'ios' ? 14 : 4,
    gap: 8,
  },
  flag: {
    fontSize: 20,
  },
  code: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  divider: {
    width: 1,
    height: 20,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 4,
  },
  phoneInput: {
    flex: 1,
    fontSize: 15,
    color: '#1A1A1A',
    padding: 0,
  },
  bottomSection: {
    paddingHorizontal: 22,
    paddingBottom: 28,
  },
  proceedButton: {
    backgroundColor: '#0767B6',
    borderRadius: 12,
    paddingVertical: 17,
    alignItems: 'center',
    shadowColor: '#0767B6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  proceedDisabled: {
    backgroundColor: '#EFEFEF',
    shadowOpacity: 0,
    elevation: 0,
  },
  proceedText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  proceedTextDisabled: {
    color: '#AAAAAA',
  },
  gstInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === 'ios' ? 14 : 12,
    fontSize: 15,
    color: '#1A1A1A',
  },
});
