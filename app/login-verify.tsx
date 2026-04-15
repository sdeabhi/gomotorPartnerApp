import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useRef, useState } from 'react';
import {
  Dimensions,
  Image,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuthStore } from '../src/api/auth/useAuthStore';
import { verifyPartnerLogin } from '../src/api/auth/authApi';

const { width } = Dimensions.get('window');
const OTP_LENGTH = 4;

export default function LoginVerifyScreen() {
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<TextInput>(null);
  
  const mobile = useAuthStore((state) => state.mobile);
  const setToken = useAuthStore((state) => state.setToken);
  const setUserData = useAuthStore((state) => state.setUserData);

  const handleContinue = async () => {
    if (otp.length === OTP_LENGTH && mobile) {
      setLoading(true);
      try {
        const response = await verifyPartnerLogin(mobile, otp);
        if (response.status) {
          const { token, firstName, lastName, registrationStep, approvalStatus } = response.data;
          
          setToken(token);
          setUserData({ firstName, lastName, registrationStep, approvalStatus });

          if (registrationStep < 5) {
            router.replace('/registration-form');
          } else if (approvalStatus === 'approved') {
            router.replace('/registration-approved');
          } else {
            router.replace('/registration-success');
          }
        } else {
          alert(response.message || 'Verification failed');
        }
      } catch (error: any) {
        console.error('Verification error:', error);
        const msg = error?.response?.data?.message || 'Verification failed. Please try again.';
        alert(msg);
      } finally {
        setLoading(false);
      }
    } else if (!mobile) {
      alert('Mobile number not found. Please try again.');
      router.replace('/login-account');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* Top Blue Section with Logo */}
      <View style={styles.topSection}>
        <Image
          source={require('../src/assets/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Main Content Card */}
      <View style={styles.cardContainer}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Login</Text>
          
          <Text style={styles.verifyTitle}>Verify Your Phone Number</Text>
          <Text style={styles.verifySubtitle}>We've sent an OTP to your mobile number</Text>
          
          <TextInput
            ref={inputRef}
            style={styles.hiddenInput}
            value={otp}
            onChangeText={(t) => setOtp(t.replace(/[^0-9]/g, '').slice(0, OTP_LENGTH))}
            keyboardType="number-pad"
            maxLength={OTP_LENGTH}
            autoFocus
          />

          <TouchableOpacity
            style={styles.otpRow}
            onPress={() => inputRef.current?.focus()}
            activeOpacity={1}
          >
            {Array.from({ length: OTP_LENGTH }).map((_, i) => (
              <View key={i} style={styles.otpBox}>
                <Text style={styles.otpText}>{otp[i] || ''}</Text>
              </View>
            ))}
          </TouchableOpacity>

          <View style={styles.resendRow}>
            <Text style={styles.resendText}>Didn't get OTP? </Text>
            <TouchableOpacity onPress={() => console.log('Resend OTP')}>
              <Text style={styles.resendLink}>Resend OTP</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Bottom Action Area */}
      <SafeAreaView style={styles.bottomArea} edges={['bottom']}>
        <TouchableOpacity
          style={[styles.continueButton, (otp.length !== OTP_LENGTH || loading) && styles.continueDisabled]}
          disabled={otp.length !== OTP_LENGTH || loading}
          onPress={handleContinue}
        >
          <Text style={styles.continueText}>{loading ? 'Verifying...' : 'Continue'}</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  topSection: {
    height: '42%',
    backgroundColor: '#0767B6',
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 40,
  },
  logo: {
    width: 260,
    height: 60,
  },
  cardContainer: {
    marginTop: -80,
    paddingHorizontal: 20,
    flex: 1,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    paddingHorizontal: 24,
    paddingVertical: 36,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 8,
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 24,
  },
  verifyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  verifySubtitle: {
    fontSize: 12,
    color: '#666',
    marginBottom: 32,
    textAlign: 'center',
  },
  hiddenInput: {
    position: 'absolute',
    opacity: 0,
    width: 1,
    height: 1,
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 32,
  },
  otpBox: {
    width: 54,
    height: 64,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
  },
  otpText: {
    fontSize: 22,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  resendRow: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 4,
  },
  resendText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '600',
  },
  resendLink: {
    fontSize: 14,
    color: '#0767B6',
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  bottomArea: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  continueButton: {
    backgroundColor: '#0767B6',
    height: 54,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  continueDisabled: {
    backgroundColor: '#E0E0E0',
  },
  continueText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
