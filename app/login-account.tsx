import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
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
import { useAuthStore } from '../src/api/auth/useAuthStore';
import { partnerLogin } from '../src/api/auth/authApi';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export default function LoginAccountScreen() {
  const [mobile, setMobile] = useState('');
  const [loading, setLoading] = useState(false);
  const setStoreMobile = useAuthStore((state) => state.setMobile);

  const handleContinue = async () => {
    if (mobile.length === 10) {
      setLoading(true);
      try {
        const response = await partnerLogin(mobile);
        if (response.status) {
          setStoreMobile(mobile);
          router.push('/login-verify');
        } else {
          alert(response.message || 'Login failed');
        }
      } catch (error: any) {
        console.error('Login error:', error);
        const msg = error?.response?.data?.message || 'Failed to login. Please try again.';
        alert(msg);
      } finally {
        setLoading(false);
      }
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
          
          <Text style={styles.inputLabel}>Please enter your mobile number</Text>
          
          <View style={styles.inputRow}>
            <Text style={styles.countryCode}>+91</Text>
            <View style={styles.verticalDivider} />
            <TextInput
              style={styles.textInput}
              placeholder="9999 999 999"
              placeholderTextColor="#C0C4CC"
              keyboardType="number-pad"
              maxLength={10}
              value={mobile}
              onChangeText={setMobile}
            />
          </View>

          <View style={styles.signupRow}>
            <Text style={styles.signupText}>Don't Have an Account? </Text>
            <TouchableOpacity onPress={() => router.push('/login')}>
              <Text style={styles.signupLink}>Signup</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Bottom Action Area */}
      <SafeAreaView style={styles.bottomArea} edges={['bottom']}>
        <TouchableOpacity
          style={[styles.continueButton, (mobile.length !== 10 || loading) && styles.continueDisabled]}
          disabled={mobile.length !== 10 || loading}
          onPress={handleContinue}
        >
          <Text style={styles.continueText}>{loading ? 'Sending...' : 'Continue'}</Text>
        </TouchableOpacity>
        
        <Text style={styles.termsText}>
          By continuing you agree to our Terms of use & Privacy Policy
        </Text>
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
    marginBottom: 32,
  },
  inputLabel: {
    fontSize: 13,
    color: '#666',
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 54,
    width: '100%',
    marginBottom: 24,
  },
  countryCode: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  verticalDivider: {
    width: 1,
    height: 24,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 12,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: '#1A1A1A',
    fontWeight: '500',
    letterSpacing: 1,
  },
  signupRow: {
    flexDirection: 'row',
    marginTop: 8,
  },
  signupText: {
    fontSize: 14,
    color: '#666',
  },
  signupLink: {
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
    marginBottom: 20,
  },
  continueDisabled: {
    backgroundColor: '#E0E0E0',
  },
  continueText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  termsText: {
    fontSize: 11,
    color: '#666',
    textAlign: 'center',
    lineHeight: 16,
  },
});
