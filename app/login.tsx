import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { usePartnerStore } from '../src/api/partner-type/usePartnerStore';
import { useAuthStore } from '../src/api/auth/useAuthStore';
import {
  Modal,
  Platform,
  StatusBar as RNStatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const STATUS_BAR_HEIGHT = Platform.OS === 'ios' ? 0 : (RNStatusBar.currentHeight ?? 0);

// Mock data removed in favor of API data.

export default function LoginScreen() {
  const { partnerTypes, isLoading, error, fetchPartnerTypes } = usePartnerStore();

  const { setPartnerType, setRoleId } = useAuthStore();
  const [selected, setSelected] = useState<string>('individual');
  const [showCompanyModal, setShowCompanyModal] = useState(false);

  useEffect(() => {
    fetchPartnerTypes();
  }, [fetchPartnerTypes]);

  // Update selected if partnerTypes is loaded and nothing is selected
  useEffect(() => {
    if (partnerTypes.length > 0 && !partnerTypes.find(t => t.partnerType === selected)) {
      setSelected(partnerTypes[0].partnerType);
    }
  }, [partnerTypes, selected]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'individual':
        return <Ionicons name="person" size={30} color="#FFFFFF" />;
      case 'company':
        return <MaterialCommunityIcons name="office-building" size={30} color="#FFFFFF" />;
      default:
        return <Ionicons name="help-circle" size={30} color="#FFFFFF" />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      {/* Back Button */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={18} color="#555" />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* Title */}
        <Text style={styles.title}>Partner with Us</Text>

        {/* Register As Label */}
        <Text style={styles.sectionLabel}>Register as</Text>

        {/* Selection Cards */}
        <View style={styles.cardsRow}>
          {isLoading ? (
            <View style={{ flex: 1, alignItems: 'center', padding: 20 }}>
              <Text style={{ color: '#666', marginBottom: 10 }}>Loading options...</Text>
              {/* You could add an ActivityIndicator here */}
            </View>
          ) : error ? (
            <View style={{ flex: 1, alignItems: 'center', padding: 20 }}>
              <Text style={{ color: '#E74C3C', textAlign: 'center', marginBottom: 12 }}>{error}</Text>
              <TouchableOpacity 
                style={styles.retryButton} 
                onPress={() => fetchPartnerTypes()}
              >
                <Text style={styles.retryButtonText}>Retry</Text>
              </TouchableOpacity>
            </View>
          ) : partnerTypes.length > 0 ? (
            partnerTypes.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[styles.card, selected === item.partnerType && styles.cardSelected]}
                onPress={() => {
                  setSelected(item.partnerType);
                  if (item.partnerType === 'company') {
                    setShowCompanyModal(true);
                  }
                }}
                activeOpacity={0.85}
              >
                <View style={styles.iconBox}>
                  {getIcon(item.partnerType)}
                </View>
                <Text style={styles.cardLabel}>{item.name}</Text>
                <Ionicons name="information-circle-outline" size={20} color="#AAAAAA" />
              </TouchableOpacity>
            ))
          ) : (
            <View style={{ flex: 1, alignItems: 'center', padding: 20 }}>
              <Text style={{ color: '#999' }}>No partner types available</Text>
              <TouchableOpacity 
                style={[styles.retryButton, { marginTop: 10 }]} 
                onPress={() => fetchPartnerTypes()}
              >
                <Text style={styles.retryButtonText}>Refresh</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Register Button */}
        <TouchableOpacity
          style={[styles.registerButton, (!partnerTypes.length || isLoading) && styles.registerButtonDisabled]}
          activeOpacity={0.85}
          disabled={isLoading || !partnerTypes.length}
          onPress={() => {
            const selectedType = partnerTypes.find(t => t.partnerType === selected);
            if (selectedType) {
              setPartnerType(selectedType.id, selectedType.partnerType);
              
              if (selected === 'individual') {
                // Individuals must select their specific role on the next screen
                router.push('/register-individual');
              } else {
                // Companies are automatically assigned the NCSP role
                const NCSP_ROLE_ID = '660c1c8e1e7e4e1a2b3c4d5f'; // Example/Placeholder ID
                setRoleId(NCSP_ROLE_ID);
                router.push('/register-phone');
              }
            }
          }}
        >
          <Text style={styles.registerButtonText}>Register as Partner</Text>
        </TouchableOpacity>

        {/* Divider */}
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>Already register with us</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Login Button */}
        <TouchableOpacity 
          style={styles.loginButton} 
          activeOpacity={0.85}
          onPress={() => router.push('/login-account')}
        >
          <Text style={styles.loginButtonText}>Login to you Account</Text>
        </TouchableOpacity>
      </View>
      {/* Company Modal */}
      <Modal
        visible={showCompanyModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowCompanyModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            {/* Close Button */}
            <TouchableOpacity
              style={styles.modalCloseBtn}
              onPress={() => setShowCompanyModal(false)}
            >
              <Ionicons name="close" size={20} color="#555" />
            </TouchableOpacity>

            <Text style={styles.modalText}>
              If you don't have GST Number,{`\n`}register as individual
            </Text>

            <TouchableOpacity
              style={styles.modalProceedBtn}
              onPress={() => {
                setShowCompanyModal(false);
                const NCSP_ROLE_ID = '660c1c8e1e7e4e1a2b3c4d5f'; // NCSP Placeholder
                setRoleId(NCSP_ROLE_ID);
                router.push('/register-phone');
              }}
              activeOpacity={0.85}
            >
              <Text style={styles.modalProceedText}>Proceed</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  content: {
    flex: 1,
    paddingHorizontal: 22,
    paddingTop: 20,
  },
  title: {
    fontSize: 34,
    fontWeight: '800',
    color: '#0D0D0D',
    textAlign: 'center',
    marginBottom: 40,
    letterSpacing: -0.5,
  },
  sectionLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: '#444444',
    textAlign: 'center',
    marginBottom: 18,
  },
  cardsRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 36,
  },
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: '#E8E8E8',
    paddingVertical: 26,
    paddingHorizontal: 12,
    alignItems: 'center',
    gap: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  cardSelected: {
    borderColor: '#0767B6',
    borderWidth: 2,
  },
  iconBox: {
    width: 58,
    height: 58,
    borderRadius: 16,
    backgroundColor: '#0767B6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  registerButton: {
    backgroundColor: '#0767B6',
    borderRadius: 12,
    paddingVertical: 17,
    alignItems: 'center',
    marginBottom: 28,
    shadowColor: '#0767B6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  registerButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 10,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#DEDEDE',
  },
  dividerText: {
    fontSize: 13,
    color: '#999999',
  },
  loginButton: {
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#0767B6',
    paddingVertical: 16,
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#0767B6',
    fontSize: 16,
    fontWeight: '600',
  },
  registerButtonDisabled: {
    backgroundColor: '#CCCCCC',
    shadowOpacity: 0,
    elevation: 0,
  },
  retryButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#0767B6',
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  modalBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingTop: 20,
    paddingBottom: 30,
    paddingHorizontal: 24,
    width: '100%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
  },
  modalCloseBtn: {
    alignSelf: 'flex-end',
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F2F2F2',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1A1A1A',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 28,
  },
  modalProceedBtn: {
    backgroundColor: '#0767B6',
    borderRadius: 10,
    paddingVertical: 16,
    width: '100%',
    alignItems: 'center',
  },
  modalProceedText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
