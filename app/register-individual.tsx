import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import {
  Modal,
  Platform,
  StatusBar as RNStatusBar,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useAuthStore } from '../src/api/auth/useAuthStore';
import { getPartnerRoles } from '../src/api/auth/authApi';

const STATUS_BAR_HEIGHT = Platform.OS === 'ios' ? 0 : (RNStatusBar.currentHeight ?? 0);

type RoleType = {
  _id: string;
  internalName: string;
  description: string;
  name: string;
};

export default function IndividualRegisterScreen() {
  const { setRoleId } = useAuthStore();
  const [roles, setRoles] = useState<RoleType[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const res = await getPartnerRoles();
        if (res.status && res.data) {
          setRoles(res.data);
          if (res.data.length > 0) {
            setSelectedId(res.data[0]._id);
          }
        }
      } catch (error) {
        console.error('Failed to fetch roles:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchRoles();
  }, []);

  const selectedRole = roles.find(r => r._id === selectedId);

  const modalMessage = selectedRole 
    ? `You are registering as a\n${selectedRole.name}`
    : '';

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={18} color="#555" />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        {/* Title */}
        <Text style={styles.title}>Register as</Text>

        {loading ? (
          <View style={{ flex: 1, justifyContent: 'center' }}>
            <Text style={{ textAlign: 'center', color: '#666' }}>Loading roles...</Text>
          </View>
        ) : (
          <>
            {/* Selection Cards */}
            <View style={styles.cardsRow}>
              {roles.map((role) => (
                <TouchableOpacity
                  key={role._id}
                  style={[styles.card, selectedId === role._id && styles.cardSelected]}
                  onPress={() => setSelectedId(role._id)}
                  activeOpacity={0.8}
                >
                  <View style={styles.iconBox}>
                    <Ionicons 
                      name={role.internalName === 'car-cleaner' ? 'water-outline' : 'construct-outline'} 
                      size={28} 
                      color="#FFFFFF" 
                    />
                  </View>
                  <Text style={styles.cardLabel}>{role.name}</Text>
                  {selectedId === role._id && (
                    <View style={styles.checkCircle}>
                      <Ionicons name="checkmark" size={12} color="#FFFFFF" />
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>

            {/* Register Button */}
            <TouchableOpacity
              style={[styles.registerButton, (!selectedId || loading) && { opacity: 0.6 }]}
              onPress={() => selectedId && setShowModal(true)}
              activeOpacity={0.85}
              disabled={!selectedId || loading}
            >
              <Text style={styles.registerButtonText}>Register as Partner</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      {/* Modal */}
      <Modal visible={showModal} transparent animationType="fade" onRequestClose={() => setShowModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <TouchableOpacity style={styles.modalCloseBtn} onPress={() => setShowModal(false)}>
              <Ionicons name="close" size={20} color="#555" />
            </TouchableOpacity>

            <Text style={styles.modalText}>{modalMessage}</Text>

            <TouchableOpacity
              style={styles.modalProceedBtn}
              onPress={() => {
                setShowModal(false);
                if (selectedId) {
                  setRoleId(selectedId);
                  router.push('/register-phone');
                }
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
    fontSize: 28,
    fontWeight: '800',
    color: '#0D0D0D',
    textAlign: 'center',
    marginBottom: 40,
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
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
    textAlign: 'center',
  },
  checkCircle: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#0767B6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  registerButton: {
    backgroundColor: '#0767B6',
    borderRadius: 12,
    paddingVertical: 17,
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 20,
  },
  registerButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  modalBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    width: '100%',
    alignItems: 'center',
  },
  modalCloseBtn: {
    alignSelf: 'flex-end',
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F2F2F2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1A1A1A',
    textAlign: 'center',
    marginVertical: 20,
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
