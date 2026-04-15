import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useRef, useState } from 'react';
import { useAuthStore } from '../src/api/auth/useAuthStore';
import { verifyRegistrationOtp } from '../src/api/auth/authApi';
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

const STATUS_BAR_HEIGHT = Platform.OS === 'ios' ? 0 : (RNStatusBar.currentHeight ?? 0);
const OTP_LENGTH = 4;

export default function VerifyOtpScreen() {
  const { partnerTypeId, mobile, gstNumber, roleId, setToken, setUserData } = useAuthStore();
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<TextInput>(null);

  const canProceed = otp.length === OTP_LENGTH;

  const handleVerify = async () => {
    if (!canProceed) return;

    setLoading(true);
    try {
      if (mobile) {
        const response = await verifyRegistrationOtp(mobile, otp);
        
        if (response.status) {
          console.log('Verification Success:', response.data);
          
          const { token, firstName, lastName, registrationStep } = response.data;
          
          if (token) {
            setToken(token);
            console.log('Token saved to store');
          }
          
          setUserData({ firstName, lastName, registrationStep });

          if (registrationStep < 5) {
            router.replace('/registration-form');
          } else {
            router.replace('/registration-success');
          }
        } else {
          alert(response.message || 'Verification failed');
        }
      } else {
        alert('Mobile number not found. Please start over.');
        router.replace('/login');
      }
    } catch (error: any) {
      console.error('Verification failed:', error);
      const msg = error?.response?.data?.message || 'Verification failed. Please try again.';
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
          <Text style={styles.title}>Verify your number</Text>
          <Text style={styles.subtitle}>Enter the OTP</Text>

          {/* Hidden TextInput */}
          <TextInput
            ref={inputRef}
            value={otp}
            onChangeText={(t) => setOtp(t.replace(/[^0-9]/g, '').slice(0, OTP_LENGTH))}
            keyboardType="number-pad"
            maxLength={OTP_LENGTH}
            style={styles.hiddenInput}
            caretHidden
            autoFocus
          />

          {/* OTP Boxes — tap to focus hidden input */}
          <TouchableOpacity
            style={styles.otpRow}
            onPress={() => inputRef.current?.focus()}
            activeOpacity={1}
          >
            {Array.from({ length: OTP_LENGTH }).map((_, i) => (
              <View key={i} style={styles.otpBox}>
                <Text style={styles.otpDigit}>{otp[i] ?? ''}</Text>
                <View style={[styles.otpUnderline, otp[i] ? styles.otpUnderlineFilled : null]} />
              </View>
            ))}
          </TouchableOpacity>
        </View>

        {/* Bottom */}
        <View style={styles.bottomSection}>
          <TouchableOpacity
            style={[styles.proceedButton, (!canProceed || loading) && styles.proceedDisabled]}
            activeOpacity={canProceed ? 0.85 : 1}
            onPress={handleVerify}
            disabled={loading}
          >
            <Text style={[styles.proceedText, (!canProceed || loading) && styles.proceedTextDisabled]}>
              {loading ? 'Verifying...' : 'Proceed'}
            </Text>
          </TouchableOpacity>

          <Text style={styles.resendRow}>
            Didn't receive the OTP?{' '}
            <Text style={styles.resendLink} onPress={() => setOtp('')}>
              Resend OTP
            </Text>
          </Text>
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
    paddingTop: 24,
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
    marginBottom: 40,
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    width: 1,
    height: 1,
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  otpBox: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 8,
  },
  otpDigit: {
    fontSize: 28,
    fontWeight: '600',
    color: '#1A1A1A',
    minHeight: 36,
  },
  otpUnderline: {
    height: 2,
    width: '100%',
    backgroundColor: '#CCCCCC',
    marginTop: 4,
  },
  otpUnderlineFilled: {
    backgroundColor: '#1A1A1A',
  },
  bottomSection: {
    paddingHorizontal: 22,
    paddingBottom: 24,
  },
  proceedButton: {
    backgroundColor: '#0767B6',
    borderRadius: 12,
    paddingVertical: 17,
    alignItems: 'center',
    marginBottom: 16,
  },
  proceedDisabled: {
    backgroundColor: '#EFEFEF',
  },
  proceedText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  proceedTextDisabled: {
    color: '#AAAAAA',
  },
  resendRow: {
    textAlign: 'center',
    fontSize: 13,
    color: '#777',
  },
  resendLink: {
    color: '#0767B6',
    fontWeight: '600',
  },
});
